// A model names an action and predicts one or more possible outcomes per probe.
// Two models need separating only when they recommend different actions.
export function design({ actions, probes }) {
  const names = Object.keys(actions)
  const pairs = names.flatMap((a, i) => names.slice(i + 1)
    .filter(b => actions[a] !== actions[b]).map(b => [a, b]))
  const options = probes.map(({ name, cost, predictions }) => {
    const outcomes = new Map()
    for (const model of names) {
      if (!Object.hasOwn(predictions, model)) throw Error(name + ' lacks a prediction for ' + model)
      for (const result of [predictions[model]].flat()) {
        if (!outcomes.has(result)) outcomes.set(result, new Set())
        outcomes.get(result).add(model)
      }
    }
    const separates = ([a, b]) => ![...outcomes.values()].some(set => set.has(a) && set.has(b))
    return { name, cost, outcomes, separates }
  })
  if (new Set(options.map(p => p.name)).size !== options.length) throw Error('Probe names must be distinct')
  const unresolved = pairs.filter(pair => !options.some(p => p.separates(pair)))
  const conflicts = pairs.filter(pair => !unresolved.includes(pair))
  // Each bit stands for one separable disagreement. A panel covers their union.
  const bit = i => 1n << BigInt(i)
  const masks = options.map(p => conflicts.reduce((m, pair, i) => p.separates(pair) ? m | bit(i) : m, 0n))
  const full = bit(conflicts.length) - 1n
  const memo = new Map()
  function panel(left) {
    if (!left) return { cost: 0, probes: [] }
    if (memo.has(left)) return memo.get(left)
    let best
    const first = left & -left
    // Every complete panel has to cover this pair somewhere.
    options.forEach((probe, i) => {
      if (!(masks[i] & first)) return
      const rest = panel(left & ~masks[i])
      const cost = probe.cost + rest.cost
      if (!best || cost < best.cost) best = { cost, probes: [probe.name, ...rest.probes] }
    })
    memo.set(left, best)
    return best
  }

  // A response can only reduce the surviving set. A probe that might leave
  // the entire set intact cannot improve worst-case cost with positive prices.
  const solved = new Map()
  function adaptive(models) {
    const key = JSON.stringify(models)
    if (solved.has(key)) return solved.get(key)
    const alive = new Set(models)
    const needed = conflicts.filter(([a, b]) => alive.has(a) && alive.has(b))
    const choices = [...new Set(models.map(m => actions[m]))]
    if (!needed.length) return { cost: 0, actions: choices }
    let best
    for (const p of options) {
      if ([...p.outcomes.values()].some(set => models.every(m => set.has(m)))) continue
      const branches = []
      for (const [outcome, compatible] of p.outcomes) {
        const next = models.filter(m => compatible.has(m))
        if (next.length) branches.push({ outcome, models: next, plan: adaptive(next) })
      }
      const cost = p.cost + Math.max(...branches.map(b => b.plan.cost))
      if (!best || cost < best.cost) best = { cost, probe: p.name, branches }
    }
    solved.set(key, best)
    return best
  }
  const tree = adaptive(names)
  const fixed = panel(full)
  // Return one decision at a time. Do not expand a large decision DAG into text.
  return {
    next: tree.probe ?? null, worstCost: tree.cost, fixed,
    saved: fixed.cost - tree.cost, unresolved,
    outcomes: tree.branches?.map(({ outcome, models, plan }) => ({
      outcome, models, next: plan.probe ?? null, remainingCost: plan.cost,
      ...(plan.actions && { actions: plan.actions })
    })) ?? [], ...(tree.actions && { actions: tree.actions })
  }
}
