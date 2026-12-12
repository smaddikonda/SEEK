---
title: Topic format and priorities
description: The consistent template every topic page follows.
sidebar:
  order: 1
---

The book is organized into tracks, and each track is a set of topics. A topic is one concept a software engineer runs into while building and running software, such as idempotency, error handling, or interview formats. Every topic page, in every track, has the same sections in the same order, so you always know where to find the definition, the learning links, and the practice.

This page explains that structure and the labels used on those pages. Read it once, then use it as a reference when you meet a term like "Implement" or "Role-dependent" on a topic page. For a real example, open [Error handling](/technical-foundations/programming-language-fluency/error-handling/).

How a topic page is meant to be used:

1. Read the **Definition** and **Why it matters** to learn what the concept is and when it matters.
2. Use **What to know** as a checklist to find your gaps.
3. Follow the links under **Learn** to study the concept in depth. The resource catalog records the format, length, and prerequisites for each link.
4. Work through **Practice**, then try the **Readiness check** to confirm you can apply the concept, not only recognize it.
5. Use **Related topics** to continue to connected concepts.

**Depth** and **Priority** tell you how far to take a topic and how important it is for your path. They are defined below.

## Template

> **Topic: Idempotency**
>
> - **Definition:** A broad explanation, at most 500 words. Other sections are outside this limit.
> - **Why it matters:** The engineering problems and decisions where it becomes relevant.
> - **What to know:** A precise checklist of concepts.
> - **Depth:** Explain, apply, implement, or defend.
> - **Priority:** Core, role-dependent, or advanced.
> - **Learn:** One primary resource and up to two complementary resources.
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

## Resource rules

- Prefer original papers, official documentation, and strong educational material.
- Offer a free route wherever possible; label paid resources, prerequisites, format, and length.
- Say briefly what each resource is good for.
- Separate vendor-neutral concepts from vendor-specific implementations.
- One primary link plus at most two complementary; no stacks of interchangeable links.
- Record the last-reviewed date. Attribute sources and write original summaries.
- Keep one [resource catalog](/start-here/resource-catalog/) and reference it from topics.

## Resource details badges

Use a clickable **Resource details** badge beside each learning resource to link to its catalog entry. Keep format, prerequisites, and suggested reading time in the catalog instead of repeating a sentence beside every link. Give the badge an accessible label identifying the resource.

## Further reading exception

The Further reading section is a reading list rather than a topic guide. Each entry contains only a linked title, author or organization, and publication year, grouped by subject. Do not add definitions, interpretation, practice, readiness checks, or resource-details badges to these entries.
