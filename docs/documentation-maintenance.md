# Public documentation

Reviewed 13 December 2026. The public guide content is in
`scripts/prepare-docs-content.py`; it generates `components/docs/content.json`,
the two runnable Egg examples and the reviewed API Markdown download.

The authoring references were the owner-supplied `stacloud-mcp-api-docs.docx`
and these source snapshots:

- Panel `ddf68e372782079f6b64d6acdb4ecaf05a79ddf7`: `docs/mcp.md`,
  `PortalTool`, `McpFileService`, `McpPathPolicy`, `McpAccess`, MCP controllers,
  translations, client configuration and startup controller.
- MultiEgg `898187d4c9d41e7404c418c1500d51082b98b297`: Code Languages JSON
  variables and `code-languages/start.sh` / `git-sync.sh`.
- Official client documentation linked inside the connection guide. Client
  configuration and names may change independently of the STA Cloud server.

No Panel or Egg source was modified for this documentation release. This release
does not provision MCP credentials or change any customer's server.

Rebuild content with `python scripts/prepare-docs-content.py`. The DOCX is a fresh
public reference generated from the reviewed API content, rather than a direct
copy of a private attachment. To regenerate it, run
`node scripts/export-docs-docx.cjs` with the reputable `docx` package available
through a local authoring environment (`NODE_PATH` may be used). That authoring
package is not required by the website build or shipped browser JavaScript.

Validation:

- `npm run build` and `npm run seo:check` verify all 44 static canonical pages,
  including 12 documentation pages, metadata and navigation.
- `python scripts/check-docs-examples.py` starts the downloadable Python and
  Node.js examples locally, exercises the MCP client's read-only flow against a
  local mock, verifies error/redirect handling and inspects the generated DOCX.
- Local mock tests do not establish connectivity to a real customer's server.
  Do not embed a real token in fixtures, guides, screenshots or public files.

When API behavior changes, review the permission-filtered tool list, root/Console
conditions, hash handling for binary files and parent-directory requirements.
Do not infer support for every newer MCP protocol version or every AI client
from one successful connection.
