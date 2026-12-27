---
title: "Requirements clarification"
description: "A technically coherent architecture can still solve the wrong problem if its success criteria remain implicit."
sidebar:
  order: 1
---

## What it is

Requirements clarification turns an open-ended problem into an explicit agreement about users, outcomes, constraints, and scope. Functional requirements describe behavior; nonfunctional requirements describe qualities and operating limits. The most important questions identify which decisions would change if the answer were different.

Assumptions are acceptable when named and tested. Traffic estimates, retention, consistency, privacy, geography, and recovery needs should connect to concrete user journeys. A design also needs exclusions and an evolution horizon. Clarification continues as evidence appears rather than ending after an opening checklist.

## Why it matters

A technically coherent architecture can still solve the wrong problem if its success criteria remain implicit.

## What to know

- [ ] Actors, critical journeys, functional scope, exclusions, and success measures
- [ ] Quality goals: latency, availability, correctness, security, and recovery
- [ ] Traffic shape, data size, retention, geography, and growth assumptions
- [ ] Hard constraints versus preferences; existing systems and team capacity
- [ ] Prioritized questions, explicit assumptions, acceptance scenarios, and uncertainty

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Basic application architecture.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Short guide:** [arc42: Introduction and Goals](https://docs.arc42.org/section-1/) — Capture stakeholders, requirements, and the few quality goals that drive decisions.
- **Video:** [Gregor Hohpe: Thinking Like an Architect](https://www.youtube.com/watch?v=xtxfrxf0mfE) — Start with models, options, and explaining decisions; use the chapters relevant to your gap.
- **Video:** [ByteByteGo: APIs Explained in 6 Minutes](https://www.youtube.com/watch?v=hltLrjabkiY) — Review operations, callers, and API interaction styles.

- **Short guide:** [arc42: Architecture Constraints](https://docs.arc42.org/section-2/) — Distinguish externally imposed constraints from design choices.
- **Guide with examples:** [arc42: Quality Requirements](https://docs.arc42.org/section-10/) — Write concrete quality scenarios rather than adjectives.
- **Open book chapter:** [Google SRE Workbook: Implementing SLOs](https://sre.google/workbook/implementing-slos/) — Read the user-journey and SLI specification examples first.

- **Resource:** [Google SRE Workbook: Non-Abstract Large System Design](https://sre.google/workbook/non-abstract-design/) — Use quantitative design, concrete requirements, and failure-domain reasoning; adapt the worked example rather than memorizing it. <a class="resource-details" href="/start-here/resource-catalog/#hro-nalsd" aria-label="Resource details for Google SRE Workbook: Non-Abstract Large System Design">Resource details</a>
- **Complementary:** [SEI: Reasoning About Software Quality Attributes](https://www.sei.cmu.edu/library/reasoning-about-software-quality-attributes/) — Study scenario-based quality requirements and architectural reasoning through the freely available report; detailed tactics are optional. <a class="resource-details" href="/start-here/resource-catalog/#hro-quality" aria-label="Resource details for SEI: Reasoning About Software Quality Attributes">Resource details</a>

## Practice

- Clarify a notification service for marketing messages versus security alerts. Identify answers that change delivery and retention choices.
- Write measurable requirements for file sharing, including who may access a link, how long it lasts, and deletion behavior.
- Given conflicting requests for low cost, immediate global updates, and regional isolation, identify the priority decision the stakeholders must make.

## Readiness check

Produce a scoped problem statement with measurable outcomes, assumptions, exclusions, and the decisions each requirement drives.

## Related topics

- [Problem framing and Jobs to Be Done](/technical-leadership/leadership-and-behavioral/problem-framing-and-jobs-to-be-done/)
- [Requirements decomposition](/technical-foundations/software-construction-and-lld/requirements-decomposition/)
- [Product success metrics and guardrails](/technical-leadership/technical-strategy-and-influence/product-success-metrics/)
- [Quality attributes](/designing-and-operating-systems/high-level-system-design/quality-attributes/)
- [Capacity estimation](/designing-and-operating-systems/high-level-system-design/capacity-estimation/)
- [Tradeoff communication](/designing-and-operating-systems/high-level-system-design/tradeoff-communication/)

[Back to High-level system design](/designing-and-operating-systems/high-level-system-design/)
