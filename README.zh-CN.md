# Ars Inveniendi

**发现之法** · [English](README.md) · [阅读中文全文](skills/ars-inveniendi/references/zh.md) · [安装与连接](INSTALL.md) · [下载源码](https://github.com/Eidolve/ars-inveniendi/archive/refs/heads/main.zip)

一套供人和智能体共同使用的研究方法。找到决定结果的差别，选择最有价值的实验，让这一次发现改变下一次探索。

假设两种算法在所有任务上都赢了外部参照，平均耗时也完全相同。值得换掉现有算法吗？

| 耗时，毫秒 | 外部参照 | 现有算法 | 候选算法 |
| --- | ---: | ---: | ---: |
| 短序列 | 12 | 10 | **8** |
| 长序列 | 20 | **15** | 17 |

短序列省下的时间，恰好被长序列多花的时间抵消。最有价值的发现藏在这个反转里。随长度变化的究竟是什么？能否在运行之前预测优势在哪一点反转？如果能，算上选择和切换的成本，整个系统还会快多少？

从一个现象走到一个好问题，再从好问题走到有用的行动。这就是 Ars Inveniendi 的用法。

## 从手上的问题开始

| 研究中的选择 | 阅读 |
| --- | --- |
| 困难来自问题本身，还是表示方式？ | [发现](skills/ars-inveniendi/references/discovery.md) · 同一个目标函数为何产生完全不同的步长 |
| 下一批算力应该投在哪里？ | [规模与速度](skills/ars-inveniendi/references/scaling.md) · 何时扩大探索，何时等待关键观察 |
| 一个研究者、不同模型和多台设备如何协作？ | [协作](skills/ars-inveniendi/references/collaboration.md) · 独立思考、共享实验与整合 |
| 一个局部突破能够保留多少？ | [迁移](skills/ars-inveniendi/references/transfer.md) · 追踪实际收益，预测在什么条件下会反转 |
| 其他研究如何改变了寻找解法的方式？ | [原始研究](skills/ars-inveniendi/references/sources.md) · 从莱布尼茨到 AlphaZero、AlphaProof 与 AlphaEvolve |

[中文全文](skills/ars-inveniendi/references/zh.md)涵盖上述方法。各主题的英文原文可独立阅读。

## 直接运行

在项目目录使用 Node.js 20 或更高版本。三个例子采用明确给出的示例数据，无需其他依赖。

```sh
node skills/ars-inveniendi/scripts/ars.mjs design examples/design.json
node skills/ars-inveniendi/scripts/ars.mjs schedule examples/schedule.json
node skills/ars-inveniendi/scripts/ars.mjs compare examples/compare.json
```

**选择实验**　四种解释指向四种不同的行动。一次选齐所需实验，最低成本是 5 个单位。等第一个观察结果再决定做哪一项，最坏只需要 3 个单位。设备充裕时，一次并行做完可能更早得到答案。

**安排并行**　准备两分钟，同一设备上的两项工作各用五分钟，后续还需三分钟。工期下界为 15 分钟。把 CPU 从 8 个加到 16 个，工期不变。换成两台设备、10 个 CPU，工期降至 10 分钟。

![相同工作在三种资源组合下的排程，工期分别为 15、12、10 分钟](examples/schedule.svg)

**比较结果**　重现开头的反转，再看另一项指标上的代价。对重复观测，工具会指出哪些任务虽然中位数变好，却同时出现了两个方向的明显变化。

[计算方法与输入格式](skills/ars-inveniendi/references/tools.md) · [动手改变实验条件](examples/README.md)

## 交给智能体

> 明天之前只有一台设备可用。对这个异常现象，我们有两种解释。找出哪次观测足以改变设计选择，先启动相互独立的工作，再根据第一项结果决定把剩余时间投向哪里。

[Agent Skill](skills/ars-inveniendi/) 可以独立使用。[MCP 服务](mcp.mjs) 提供相同的阅读与计算能力。Codex、Claude Code 和 Gemini CLI 可通过插件或扩展接入。

[安装与连接](INSTALL.md) · [MIT](LICENSE) · Shuxing Yang
