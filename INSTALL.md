# Use Ars Inveniendi · 安装与连接

Pick one route. The [method](skills/ars-inveniendi/SKILL.md) and [中文全文](skills/ars-inveniendi/references/zh.md) work without software. The three calculations and local MCP server need Node.js 20+ on the host. They use only built-in modules.

按使用习惯任选一种方式。阅读和使用研究方法无需运行环境。计算工具与本地 MCP 服务使用 Node.js 20 或更高版本，无需安装其他包。插件已包含 Skill 和 MCP。

## Agent Skill

```sh
npx skills add Eidolve/ars-inveniendi --skill ars-inveniendi
```

Or copy the entire [skills/ars-inveniendi](skills/ars-inveniendi/) directory into your client's skills directory. For a project with the `.agents/skills` convention, the result is `.agents/skills/ars-inveniendi/SKILL.md` with the adjacent `references` and `scripts` directories.

也可以把整个技能目录复制到客户端的技能路径。提问时说明你的问题、现有做法和真正影响选择的条件。

> Use Ars Inveniendi to find two explanations for the reversal in these results. Run the comparison that can distinguish them under the remaining budget.

## Codex

```sh
codex plugin marketplace add Eidolve/ars-inveniendi
codex plugin add ars-inveniendi@eidolve
```

From a downloaded checkout, use `codex plugin marketplace add .` for the first command. The plugin supplies the skill and the local MCP tools.

## Claude Code

```text
/plugin marketplace add Eidolve/ars-inveniendi
/plugin install ars-inveniendi@eidolve
```

To use a local checkout for one session, launch `claude --plugin-dir /absolute/path/to/ars-inveniendi`.

## Gemini CLI

```sh
gemini extensions install https://github.com/Eidolve/ars-inveniendi
```

## Other MCP clients · 其他 MCP 客户端

Download the repository, or clone it. Use the absolute path to the local file. Hosts with a graphical form take `node` as the command and that path as the single argument.

下载项目或执行以下命令。在本地客户端选择 stdio，命令填写 `node`，参数填写下载目录中 `mcp.mjs` 的绝对路径。Windows 可以使用正斜杠，例如 `D:/research/ars-inveniendi/mcp.mjs`。

```sh
git clone https://github.com/Eidolve/ars-inveniendi.git
cd ars-inveniendi
```

```json
{
  "mcpServers": {
    "ars-inveniendi": {
      "command": "node",
      "args": ["/absolute/path/to/ars-inveniendi/mcp.mjs"]
    }
  }
}
```

The process waits for JSON-RPC messages over stdio. A local MCP host starts it on demand. No web service is required. For a host that accepts only a URL, use its local bridge or the written method.

| Tool | Input | Result |
| --- | --- | --- |
| `read_method` | `{"topic":"zh"}` or a chapter name | Guide in Markdown |
| `design` | [Predictions](examples/design.json) | Next probe, conditional branches, costs, unresolved pairs |
| `schedule` | [Resources and jobs](examples/schedule.json) | Feasible timeline and duration bounds |
| `compare` | [Paired observations](examples/compare.json) | Changes by family and metric, mixed results and tradeoffs |

The same eight chapters are MCP resources at `ars://guide/{topic}`. Available topics are `method`, `discovery`, `scaling`, `collaboration`, `transfer`, `sources`, `tools` and `zh`.

## Terminal · 命令行

```sh
node skills/ars-inveniendi/scripts/ars.mjs read_method zh
node skills/ars-inveniendi/scripts/ars.mjs design examples/design.json
node skills/ars-inveniendi/scripts/ars.mjs schema compare
```

Pass a file or pipe a JSON object on stdin. To put `ars` and `ars-mcp` on your path, run `npm install --global .` from a local checkout. The scripts operate on supplied data. Run the actual experiments with your own lab, cluster or code.

参见[输入和算法](skills/ars-inveniendi/references/tools.md)。计算工具输出实验选择、排程建议和比较结果，实验仍然在自己的设备、集群或程序中执行。
