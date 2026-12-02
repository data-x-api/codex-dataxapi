// node test.mjs: the marketplace, the plugin manifest, its MCP entry and the skill are what Codex reads
// (Codex CLI 0.173.0 installed them on 2026-12-02), and the remote MCP server lists its tools and finds
// without signing in (network, no charge). The test's own address is marked so it is not counted as use.
import test from "node:test";
import assert from "node:assert";
import { existsSync, readFileSync } from "node:fs";

const json = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const MCP = "https://api.dataxapi.com/mcp";

test("the marketplace lists the plugin with a policy and a category", () => {
  const market = json("./.agents/plugins/marketplace.json");
  assert.strictEqual(market.name, "dataxapi");
  const [entry] = market.plugins;
  assert.strictEqual(entry.name, "dataxapi");
  assert.strictEqual(entry.source.source, "local");
  assert.ok(entry.source.path.startsWith("./"));
  assert.ok(existsSync(new URL(`${entry.source.path}/.codex-plugin/plugin.json`, import.meta.url)));
  assert.ok(entry.policy.installation && entry.policy.authentication && entry.category);
});

test("the plugin names its skills and its MCP server, which is ours and marked as the plugin's", () => {
  const plugin = json("./plugins/dataxapi/.codex-plugin/plugin.json");
  for (const field of ["name", "version", "description"]) assert.ok(plugin[field], field);
  assert.ok(plugin.author.name && plugin.interface.displayName);
  assert.strictEqual(plugin.skills, "./skills/");
  const servers = json("./plugins/dataxapi/.mcp.json").mcpServers;
  assert.deepStrictEqual(Object.keys(servers), ["dataxapi"]);
  assert.strictEqual(servers.dataxapi.url, `${MCP}?ch=codex-plugin`);
  assert.ok(!("headers" in servers.dataxapi) && !("http_headers" in servers.dataxapi), "no key is written into the plugin");
});

test("the skill has a name and a description", () => {
  const text = readFileSync(new URL("./plugins/dataxapi/skills/dataxapi-data/SKILL.md", import.meta.url), "utf8");
  const front = text.match(/^---\n([\s\S]*?)\n---\n/);
  assert.ok(front, "frontmatter");
  assert.match(front[1], /^name: dataxapi-data$/m);
  assert.match(front[1], /^description: .+/m);
});

async function rpc(session, id, method, params) {
  const res = await fetch(`${MCP}?ch=codex-plugin-test`, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream", ...(session ? { "mcp-session-id": session } : {}) },
    body: JSON.stringify({ jsonrpc: "2.0", id, method, ...(params ? { params } : {}) }),
  });
  assert.strictEqual(res.status, 200);
  return { session: res.headers.get("mcp-session-id") ?? session, body: await res.json() };
}

test("the remote server lists its tools and finds without signing in", async () => {
  const init = await rpc(null, 1, "initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "codex-dataxapi-test", version: "0" } });
  assert.strictEqual(init.body.result.serverInfo.name, "dataxapi");
  const list = await rpc(init.session, 2, "tools/list");
  const names = list.body.result.tools.map((t) => t.name);
  for (const name of ["account", "call", "describe", "find", "read_more"]) assert.ok(names.includes(name), name);
  const found = await rpc(init.session, 3, "tools/call", { name: "find", arguments: { query: "小红书 笔记评论" } });
  assert.ok(!found.body.result.isError);
  assert.match(found.body.result.content[0].text, /xiaohongshu/);
});
