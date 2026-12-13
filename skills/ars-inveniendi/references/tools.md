# Three calculations

Use these for decisions with explicit inputs. All three run locally with Node.js 20+ and no packages. In this skill directory, run `node scripts/ars.mjs schema design` for the input shape, or replace `design` with another command. Supply JSON on stdin or as a file. MCP accepts the same objects.

## design · Which experiment changes the decision?

Map explanations to actions and state the possible outcomes of each probe. Different explanations that imply the same action need no separation. Use a list when a model allows several labels. Labels in one probe must refer to mutually exclusive observations.

```json
{
  "actions": {"thermal": "cool", "queue": "batch", "copy": "reuse"},
  "probes": [
    {"name": "cool device", "cost": 1, "predictions": {"thermal": "faster", "queue": "same", "copy": "same"}},
    {"name": "preload", "cost": 2, "predictions": {"thermal": ["faster", "same"], "queue": "same", "copy": "faster"}}
  ]
}
```

Read `next`, then follow the observed branch in `outcomes`. For a deeper plan, rerun with `actions` restricted to the surviving models. An unpredicted observation calls for revising the model set. `unresolved` lists pairs requiring different actions whose predictions overlap under every probe. The proposed plan separates all other conflicting pairs. Where multiple actions survive, seek a new probe.

**Cost model.** Probe costs are positive and additive. Outcomes are sets of possibilities, with no prior probabilities or cross-probe correlations. For remaining models S, let S(p,y) retain those allowing outcome y of probe p. Stop at zero cost when no separable action disagreement remains. Otherwise compute

    V(S) = min over useful p of [cost(p) + max over possible y of V(S(p,y))].

A useful probe makes S strictly smaller whatever the observation. For example, three models may allow outcomes AB, BC and AC respectively. Each pair overlaps, yet any observation rules out one model. Such a probe can be a good first move even though it cannot settle any pair on its own.

The fixed panel solves minimum-cost coverage of the separable pairs. `saved` is its cost minus the adaptive worst cost. Wall time can favor the fixed panel. These are exact finite searches for at most 12 models and 16 probes. Use one decision and distinct mechanisms per call. When probabilities or information carried across probes matter, model that dependence explicitly.

## schedule · What can run together?

```json
{
  "capacity": {"cpu": 4, "instrument": 1},
  "jobs": [
    {"name": "align", "duration": 2, "needs": {"instrument": 1}},
    {"name": "derive", "duration": 4, "needs": {"cpu": 3}},
    {"name": "read", "duration": 3, "needs": {"instrument": 1, "cpu": 1}, "after": ["align"]}
  ]
}
```

Use positive integer durations in one unit. Give each resource a simultaneous capacity. Include an exclusive writer or measurement channel as a resource of capacity one. `after` means the job requires all named predecessors. Include only the branches you intend to run.

The scheduler fills available slots in descending order of longest remaining dependent path. Jobs run without interruption. `timeline` is a feasible proposal. `criticalPath` ignores capacity. For each resource, `bounds` adds the earliest possible first use, total demand divided by capacity, and the shortest dependent tail after its last use. The maximum of the path and resource bounds gives `lowerBound`. Equality with `duration` establishes optimality for the supplied model. A gap leaves room for a better schedule or a tighter bound. Execution belongs to your own runner.

## compare · What improved, where and at what cost?

```json
{
  "metrics": {"ms": {"goal": "min", "tolerance": 0.25}},
  "pairs": [
    {"family": "stream", "item": "short", "metric": "ms", "incumbent": 10, "candidate": 8, "reference": 12},
    {"family": "burst", "item": "cold", "metric": "ms", "incumbent": [10,11,10], "candidate": [9,12,9]}
  ]
}
```

Use one row per family, item and metric. For repeated observations, pair arrays in the same order. Set `goal` to `min` or `max`. Tolerance is absolute, in the metric's units, and defaults to zero. Use a common budget or include cost as a separate metric.

Positive gains favor the candidate. `equivalent` means every observed difference is inside tolerance. `mixed` flags differences beyond tolerance in both directions. Otherwise the sign outside tolerance gives `better` or `worse`. `groups` counts cases, with external counts restricted to rows providing a reference. `changes` gives paired median gain, range and repeat count. `tradeoffs` identifies cases with opposite changes across metrics. Use the original pairs to estimate uncertainty for your sampling design.
