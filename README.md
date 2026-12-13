# Ars Inveniendi

**The art of discovery** · [中文](README.zh-CN.md) · [Read the method](skills/ars-inveniendi/SKILL.md) · [Install](INSTALL.md) · [Download](https://github.com/Eidolve/ars-inveniendi/archive/refs/heads/main.zip)

A research method for people and agents working on questions where the next experiment depends on what the last one taught us.

Suppose two algorithms both beat the reference on every case. They also have the same mean runtime. Should the new one replace the old?

| Time in ms | Reference | Current | Candidate |
| --- | ---: | ---: | ---: |
| Short stream | 12 | 10 | **8** |
| Long stream | 20 | **15** | 17 |

The new method saves exactly as much time on short streams as it loses on long ones. That reversal is the most useful result. What changes with length? Can we predict the crossover **before** choosing the algorithm? Would a switch still pay for itself?

Ars Inveniendi helps turn observations like this into a new question, an experiment and a decision. The method works on paper. Its three optional calculations run locally, with the same inputs in a terminal and over MCP.

## Where to begin

| If you are asking… | Start here |
| --- | --- |
| Is the difficulty intrinsic, or did our formulation create it? | [Discovery](skills/ars-inveniendi/references/discovery.md) · Two identical objectives give radically different steps |
| What is worth a thousand runs? | [Scaling](skills/ars-inveniendi/references/scaling.md) · Choose between breadth, depth, fidelity and repetitions |
| Which work can proceed independently? | [Collaboration](skills/ars-inveniendi/references/collaboration.md) · Coordinate one researcher, several models or a shared lab |
| Does a local improvement survive in use? | [Transfer](skills/ars-inveniendi/references/transfer.md) · Predict what travels and where it reverses |
| How have other researchers changed the search itself? | [Sources](skills/ars-inveniendi/references/sources.md) · From Leibniz to AlphaZero, AlphaProof and AlphaEvolve |

## Try it

With Node.js 20+ in a checkout, run the three examples. They use explicit illustrative inputs and need no packages, accounts or model keys.

```sh
node skills/ars-inveniendi/scripts/ars.mjs design examples/design.json
node skills/ars-inveniendi/scripts/ars.mjs schedule examples/schedule.json
node skills/ars-inveniendi/scripts/ars.mjs compare examples/compare.json
```

**Design.** Four explanations suggest four different actions. The cheapest fixed set of experiments costs 5 units. Waiting for the first observation reduces the worst-case cost to 3. If all apparatus is available at once, the fixed set can finish sooner.

**Schedule.** One instrument must run two five-minute jobs between two minutes of preparation and three minutes of follow-up. The schedule reaches the 15-minute lower bound. Doubling CPUs leaves it there. A second device and 10 CPU slots bring it to 10 minutes.

![A second device saves three minutes. Two more CPU slots then save two more.](examples/schedule.svg)

**Compare.** Recover the reversal above. A second metric shows the cost in quality. Repeated observations of another workload disagree even though their median favors the candidate.

[Inputs, assumptions and algorithms](skills/ars-inveniendi/references/tools.md) · [Run a small research study](examples/README.md)

## Bring it to a research problem

> We have one instrument until tomorrow and two explanations for an unexpected result. Find the observation that would change what we build. Start independent work now. Use the first result to decide which branch deserves the remaining time.

The [Agent Skill](skills/ars-inveniendi/) contains the method, references and calculations. The [MCP server](mcp.mjs) exposes the same material to other clients. Codex, Claude Code and Gemini CLI can load the repository as a plugin or extension. [Choose an entry point](INSTALL.md).

*Ars inveniendi* is a Latin name for the art of discovery. The most valuable result of a search may be a better way to ask the next question.

[MIT](LICENSE) · Shuxing Yang
