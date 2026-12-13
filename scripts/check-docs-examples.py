"""Exercise public examples locally; no Portal credential or live server mutation."""
import importlib.util
import json
import os
import re
from pathlib import Path
import socket
import subprocess
import sys
import threading
import time
import unittest
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from zipfile import ZipFile
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
DOWNLOADS = ROOT / 'public/downloads'
sys.dont_write_bytecode = True
spec = importlib.util.spec_from_file_location('mcp_example', DOWNLOADS / 'stacloud-mcp-client.py')
client_module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(client_module)


class RpcHandler(BaseHTTPRequestHandler):
    calls = []
    fail_tool = False
    redirect = False

    def log_message(self, *args): pass

    def do_POST(self):
        if self.redirect:
            self.send_response(307)
            self.send_header('Location', '/unexpected-redirect')
            self.end_headers()
            return
        assert self.headers['Authorization'] == 'Bearer public-test-placeholder'
        assert self.headers['User-Agent'] == 'MCP-Client/1.0'
        payload = json.loads(self.rfile.read(int(self.headers['Content-Length'])))
        self.calls.append(payload)
        if payload['method'] == 'notifications/initialized':
            assert 'id' not in payload
            self.send_response(202)
            self.end_headers()
            return
        result = {'initialize': {'protocolVersion': '2025-11-25', 'serverInfo': {'name': 'fixture'}},
                  'tools/list': {'tools': [{'name': 'get_server'}]},
                  'tools/call': {'isError': self.fail_tool, 'structuredContent': {'connection': {'mode': 'read'}}}}[payload['method']]
        body = json.dumps({'jsonrpc': '2.0', 'id': payload['id'], 'result': result}).encode()
        self.send_response(200)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)


class DocsExamples(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = ThreadingHTTPServer(('127.0.0.1', 0), RpcHandler)
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()

    def setUp(self):
        RpcHandler.calls = []
        RpcHandler.fail_tool = False
        RpcHandler.redirect = False
        self.client = client_module.STACloudMCP('public-test-placeholder', f'http://127.0.0.1:{self.server.server_port}/mcp')

    def test_read_only_client_handshake_and_tools(self):
        self.client.initialize()
        self.assertEqual(self.client.headers['MCP-Protocol-Version'], '2025-11-25')
        self.assertEqual(self.client.rpc('tools/list')['tools'][0]['name'], 'get_server')
        self.assertEqual(self.client.call_tool('get_server')['connection']['mode'], 'read')
        self.assertEqual([v['method'] for v in RpcHandler.calls], ['initialize', 'notifications/initialized', 'tools/list', 'tools/call'])

    def test_http_200_tool_failure_is_not_success(self):
        RpcHandler.fail_tool = True
        with self.assertRaisesRegex(RuntimeError, 'failed'):
            self.client.call_tool('get_server')

    def test_redirect_does_not_forward_credentials(self):
        RpcHandler.redirect = True
        with self.assertRaisesRegex(RuntimeError, 'HTTP 307'):
            self.client.rpc('ping')
        self.assertEqual(RpcHandler.calls, [])

    def test_missing_token(self):
        with self.assertRaises(ValueError): client_module.STACloudMCP('')

    def test_downloaded_apps_serve_http(self):
        for name, command in [('python', [sys.executable, str(DOWNLOADS / 'stacloud-python-example.py')]),
                              ('nodejs', ['node', str(DOWNLOADS / 'stacloud-nodejs-example.js')])]:
            with socket.socket() as sock:
                sock.bind(('127.0.0.1', 0))
                port = sock.getsockname()[1]
            env = {**os.environ, 'SERVER_PORT': str(port)}
            process = subprocess.Popen(command, env=env, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
            try:
                for _ in range(40):
                    try:
                        with urllib.request.urlopen(f'http://127.0.0.1:{port}/', timeout=1) as response:
                            body = response.read()
                        break
                    except OSError: time.sleep(.05)
                else: self.fail(f'{name} did not start')
                self.assertIn(b'Hello from STA Cloud', body)
                self.assertTrue(body.endswith(b'\n'))
            finally:
                process.terminate()
                process.communicate(timeout=5)

    def test_docx_and_content_are_public_and_complete(self):
        with ZipFile(DOWNLOADS / 'stacloud-mcp-api-v7.2.docx') as archive:
            xml = archive.read('word/document.xml')
            ET.fromstring(xml)
            self.assertIn(b'get_upload_info', xml)
            self.assertNotRegex(xml.decode(), r'stac_mcp_[A-Za-z0-9_-]{30,}')
        docs = json.loads((ROOT / 'components/docs/content.json').read_text(encoding='utf-8'))
        names = ['get_server', 'list_files', 'read_file', 'read_logs', 'write_file', 'create_directory', 'upload_file', 'get_upload_info']
        for locale in ['vi', 'en']:
            rows = next(s['table']['rows'] for s in docs[locale]['mcp-api']['sections'] if s['id'] == 'tools')
            self.assertEqual([r[0] for r in rows], names)
            ids = [s['id'] for s in docs[locale]['mcp-api']['sections']]
            self.assertEqual(len(ids), len(set(ids)))
            catalog = next(s['table']['rows'] for s in docs[locale]['eggs']['sections'] if s['id'] == 'catalog')
            expected = set(re.findall(r"name:\s*'([^']+)'", (ROOT / 'components/egg/content.ts').read_text(encoding='utf-8')))
            self.assertEqual({row[0] for row in catalog}, expected)


if __name__ == '__main__':
    unittest.main()
