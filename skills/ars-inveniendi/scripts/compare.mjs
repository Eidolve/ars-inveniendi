const median = ns => {
  const xs = [...ns].sort((a, b) => a - b)
  const m = Math.floor(xs.length / 2)
  return xs.length % 2 ? xs[m] : (xs[m - 1] + xs[m]) / 2
}
const show = value => Number(value.toPrecision(14))
const tally = () => ({ better: 0, equivalent: 0, worse: 0, mixed: 0 })

function paired(candidate, control, { goal, tolerance = 0 }, label) {
  const a = [candidate].flat(), b = [control].flat()
  if (a.length !== b.length) throw Error('Unpaired observations for ' + label)
  const diffs = a.map((x, i) => goal === 'min' ? b[i] - x : x - b[i])
  const boundary = i => tolerance === 0 ? 0 : tolerance + Number.EPSILON * Math.max(Math.abs(a[i]), Math.abs(b[i]))
  const up = diffs.some((d, i) => d > boundary(i))
  const down = diffs.some((d, i) => d < -boundary(i))
  const outcome = up && down ? 'mixed' : up ? 'better' : down ? 'worse' : 'equivalent'
  return { outcome, medianGain: show(median(diffs)), range: [Math.min(...diffs), Math.max(...diffs)].map(show), n: a.length }
}

// Count paired cases within a metric and a family. Do not pool incomparable units.
export function compare({ metrics, pairs }) {
  const seen = new Set(), groups = new Map(), changes = [], tradeoffs = new Map()
  for (const { family, item, metric, candidate, incumbent, reference } of pairs) {
    const id = JSON.stringify([family, item, metric])
    if (seen.has(id)) throw Error('Combine repeated pairs into arrays for ' + id)
    seen.add(id)
    if (!Object.hasOwn(metrics, metric)) throw Error('Unknown metric ' + metric)
    const key = JSON.stringify([family, metric])
    if (!groups.has(key)) groups.set(key, { family, metric, againstIncumbent: tally() })
    const summary = groups.get(key)
    const diff = paired(candidate, incumbent, metrics[metric], id)
    summary.againstIncumbent[diff.outcome]++
    if (reference !== undefined) {
      summary.incumbentVsReference ??= tally()
      summary.candidateVsReference ??= tally()
      summary.incumbentVsReference[paired(incumbent, reference, metrics[metric], id).outcome]++
      summary.candidateVsReference[paired(candidate, reference, metrics[metric], id).outcome]++
    }
    if (diff.outcome === 'equivalent') continue
    changes.push({ family, item, metric, ...diff })
    const caseKey = JSON.stringify([family, item])
    if (!tradeoffs.has(caseKey)) tradeoffs.set(caseKey, { family, item, better: [], worse: [], mixed: [] })
    tradeoffs.get(caseKey)[diff.outcome].push(metric)
  }
  return {
    groups: [...groups.values()],
    tradeoffs: [...tradeoffs.values()].filter(t => t.better.length && t.worse.length),
    changes
  }
}
