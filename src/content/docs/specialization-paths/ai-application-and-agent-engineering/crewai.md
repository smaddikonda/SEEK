---
title: "CrewAI"
description: "Role descriptions alone do not define reliable coordination or recovery."
sidebar:
  order: 38
---

## What it is

CrewAI organizes specialized agents and tasks into crews and uses Flows for explicit orchestration and state. Distinguish model-driven collaboration inside a crew from application-controlled transitions around it.

## Why it matters

Role descriptions alone do not define reliable coordination or recovery.

## What to know

- [ ] Agents, tasks, crews, processes, and expected outputs
- [ ] Flows, listeners, routing, and persisted state
- [ ] Delegation, tool scope, and context boundaries
- [ ] Testing, instrumentation, retries, and stopping policies

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Model fundamentals and API integration.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all. Some hosted exercises and optional services can incur charges.
- **Start with this · Worked guide:** [CrewAI: Quickstart](https://docs.crewai.com/en/quickstart) — Follow a Flow-first example with a contained crew.
- **Worked guide:** [CrewAI: Agents](https://docs.crewai.com/en/concepts/agents) — Select roles, tools, and execution settings.
- **Worked guide:** [CrewAI: Tasks](https://docs.crewai.com/en/concepts/tasks) — Read expected outputs, context, and task dependencies.
- **Worked guide:** [CrewAI: Crews](https://docs.crewai.com/en/concepts/crews) — Compare team configuration and process choices.
- **Worked guide:** [CrewAI: Flows](https://docs.crewai.com/en/concepts/flows) — Select listeners, routing, state, and persistence.
- **Worked guide:** [CrewAI: Testing](https://docs.crewai.com/en/concepts/testing) — Run repeatable crew tests and inspect scoring limits.
- **YouTube video:** [CrewAI: Sales pipeline Flow demo](https://www.youtube.com/watch?v=MTb5my6VOT8) — Select state, listeners, and flow routing.
- **YouTube video:** [CrewAI: Getting started](https://www.youtube.com/watch?v=-kSOTtYzgEw) — Follow the installation and agent/flow walkthrough.

## Practice

- Build a Flow containing a small research/review crew.
- Validate structured task outputs before the next transition.
- Interrupt a step and resume without repeating a committed write.

## Readiness check

Show a tested Flow/crew boundary with explicit state, validated outputs, bounded delegation, and recoverable failures.

## Related topics

- [Multi-agent coordination](/specialization-paths/ai-application-and-agent-engineering/multi-agent-coordination/)
- [Workflow orchestration](/specialization-paths/ai-application-and-agent-engineering/workflow-orchestration/)
- [Agent framework selection](/specialization-paths/ai-application-and-agent-engineering/framework-selection/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)
