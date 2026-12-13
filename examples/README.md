# Change one assumption · 改变一个条件

The three examples use constructed inputs. Try predicting the result before running each change. Run these commands at the repository root.

## Would waiting pay?

In [design.json](design.json), the first experiment removes device work. If the slowdown persists, vary submission count. If it vanishes, try an exclusive device. The fixed panel costs 5. The adaptive plan costs at most 3.

Change the first probe so all four models allow both outcomes. That observation can no longer tell you which branch to run. Read `unresolved` to see which decisions need a new measurement. Now restore the original predictions, but give both host-side explanations the same action. Can the program skip an experiment?

在第一个实验中，把四种预测全部改为 `["persists", "vanishes"]`。观察还缺什么信息。恢复原预测，再把两种主机端原因对应的行动改成同一项。哪些区别已经不影响行动？

## Would more workers help?

Use [schedule.json](schedule.json). Start with one device and eight CPU slots. Each device run needs four CPU slots. The independent derivation uses two slots until minute four. Compare the following cases.

| CPU | Devices | Minutes | Lower bound |
| ---: | ---: | ---: | ---: |
| 8 | 1 | 15 | 15 |
| 16 | 1 | 15 | 15 |
| 8 | 2 | 12 | 10 |
| 10 | 2 | 10 | 10 |

```sh
node --input-type=module <<'JS'
import { readFileSync } from 'node:fs'
import { invoke } from './skills/ars-inveniendi/scripts/tools.mjs'
const input = JSON.parse(readFileSync('examples/schedule.json'))
for (const [cpu, device] of [[8,1], [16,1], [8,2], [10,2]]) {
  const capacity = { ...input.capacity, cpu, device }
  const { duration, lowerBound } = invoke('schedule', { ...input, capacity })
  console.log({ cpu, device, duration, lowerBound })
}
JS
```

The 12-minute result is worth challenging. With eight CPUs and two devices, postpone the derivation until both device jobs finish. That frees eight CPUs at minute two, but moves the derivation to minutes seven through eleven. It finishes the batch later. Can you prove that 10 minutes is impossible under these particular requirements?

**Hint.** A 10-minute plan has to start both device runs at minute two. The four-minute derivation then has nowhere to run before the fit. For an 11-minute plan both device runs must start by minute three and overlap until at least minute seven. The derivation cannot finish before that overlap or run afterwards and finish by minute eight. Thus 12 is optimal even though the general bound is 10.

这说明排程和最优性是两个问题。通用下界给出 10 分钟，结合任务必须连续执行这一条件，还可以证明第三行的 12 分钟已经最优。

## Which gain survives?

In [compare.json](compare.json), both implementations beat the outside reference twice. Short and long streams move in opposite directions. If short streams account for a fraction p, the expected time saved per request is 4p − 2 ms. A speed-only decision changes at p = 1/2. A quality requirement can change it again.

The cold-start gains are +1, −1 and +1 ms. Their median is positive. A new run can still be slower. Look for changes in startup state or contention, then repeat under matched conditions.

外部胜数相同，内部变化相反。设短序列占比为 p，每次请求平均节省 4p − 2 毫秒。如果质量也有要求，就要把短序列的质量变化一起纳入选择。
