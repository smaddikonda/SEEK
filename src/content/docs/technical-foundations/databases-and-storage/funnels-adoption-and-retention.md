---
title: "Conversion funnels, adoption, engagement, and retention"
description: "Explain where customers find value, encounter friction, or stop returning."
sidebar:
  order: 47
---

## What it is

A funnel measures progression through defined events within a time window; a cohort groups eligible users by a shared start or behavior. Adoption measures first or sustained use of a capability, engagement reflects meaningful ongoing use, and retention measures return to value over a defined interval. Define the denominator and grain before interpreting any change.

## Why it matters

Explain where customers find value, encounter friction, or stop returning.

## What to know

- [ ] Ordered versus unordered funnels, conversion window, eligibility, repeated attempts
- [ ] Activation and adoption versus exposure; meaningful engagement rather than raw activity
- [ ] Cohort retention, churn, return event, interval, and censoring
- [ ] Segment by relevant context; selection bias, seasonality, Simpson’s paradox
- [ ] Missing events, identity changes, attribution limits, and qualitative follow-up

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Product analytics and event instrumentation; basic SQL.

## Learn

Start with the highlighted pick, then choose resources for specific gaps.
- **Start with this · Guide:** [Mixpanel: Funnels](https://docs.mixpanel.com/docs/reports/funnels) — Compare ordering and conversion windows.
- **Read:** [Amplitude: Interpret funnel analysis](https://www.amplitude.com/docs/analytics/charts/funnel-analysis/funnel-analysis-interpret) — Read drop-offs and segmentation.
- **Read:** [Amplitude: Behavioral cohorting](https://amplitude.com/blog/guide-to-behavioral-cohorting) — Define cohorts by meaningful behavior.
- **Read:** [Amplitude: Cohort retention analysis](https://www.amplitude.com/blog/cohorts-to-improve-your-retention) — Connect retention to customer segments.
- **Read:** [Mixpanel: Retention query](https://docs.mixpanel.com/reference/retention-query) — Inspect return event and interval parameters.
- **Read:** [GOV.UK: Measuring success](https://www.gov.uk/service-manual/measuring-success/measuring-the-success-of-your-service) — Connect measures to service decisions.
- **YouTube video:** [Mixpanel: Reports for Product Usage Analytics](https://www.youtube.com/watch?v=1BECEXF57XU) — Compare event counts, funnels, and retention.
- **YouTube video:** [Mixpanel: Retention Report Tutorial](https://www.youtube.com/watch?v=3ucW4aJk0h4) — Focus on cohort definitions and return behavior.

## Practice

- Calculate funnel conversion from a small event table using distinct eligible users.
- Build a weekly retention table and exclude cohorts too new to observe.
- Explain a drop-off using instrumentation checks and three research questions.

## Readiness check

Define and compute a funnel and retention cohort, explain their denominators, and avoid claiming causation from observational analytics.

## Related topics

- [Product analytics and event instrumentation](/technical-foundations/databases-and-storage/product-analytics-instrumentation/)
- [Semantic layers and consistent metrics](/technical-foundations/databases-and-storage/semantic-layers-and-metrics/)
- [Product success metrics and guardrails](/technical-leadership/technical-strategy-and-influence/product-success-metrics/)
- [A/B testing and controlled product experiments](/designing-and-operating-systems/software-testing-and-quality-engineering/controlled-product-experiments/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)
