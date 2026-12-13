"""Read-only STA Cloud MCP example, Python 3.10+. Not a full MCP SDK.

Load STAC_MCP_TOKEN privately in your local environment, then run this file.
It initializes, lists available tools and reads get_server; it never writes files.
"""
import json
import os
import sys
import urllib.error
import urllib.request


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        # Never forward a Bearer token to a redirected destination.
        return None


class STACloudMCP:
    def __init__(self, token, endpoint="https://portal.stacloud.eu.cc/mcp"):
        if not token:
            raise ValueError("STAC_MCP_TOKEN is required.")
        self.endpoint = endpoint
        self.headers = {
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
            "Accept": "application/json, text/event-stream",
            "User-Agent": "MCP-Client/1.0",
        }
        self.opener = urllib.request.build_opener(NoRedirect)
        self.request_id = 0

    def rpc(self, method, params=None, notification=False):
        payload = {"jsonrpc": "2.0", "method": method}
        if not notification:
            self.request_id += 1
            payload["id"] = self.request_id
        if params is not None:
            payload["params"] = params
        request = urllib.request.Request(
            self.endpoint, data=json.dumps(payload).encode("utf-8"),
            headers=self.headers, method="POST",
        )
        try:
            with self.opener.open(request, timeout=30) as response:
                raw = response.read(1048577)
        except urllib.error.HTTPError as error:
            status = error.code
            error.close()
            raise RuntimeError(f"MCP HTTP {status}; check access and Panel state.") from None
        except urllib.error.URLError:
            raise RuntimeError("MCP network failure; check connectivity before retrying.") from None
        if len(raw) > 1048576:
            raise RuntimeError("Response exceeds this example client's 1 MiB limit.")
        if notification and not raw:
            return None
        try:
            data = json.loads(raw)
        except (ValueError, UnicodeError):
            raise RuntimeError("Expected JSON. Use a full MCP SDK for streaming responses.") from None
        if data.get("error"):
            raise RuntimeError(f"JSON-RPC error: {data['error'].get('code', 'unknown')}")
        if not notification and data.get("id") != self.request_id:
            raise RuntimeError("Unexpected JSON-RPC response id.")
        return data.get("result", {})

    def initialize(self):
        result = self.rpc("initialize", {
            "protocolVersion": "2025-11-25",
            "capabilities": {},
            "clientInfo": {"name": "stacloud-example", "version": "1.0"},
        })
        if not isinstance(result.get("protocolVersion"), str):
            raise RuntimeError("Server did not negotiate an MCP protocol version.")
        self.headers["MCP-Protocol-Version"] = result["protocolVersion"]
        self.rpc("notifications/initialized", notification=True)
        return result

    def call_tool(self, name, arguments=None):
        result = self.rpc("tools/call", {"name": name, "arguments": arguments or {}})
        if result.get("isError"):
            raise RuntimeError(f"Tool {name} failed; inspect permissions and schema in the Panel.")
        if "structuredContent" in result:
            return result["structuredContent"]
        for item in result.get("content", []):
            if item.get("type") == "text":
                return json.loads(item["text"])
        raise RuntimeError("Tool returned no structured or text result.")


def main():
    client = STACloudMCP(os.environ.get("STAC_MCP_TOKEN"))
    client.initialize()
    tools = client.rpc("tools/list")
    print("Available tools:", ", ".join(t["name"] for t in tools.get("tools", [])))
    print(json.dumps(client.call_tool("get_server"), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    try:
        main()
    except (ValueError, RuntimeError) as error:
        print(str(error), file=sys.stderr)
        sys.exit(1)
