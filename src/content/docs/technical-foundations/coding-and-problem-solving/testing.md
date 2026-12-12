---
title: "Testing"
description: "Concepts, resources, and practice for testing."
sidebar:
  order: 27
---

## Definition

Testing a solution means running it on inputs chosen to expose mistakes. In an interview or a contest you rarely have a test framework, so the skill is to select a small set of informative cases and trace them by hand or run them quickly.

Start with the examples in the problem and trace your code on them. Then list edge cases: empty input, a single element, all equal elements, already sorted and reverse-sorted data, duplicates, negative numbers, zero, the largest and smallest values the constraints allow, and cases at the boundary between two behaviors. For graphs, test a disconnected graph, a cycle, and a single node. For strings, test the empty string and one character.

Beyond fixed cases, compare against a trusted slow solution on many random small inputs. This brute-force comparison finds errors that hand-picked cases miss, and it is the standard way to debug a solution that fails on hidden tests. Property checks, such as “the output is sorted and is a permutation of the input”, work when you know the properties but not the exact answer.

When a test fails, reduce it to the smallest input that still fails, then use print statements or a debugger to find the first step where the state differs from what you expect. Fix the cause, and re-run all earlier cases.

## Why it matters

Verifying a solution, and finding your own bugs methodically, is part of what interviewers assess.

## What to know

- [ ] Tracing a solution by hand on examples
- [ ] Edge-case checklists for arrays, strings, trees, and graphs
- [ ] Boundary values and constraint limits
- [ ] Brute-force comparison with random inputs
- [ ] Property-based checks
- [ ] Reducing a failing case to a minimal one
- [ ] Debugging by locating the first wrong state
- [ ] Unit-test structure in your language

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Correctness and invariants.

## Learn

Use the short guides as a checklist, then apply them in one deliberate practice session. The mock interviews show concrete behavior; they do not establish a universal hiring rubric.

- **Video · MIT:** [Testing, Debugging, Exceptions, and Assertions](https://www.youtube.com/watch?v=9H6muyZjms0) — Choose the testing and debugging sections; compare partition-based tests with accidental examples.
- **Video · Greg Law:** [Give me 15 minutes & I’ll change your view of GDB](https://www.youtube.com/watch?v=PorfLSr3DDI) — Use stepping and state inspection to locate the first incorrect transition in a small C/C++ solution.
- **Read · university tutorial:** [MIT Missing Semester: Debugging and Profiling](https://missing.csail.mit.edu/2020/debugging-profiling/) — Read assertions and debugger use, then reduce a failing example before inspecting it.
- **Explore · official tutorial:** [Hypothesis: Quick start guide](https://hypothesis.readthedocs.io/en/latest/quickstart.html) — Generate inputs, specify a property, and observe how shrinking finds a smaller counterexample.
- **Explore · official tutorial:** [pytest: Parametrizing tests](https://docs.pytest.org/en/stable/how-to/parametrize.html) — Turn empty, singleton, duplicate, negative, and boundary cases into a compact repeatable table.
- **Read · guide:** [Stack Overflow: Minimal, Reproducible Example](https://stackoverflow.com/help/minimal-reproducible-example) — Reduce a failure while preserving its trigger; distinguish essential input from noise.
- **Read · competition tutorial:** [USACO Guide: Debugging](https://usaco.guide/general/debugging-cpp) — Read the small-input, assertion, and stress-testing advice; compare a fast algorithm against a brute-force oracle.
- **Further reading:** [Software Engineering at Google — Unit Testing (Chapter 12)](https://abseil.io/resources/swe-book/html/ch12.html) — Study what makes a unit test clear and useful in a large codebase. <a class="resource-details" href="/start-here/resource-catalog/#abseil-unit-testing" aria-label="Resource details for Software Engineering at Google — Unit Testing (Chapter 12)">Resource details</a>

## Practice

- Write a brute-force solution and a random test generator for a problem you solved, and compare them on a thousand inputs.
- Build an edge-case checklist for each data structure in this track.

**15 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (4)**

- <a href="https://leetcode.com/problems/valid-parentheses/" target="_blank" rel="noopener noreferrer">20. Valid Parentheses</a>
- <a href="https://leetcode.com/problems/roman-to-integer/" target="_blank" rel="noopener noreferrer">13. Roman to Integer</a>
- <a href="https://leetcode.com/problems/add-binary/" target="_blank" rel="noopener noreferrer">67. Add Binary</a>
- <a href="https://leetcode.com/problems/plus-one/" target="_blank" rel="noopener noreferrer">66. Plus One</a>

**Medium (9)**

- <a href="https://leetcode.com/problems/string-to-integer-atoi/" target="_blank" rel="noopener noreferrer">8. String to Integer (atoi)</a>
- <a href="https://leetcode.com/problems/reverse-integer/" target="_blank" rel="noopener noreferrer">7. Reverse Integer</a>
- <a href="https://leetcode.com/problems/integer-to-roman/" target="_blank" rel="noopener noreferrer">12. Integer to Roman</a>
- <a href="https://leetcode.com/problems/spiral-matrix/" target="_blank" rel="noopener noreferrer">54. Spiral Matrix</a>
- <a href="https://leetcode.com/problems/merge-intervals/" target="_blank" rel="noopener noreferrer">56. Merge Intervals</a>
- <a href="https://leetcode.com/problems/search-in-rotated-sorted-array/" target="_blank" rel="noopener noreferrer">33. Search in Rotated Sorted Array</a>
- <a href="https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/" target="_blank" rel="noopener noreferrer">34. Find First and Last Position of Element in Sorted Array</a>
- <a href="https://leetcode.com/problems/divide-two-integers/" target="_blank" rel="noopener noreferrer">29. Divide Two Integers</a>
- <a href="https://leetcode.com/problems/insert-interval/" target="_blank" rel="noopener noreferrer">57. Insert Interval</a>

**Hard (2)**

- <a href="https://leetcode.com/problems/valid-number/" target="_blank" rel="noopener noreferrer">65. Valid Number</a>
- <a href="https://leetcode.com/problems/text-justification/" target="_blank" rel="noopener noreferrer">68. Text Justification</a>

## Readiness check

For a solution you wrote, list the edge cases, trace at least three by hand, and find a bug with a random comparison against a brute-force version.

## Related topics

[Correctness and invariants](/technical-foundations/coding-and-problem-solving/correctness-and-invariants/) · [Explaining solutions](/technical-foundations/coding-and-problem-solving/explaining-solutions/) · [Testing strategy](/technical-foundations/software-construction-and-lld/testing-strategy/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

