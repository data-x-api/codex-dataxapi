# Security policy

## Reporting a vulnerability

Please report security problems privately to **support@dataxapi.com**, with "Security" in the subject. Do not open a public issue for them.

Include what you found, how to reproduce it, and which part it affects:

- this plugin's files (the marketplace entry, the plugin manifest, `.mcp.json`, the skill);
- DataXAPI's remote MCP server at `https://api.dataxapi.com/mcp` or its sign-in (OAuth);
- the DataXAPI API at `https://api.dataxapi.com`.

We reply within three working days, tell you whether we can reproduce it, and say when a fix is out. Please give us a reasonable time to fix it before you disclose it.

## What the plugin does and does not do

- It runs no local code: it registers a remote MCP server by its address and adds one skill written in Markdown.
- It stores no API key. Sign-in is OAuth through `codex mcp login dataxapi`; Codex keeps the token.
- The MCP tools only read public data and the signed-in account's own balance and usage. Nothing posts, deletes or changes anything on any platform.

## Supported versions

Only the latest version on the default branch is supported.
