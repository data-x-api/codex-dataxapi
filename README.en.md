# DataXAPI plugin for Codex: Douyin, Xiaohongshu, WeChat and more

[中文](README.md) | English

Public data from Douyin, Xiaohongshu (RedNote), WeChat Official Accounts and Channels, Weibo, Bilibili, Zhihu, Kuaishou, TikTok, YouTube, X, Instagram and more, inside Codex: search posts, read comments, look up accounts and their posts, trending lists, video to text. Nothing to deploy and no logins to those platforms; finding an endpoint and its price is free, data is paid per call, and a failed call is free.

## Install

```sh
codex plugin marketplace add data-x-api/codex-dataxapi
codex plugin add dataxapi@dataxapi
```

Or add the marketplace, then type `/plugins` in Codex and install DataXAPI.

The plugin connects DataXAPI's remote MCP server (five tools: `find`, `describe`, `call`, `read_more`, `account`) and adds one skill, `dataxapi-data`: find the endpoint, say the price, then fetch.

## Sign in

`find` and `describe` work without signing in. `call` needs an account:

```sh
codex mcp login dataxapi
```

Sign in to DataXAPI in the browser and approve. A new account comes with a free trial of up to 333 calls, no card.

To use an API key instead, skip the plugin, make a key in the [console](https://dataxapi.com/console/keys/?ref=codex-plugin-en) (set daily and monthly spending caps), and run:

```sh
export DATAXAPI_API_KEY=your_key
codex mcp add dataxapi --url "https://api.dataxapi.com/mcp?ch=codex-plugin" --bearer-token-env-var DATAXAPI_API_KEY
```

## Check

```sh
node test.mjs
```

Checks the marketplace, the manifest, the MCP entry and the skill, and connects once without signing in: five tools listed, `find` finds an endpoint, nothing charged.

Links: [endpoints and prices](https://dataxapi.com/?ref=codex-plugin-en) · [Codex setup](https://dataxapi.com/integrations/codex/?ref=codex-plugin-en) · [issues](https://github.com/data-x-api/codex-dataxapi/issues) · support@dataxapi.com

MIT. Not an official OpenAI plugin.
