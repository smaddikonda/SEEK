---
title: "Product analytics and event instrumentation"
description: "Capture trustworthy, privacy-conscious evidence of customer behavior."
sidebar:
  order: 46
---

## What it is

Product analytics records meaningful domain events such as completed purchases or successful searches, not every click. A tracking plan defines event semantics, source, identifiers, timestamps, properties, versions, and ownership. Distinguish an attempted action from a confirmed result. Client events can be lost or duplicated; server events can confirm durable outcomes but lack some interaction context.

## Why it matters

Capture trustworthy, privacy-conscious evidence of customer behavior.

## What to know

- [ ] Tracking plan aligned with a question; event names, grain, and schema evolution
- [ ] Client versus server source, entity and session identity, timestamp, deduplication
- [ ] Retries, offline delivery, late arrivals, bots, and telemetry loss
- [ ] Consent and purpose limitation, minimize sensitive properties, deletion and retention
- [ ] Contract tests, reconciliation, completeness, and dashboards that surface data quality

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Data contracts; requirements decomposition.

## Learn

Start with the highlighted pick, then choose resources for specific gaps.
- **Start with this · Guide:** [Mixpanel: Do I need a tracking plan?](https://mixpanel.com/blog/do-i-need-a-tracking-plan-product-data/) — Connect governance to reporting.
- **Read:** [Mixpanel: From metrics to events](https://mixpanel.com/blog/build-event-tracking-scheme-business-metrics/) — Design events from questions.
- **Read:** [Mixpanel: Insights](https://docs.mixpanel.com/docs/reports/insights) — See how event properties support breakdowns.
- **Read:** [GOV.UK: Measuring success](https://www.gov.uk/service-manual/measuring-success/measuring-the-success-of-your-service) — Identify what evidence is necessary.
- **Read:** [Google Research: HEART framework](https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/) — Translate goals into signals.
- **Read:** [W3C: Privacy principles](https://www.w3.org/TR/privacy-principles/) — Focus on minimization and purpose.
- **YouTube video:** [Amplitude: Fix Your Event Taxonomy Before It Breaks](https://www.youtube.com/watch?v=7mUwkdPbNSE) — Examine consistent event naming and taxonomy.
- **YouTube video:** [Mixpanel: Reports for Product Usage Analytics](https://www.youtube.com/watch?v=1BECEXF57XU) — Compare event counts, funnels, and retention.

## Practice

- Design a tracking plan for starting, completing, and abandoning a checkout.
- Add event deduplication and test retries, anonymous-to-known identity, and missing data.
- Remove a sensitive property and reconcile counts with authoritative records.

## Readiness check

Given a usage question, specify events and prove the resulting denominator and counts are meaningful, with privacy and quality controls.

## Related topics

- [Data contracts and producer-consumer ownership](/technical-foundations/databases-and-storage/data-contracts/)
- [Data quality, validation, and reconciliation](/technical-foundations/databases-and-storage/data-quality/)
- [Conversion funnels, adoption, engagement, and retention](/technical-foundations/databases-and-storage/funnels-adoption-and-retention/)
- [Privacy engineering and impact assessment](/designing-and-operating-systems/security-privacy-and-trust/privacy-engineering-and-assessment/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)
