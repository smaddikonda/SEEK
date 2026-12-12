---
title: "Quality attributes"
description: "A field guide to Quality attributes."
sidebar:
  order: 2
---

## Definition

Quality attributes describe how well a system behaves under particular conditions: performance, availability, modifiability, security, usability, and others. A useful attribute is a scenario with a stimulus, environment, affected part, response, and measurable response target.

Attributes interact. Additional isolation can increase cost; synchronous coordination can improve a consistency guarantee while increasing latency or dependency sensitivity. A list of adjectives such as scalable and resilient is not a testable specification. Prioritized scenarios make tradeoffs reviewable and prevent teams from optimizing one component while missing the end-to-end user outcome.

## Why it matters

Measurable quality scenarios connect architecture choices to evidence and competing product priorities.

## What to know

- [ ] Quality-attribute scenarios and measurable responses
- [ ] Latency percentiles, throughput, availability, correctness, and recoverability
- [ ] Security, privacy, accessibility, operability, and changeability
- [ ] Tradeoffs, constraints, dependencies, and user impact
- [ ] Architectural tactics, acceptance evidence, and revisiting priorities

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Requirements clarification.

## Learn


Choose resources for your checklist gaps; completing every item is optional. Start with a visual explanation, then use the focused guides and examples. For longer talks or chapters, follow the suggested scope.

- **Video:** [Gregor Hohpe: Thinking Like an Architect](https://www.youtube.com/watch?v=xtxfrxf0mfE) — Start with models, options, and explaining decisions; use the chapters relevant to your gap.
- **Video:** [Gil Tene: How NOT to Measure Latency](https://www.youtube.com/watch?v=lJ8ydIuPFeU) — Use the measurement and coordinated-omission examples; a conference talk rather than a short primer.

- **Guide with examples:** [arc42: Quality Requirements](https://docs.arc42.org/section-10/) — Write concrete quality scenarios rather than adjectives.
- **Open book chapter:** [Google SRE Workbook: Implementing SLOs](https://sre.google/workbook/implementing-slos/) — Read the user-journey and SLI specification examples first.
- **Short guide:** [arc42: Introduction and Goals](https://docs.arc42.org/section-1/) — Capture stakeholders, requirements, and the few quality goals that drive decisions.
- **Short article:** [Michael Nygard: Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) — Use context, decision, status, and consequences to record a tradeoff.

- **Optional deeper reference:** [SEI: Reasoning About Software Quality Attributes](https://www.sei.cmu.edu/library/reasoning-about-software-quality-attributes/) — Study scenario-based quality requirements and architectural reasoning through the freely available report; detailed tactics are optional. <a class="resource-details" href="/start-here/resource-catalog/#hro-quality" aria-label="Resource details for SEI: Reasoning About Software Quality Attributes">Resource details</a>
- **Complementary:** [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html) — Use the pillars as a review framework; AWS product choices and implementation examples are not universal architecture requirements. <a class="resource-details" href="/start-here/resource-catalog/#hro-well-architected" aria-label="Resource details for AWS Well-Architected Framework">Resource details</a>

## Practice

- Turn highly available, fast, and easy to change into three measurable scenarios for a checkout service.
- Compare a shared database and isolated tenant databases against privacy, cost, and operability scenarios.
- Choose which quality target may degrade during a regional outage and document the permitted user-visible behavior.

## Readiness check

Rank quality scenarios and explain which architectural choice satisfies each one and what it costs elsewhere.

## Related topics

[Requirements clarification](/designing-and-operating-systems/high-level-system-design/requirements-clarification/) · [Failure analysis](/designing-and-operating-systems/high-level-system-design/failure-analysis/) · [Cost analysis](/designing-and-operating-systems/high-level-system-design/cost-analysis/)

[Back to High-level system design](/designing-and-operating-systems/high-level-system-design/)

_Resources reviewed: December 12, 2026._

