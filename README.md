# DataXAPI 的 Codex 插件：抖音、小红书、公众号等平台数据

中文 | [English](README.en.md)

在 Codex 里直接取抖音、小红书、微信公众号、视频号、微博、B 站、知乎、快手，以及 TikTok、YouTube、X、Instagram 等平台的公开数据：搜内容、看评论、查账号和作品、看热榜、视频转文字。不用部署服务，不用登录这些平台；查接口和价格免费，取数按次付费，失败的调用不收费。

## 安装

```sh
codex plugin marketplace add data-x-api/codex-dataxapi
codex plugin add dataxapi@dataxapi
```

也可以加完插件市场后，在 Codex 里输入 `/plugins`，找到 DataXAPI 安装。

插件做两件事：

1. 接上 DataXAPI 的远程 MCP 服务，Codex 多出 5 个工具：`find`（按需求找接口）、`describe`（参数和价格）、`call`（取一页数据）、`read_more`（读长结果）、`account`（看余额）。
2. 带一个技能 `dataxapi-data`：先找接口、先报价，再取数；没登录时教用户怎么开通。

## 登录

`find` 和 `describe` 不登录就能用。真正取数的 `call` 要登录：

```sh
codex mcp login dataxapi
```

浏览器里登录 DataXAPI 并同意授权。没有账户会先注册，新账户可免费试用最多 333 次调用，不用绑卡。

想用 API Key、不想登录：不装插件，在 [控制台](https://dataxapi.com/console/keys/?ref=codex-plugin) 建一个 Key（建议设每日和每月的花费上限），然后：

```sh
export DATAXAPI_API_KEY=你的Key
codex mcp add dataxapi --url "https://api.dataxapi.com/mcp?ch=codex-plugin" --bearer-token-env-var DATAXAPI_API_KEY
```

## 用起来

直接用中文说要什么，例如：

- “用 DataXAPI 搜一下小红书上最近讲露营装备的笔记，取第一页，先告诉我多少钱”
- “用 DataXAPI 看看这条抖音视频下面大家在说什么”
- “用 DataXAPI 列出这个公众号最近 10 篇文章的标题和链接”

2026-12-02 在 Codex CLI 0.173.0 里装好后，不登录问“小红书笔记评论有没有接口、一次多少钱”，Codex 调了 `find` 和 `describe`，回答：

```text
有。DataXAPI 支持按笔记 ID 或链接获取一级评论，每次返回一页，通常约 10 条，最多 20 条。

`xiaohongshu.notes.comments.list` — 0.02 美元/次（每页）
```

每次调用都在 DataXAPI 控制台的调用记录里，标着 MCP。

## 验证

```sh
node test.mjs
```

检查插件市场、插件声明、MCP 配置和技能格式，再不登录连一次远程服务：能列出 5 个工具、`find` 能找到接口，不产生费用。

## 链接

- 接口和价格：https://dataxapi.com/?ref=codex-plugin
- Codex 接入说明：https://dataxapi.com/zh/integrations/codex/?ref=codex-plugin
- 给 AI 读的说明：https://dataxapi.com/zh/llms.txt
- 问题和建议：https://github.com/data-x-api/codex-dataxapi/issues ，或写信到 support@dataxapi.com

MIT 许可。不是 OpenAI 的官方插件。
