---
title: "Interpreting experimental results"
description: "Make defensible ship, iterate, or stop decisions under statistical uncertainty."
sidebar:
  order: 17
---

## What it is

An experiment estimates an effect with uncertainty rather than proving a feature is universally better. Compare absolute and relative lifts, confidence intervals, practical importance, and guardrails. Check assignment and missingness before interpretation; an inconclusive result is not proof of equivalence. Avoid selective reporting, unplanned repeated looks, and treating exploratory subgroups as confirmed findings.

## Why it matters

Make defensible ship, iterate, or stop decisions under statistical uncertainty.

## What to know

- [ ] Absolute versus relative effect; uncertainty, confidence intervals, and p-values
- [ ] Practical significance, minimum detectable effect, power, and inconclusive results
- [ ] Sample ratio mismatch, missingness, interference, novelty, and time effects
- [ ] Multiplicity and optional stopping; planned versus exploratory segments
- [ ] Decision with guardrails, limitations, reproducibility, and follow-up

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Controlled product experiments; basic probability.

## Learn

Start with the highlighted pick, then choose resources for specific gaps.
- **Start with this · Guide:** [Microsoft Research: Post-experiment stage](https://www.microsoft.com/en-us/research/articles/patterns-of-trustworthy-experimentation-post-experiment-stage/) — Review conclusions and decision patterns.
- **Read:** [Microsoft Research: During-experiment stage](https://www.microsoft.com/en-us/research/articles/patterns-of-trustworthy-experimentation-during-experiment-stage/) — Inspect validity before interpreting effects.
- **Read:** [Amplitude: Confidence intervals](https://www.amplitude.com/explore/experiment/confidence-intervals) — Interpret interval width and uncertain estimates.
- **Read:** [Evan Miller: Sample size calculator](https://www.evanmiller.org/ab-testing/sample-size.html) — Connect inconclusive results to detectable effect.
- **Read:** [Microsoft Research: Sample ratio mismatch](https://www.microsoft.com/en-us/research/publication/diagnosing-sample-ratio-mismatch-in-online-controlled-experiments-a-taxonomy-and-rules-of-thumb-for-practitioners/) — Check allocation integrity.
- **Read:** [Evan Miller: How not to run an A/B test](https://www.evanmiller.org/how-not-to-run-an-ab-test.html) — Understand why unplanned repeated looks can inflate false positives.
- **Read:** [Atlassian: Goals, signals, measures](https://www.atlassian.com/team-playbook/plays/goals-signals-measures) — Tie decisions back to intended outcomes.
- **YouTube video:** [Ron Kohavi: Lessons from Online Controlled Experiments](https://www.youtube.com/watch?v=qtboCGd_hTA) — Focus on randomization, surprising results, and common pitfalls.
- **YouTube video:** [StatQuest: p-values](https://www.youtube.com/watch?v=02zO75hHpZQ) — Review the meaning and limitations of a p-value.

## Practice

- Interpret a lift of 1 percentage point with an interval from −0.5 to 2.5 points.
- Reject a seemingly positive result when assignment integrity fails.
- Write an experiment decision note where conversion rises but refunds increase.

## Readiness check

Explain the result and its uncertainty to a product partner, distinguish no evidence from evidence of no meaningful effect, and recommend a next action.

## Related topics

- [A/B testing and controlled product experiments](/designing-and-operating-systems/software-testing-and-quality-engineering/controlled-product-experiments/)
- [Measuring impact](/technical-leadership/technical-strategy-and-influence/measuring-impact/)
- [Evidence and metrics](/technical-leadership/project-deep-dives-and-articulation/evidence-and-metrics/)

[Back to Software testing and quality engineering](/designing-and-operating-systems/software-testing-and-quality-engineering/)
