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
3. Follow the links under **Learn** to study the concept in depth. Each link explains its format and useful scope inline or through a Resource details badge.
4. Work through **Practice**, then try the **Readiness check** to confirm you can apply the concept, not only recognize it.
5. Use **Related topics** to continue to connected concepts.

**Depth** and **Priority** tell you how far to take a topic and how important it is for your path. They are defined below.

## Template

> **Topic: Idempotency**
>
> - **Definition:** A broad explanation of the concept.
> - **Why it matters:** The engineering problems and decisions where it becomes relevant.
> - **What to know:** A precise checklist of concepts.
> - **Depth:** Explain, apply, implement, or defend.
> - **Priority:** Core, role-dependent, or advanced.
> - **Learn:** At least eight focused resources across formats, with an accessible starting point and two to three useful videos where available.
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

- Lead with clear explanations, worked examples, and focused tutorials from original authors, educators, universities, or official project sources. Keep papers, RFCs, and specifications as optional depth references.
- Offer a free route wherever possible; label paid resources, prerequisites, format, and length.
- Say briefly what each resource is good for.
- Separate vendor-neutral concepts from vendor-specific implementations.
- Provide at least eight distinct direct resources per implemented topic, including two to three relevant videos where available and a mix of articles, tutorials, selected documentation, and open book chapters. Each must cover a specific checklist item or add a distinct teaching approach; avoid padding with broad homepages, search results, or repeated URLs.
- Link to the useful section or chapter of a long resource and state the reading scope. Put whole books and broad courses on track overviews, with author, purpose, and cost/access notes.
- Record the last-reviewed date. Attribute sources and write original summaries.
- Preserve the [resource catalog](/start-here/resource-catalog/) for existing detailed entries. New additions may carry format and scope inline. Verify destinations and titles; distinguish a blocked check from a confirmed broken link.

## Resource details badges

Keep existing clickable **Resource details** badges linked to their catalog entries, with an accessible label identifying the resource. New resources can instead state format and suggested scope inline. Use editorial estimates for reading time, and do not present unverified video durations as measured facts.

## Further reading exception

The Further reading section is a reading list rather than a topic guide. Each entry contains only a linked title, author or organization, and publication year, grouped by subject. Do not add definitions, interpretation, practice, readiness checks, or resource-details badges to these entries.

