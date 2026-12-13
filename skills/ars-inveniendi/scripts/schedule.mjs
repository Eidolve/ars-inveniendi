// Critical-path list scheduling. Each state transition completes all jobs
// ending at that instant before allocating the newly available resources.
export function schedule({ capacity, jobs }) {
  const byName = new Map(jobs.map(job => [job.name, job]))
  if (byName.size !== jobs.length) throw Error('Job names must be distinct')
  const depends = new Map()
  const children = new Map(jobs.map(job => [job.name, []]))
  const work = new Map(Object.keys(capacity).map(k => [k, 0]))
  for (const job of jobs) {
    const parents = new Set(job.after ?? [])
    depends.set(job.name, parents.size)
    for (const parent of parents) {
      if (!byName.has(parent)) throw Error('Unknown dependency ' + parent)
      children.get(parent).push(job)
    }
    for (const [resource, units] of Object.entries(job.needs)) {
      if (!work.has(resource) || units > capacity[resource]) throw Error(job.name + ' exceeds capacity for ' + resource)
      work.set(resource, work.get(resource) + job.duration * units)
    }
  }
  const order = jobs.filter(job => !depends.get(job.name))
  const pending = new Map(depends)
  function release(job, counters, queue) {
    for (const child of children.get(job.name)) {
      const count = counters.get(child.name) - 1
      counters.set(child.name, count)
      if (!count) queue.push(child)
    }
  }
  for (const job of order) release(job, pending, order)
  if (order.length !== jobs.length) throw Error('Cyclic dependencies')
  const earliest = new Map()
  for (const job of order) {
    const start = (job.after ?? []).reduce((t, parent) => Math.max(t, earliest.get(parent)), 0)
    earliest.set(job.name, start + job.duration)
  }
  const span = new Map()
  for (const job of order.reverse()) {
    const tail = children.get(job.name).reduce((t, child) => Math.max(t, span.get(child.name)), 0)
    span.set(job.name, job.duration + tail)
  }
  const priority = (a, b) => span.get(b.name) - span.get(a.name) || a.name.localeCompare(b.name)
  let ready = jobs.filter(j => !depends.get(j.name))
  let running = [], now = 0
  const free = { ...capacity }, timeline = []
  function reserve(job, sign) {
    for (const [k, units] of Object.entries(job.needs)) free[k] -= sign * units
  }
  do {
    ready.sort(priority)
    ready = ready.filter(job => {
      if (Object.entries(job.needs).some(([k, units]) => free[k] < units)) return true
      reserve(job, 1)
      const end = now + job.duration
      running.push({ job, end })
      timeline.push({ name: job.name, start: now, end, needs: job.needs })
      return false
    })
    now = running.reduce((t, r) => Math.min(t, r.end), Infinity)
    running = running.filter(({ job, end }) => {
      if (end > now) return true
      reserve(job, -1)
      release(job, depends, ready)
      return false
    })
  } while (running.length || ready.length)
  const criticalPath = Math.max(...span.values())
  const load = Object.fromEntries([...work].map(([k, value]) => [k, value / capacity[k]]))
  // All uses of a resource must fit between the earliest possible first use
  // and the shortest unfinished tail after its last use.
  const bounds = Object.fromEntries([...work.keys()].map(k => {
    const users = jobs.filter(job => Object.hasOwn(job.needs, k))
    if (!users.length) return [k, 0]
    const before = Math.min(...users.map(j => earliest.get(j.name) - j.duration))
    const after = Math.min(...users.map(j => span.get(j.name) - j.duration))
    return [k, before + load[k] + after]
  }))
  const lowerBound = Math.max(criticalPath, ...Object.values(bounds))
  return { duration: now, lowerBound, criticalPath, load, bounds, timeline }
}
