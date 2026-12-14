---
title: Topic format and priorities
description: The consistent template every topic page follows.
sidebar:
  order: 1
---

The book is organized into tracks, and each track is a set of topics. A topic is one concept a software engineer runs into while building and running software, such as idempotency, error handling, or interview formats. Every topic page, in every track, has the same sections in the same order, so you always know where to find the definition, the learning links, and the practice.

This page explains that structure and the labels used on those pages. Read it once, then use it as a reference when you meet a term like "Implement" or "Role-dependent" on a topic page. For a real example, open [Error handling](/technical-foundations/programming-language-fluency/error-handling/).

How a topic page is meant to be used:

1. Read **What it is** and **Why it matters** to learn what the concept is and when it matters.
2. Use **What to know** as a checklist to find your gaps. Tick items as you cover them; your progress is saved in this browser only.
3. Open the highlighted **Start with this** resource under **Learn**, then use the others to close specific gaps. Each link states its format and the part to use. See [how resources are chosen and checked](/start-here/curation/).
4. Work through **Practice**, then try the **Readiness check** to confirm you can apply the concept, not only recognize it.
5. Use **Related topics** to continue to connected concepts.

**Depth** and **Priority** tell you how far to take a topic and how important it is for your path. They are defined below.

## Template

> **Topic: Idempotency**
>
> - **What it is:** A broad explanation of the concept.
> - **Why it matters:** The engineering problems and decisions where it becomes relevant.
> - **What to know:** A precise checklist of concepts.
> - **Depth:** Explain, apply, implement, or defend.
> - **Priority:** Core, role-dependent, or advanced.
> - **Learn:** Several focused resources across formats. One is highlighted as **Start with this**, the best first read for someone new to the topic.
> - **Practice:** Two to four bullet points with concrete problems or scenarios.
>   - In Coding and problem solving, and the SQL and Joins and window functions topics, Practice lists relevant LeetCode problems grouped by difficulty (Easy, Medium, Hard) after the exercises.
> - **Readiness check:** An observable demonstration of understanding.
> - **Related topics:** Retries, deduplication, delivery semantics, reconciliation.

## Depth levels

| Level | Meaning |
|---|---|
| Explain | Describe the concept and why it exists |
| Apply | Choose and use it correctly in a design or problem |
| Implement | Write working code for it |
| Defend | Justify the choice against alternatives and changing constraints |

## Priority levels

| Level | Meaning |
|---|---|
| Core | A foundation for the selected learning path |
| Role-dependent | Matters for specific paths or role types |
| Advanced | Deeper or specialist study when relevant to your work |

## Example readiness check

Design an idempotent payment request API. Explain concurrent retries, key expiration, and what happens if the payment succeeds but saving the response fails.

## Three dimensions of understanding

- **Conceptual understanding:** you can explain the idea, its purpose, and its tradeoffs.
- **Hands-on ability:** you can apply it to build, test, debug, and improve software. Timed exercises are useful when preparing for interviews.
- **Experience evidence:** you can show you did it. Studying consensus is possible; demonstrating organizational influence requires real examples.

Reading supports conceptual understanding. Practice and real projects help you develop ability and gather experience evidence. Assess all three separately.
