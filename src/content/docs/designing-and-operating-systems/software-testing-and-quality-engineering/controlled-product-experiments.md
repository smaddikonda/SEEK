---
title: "A/B testing and controlled product experiments"
description: "Design trustworthy experiments that estimate the effect of a product change."
sidebar:
  order: 16
---

## What it is

A randomized controlled experiment assigns eligible units to variants and compares predefined outcomes. Randomization supports causal inference under appropriate assumptions. Choose the unit (user, account, or cluster), preserve assignment, define exposure, and plan sample size and duration before launch. A safe rollout limits risk but is not automatically a randomized experiment.

## Why it matters

Design trustworthy experiments that estimate the effect of a product change.

## What to know

- [ ] Control and treatment, random assignment unit, eligibility, stable allocation
- [ ] Hypothesis, primary outcome, guardrails, minimum detectable effect and power
- [ ] Exposure logging, interference, novelty, and sample ratio mismatch
- [ ] Predefined duration, stopping rule, multiple comparisons, and instrumentation checks
- [ ] Ethical eligibility, consent where appropriate, rollback, and alternatives for low traffic

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Hypothesis-driven development; product success metrics.

## Learn

Start with the highlighted pick, then choose resources for specific gaps.
- **Start with this · Guide:** [Microsoft Research: Pre-experiment stage](https://www.microsoft.com/en-us/research/articles/patterns-of-trustworthy-experimentation-pre-experiment-stage/) — Plan design and check prerequisites.
- **Read:** [Microsoft Research: During-experiment stage](https://www.microsoft.com/en-us/research/articles/patterns-of-trustworthy-experimentation-during-experiment-stage/) — Monitor guardrails and data quality.
- **Read:** [Microsoft Research: Sample ratio mismatch](https://www.microsoft.com/en-us/research/publication/diagnosing-sample-ratio-mismatch-in-online-controlled-experiments-a-taxonomy-and-rules-of-thumb-for-practitioners/) — Diagnose broken assignment and logging.
- **Read:** [Evan Miller: Sample size calculator](https://www.evanmiller.org/ab-testing/sample-size.html) — Vary baseline, detectable effect and statistical power.
- **Read:** [GOV.UK: Measuring success](https://www.gov.uk/service-manual/measuring-success/measuring-the-success-of-your-service) — Choose outcomes and service evidence.
- **Read:** [Product Talk: Assumption testing](https://www.producttalk.org/glossary-discovery-assumption-testing/) — Choose an experiment only when it fits the question.
- **YouTube video:** [Ron Kohavi: Lessons from Online Controlled Experiments](https://www.youtube.com/watch?v=qtboCGd_hTA) — Focus on randomization, surprising results, and common pitfalls.
- **YouTube video:** [Online Controlled Experiments](https://www.youtube.com/watch?v=ZfhQ-fIg4EU) — Review the experiment design and evaluation examples.

## Practice

- Design a test for changing a checkout step with stable account assignment.
- Identify interference in a shared workspace experiment and choose a suitable unit.
- Write pre-launch success, harm, integrity, and stopping conditions.

## Readiness check

Defend an experiment plan including sample assumptions, assignment, metric definitions, ethical limits, and conditions that invalidate results.

## Related topics

- [Assumption testing and hypothesis-driven development](/technical-foundations/software-construction-and-lld/hypothesis-driven-development/)
- [Product success metrics and guardrails](/technical-leadership/technical-strategy-and-influence/product-success-metrics/)
- [Feature flags, deployment strategies, and compatibility](/designing-and-operating-systems/delivery-testing-and-platform/feature-flags-and-deployments/)
- [Interpreting experimental results](/designing-and-operating-systems/software-testing-and-quality-engineering/interpreting-experimental-results/)

[Back to Software testing and quality engineering](/designing-and-operating-systems/software-testing-and-quality-engineering/)
