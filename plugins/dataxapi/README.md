# DataXAPI plugin for Codex

Public data from Douyin, Xiaohongshu (RedNote), WeChat Official Accounts and Channels, Weibo, Bilibili, Zhihu, Kuaishou, TikTok, YouTube, X, Instagram and more, inside Codex: search posts, read comments, look up accounts and their posts, trending lists, video to text.

在 Codex 里直接取抖音、小红书、微信公众号、视频号、微博、B 站、知乎、快手，以及 TikTok、YouTube、X、Instagram 等平台的公开数据。

- **MCP server:** `https://api.dataxapi.com/mcp` (five tools: `find`, `describe`, `call`, `read_more`, `account`). `find` and `describe` work without signing in; `call` needs `codex mcp login dataxapi`.
- **Skill:** `dataxapi-data` finds the endpoint, says the price, then fetches.

Install, sign-in and prices: see the [repository README](https://github.com/data-x-api/codex-dataxapi#readme). Security: [SECURITY.md](SECURITY.md). License: MIT.
