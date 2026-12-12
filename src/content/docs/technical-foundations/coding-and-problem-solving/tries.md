---
title: "Tries"
description: "Concepts, resources, and practice for tries."
sidebar:
  order: 25
---

## Definition

A trie, or prefix tree, stores strings as paths from a root. Each node represents a prefix, each edge adds one character, and a flag on a node marks the end of a stored word. Inserting, searching, and checking a prefix each take time proportional to the length of the word, regardless of how many words are stored.

Children can be stored in an array indexed by the alphabet, which is fast but uses more memory, or in a hash map, which is flexible for large alphabets. A trie can also store counts or values at nodes, which supports questions such as how many words share a prefix.

Use a trie when queries are about prefixes: autocomplete, spell-check suggestions, dictionary lookup of many words at once, longest common prefix, and word search on a board, where a trie prunes paths that match no word. Wildcard search can recurse through the children at a wildcard position. Binary tries, with one bit per level, answer maximum-XOR questions.

A hash set answers “is this whole word present” just as quickly, so choose a trie only when prefixes matter. The costs are memory and pointer overhead; compressed variants such as radix trees reduce them.

## Why it matters

Prefix and dictionary problems are common, and a trie can prune a search that would otherwise explore every word.

## What to know

- [ ] Trie nodes, children, and end-of-word flags
- [ ] Insert, search, and prefix operations and their costs
- [ ] Array versus map children
- [ ] Storing counts and values at nodes
- [ ] Wildcard search through recursion
- [ ] Tries for board word search
- [ ] Binary tries for XOR queries
- [ ] When a hash set is enough

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent for this track. **Prerequisites:** Trees and BSTs.

## Learn

- **Primary:** [Algorithms, 4th ed. (Sedgewick and Wayne) — 5.2 Tries](https://algs4.cs.princeton.edu/52trie/) — Study tries and string symbol tables, including prefix operations. <a class="resource-details" href="/start-here/resource-catalog/#algs4-tries" aria-label="Resource details for Algorithms, 4th ed. (Sedgewick and Wayne) — 5.2 Tries">Resource details</a>
- **Complementary:** [Data Structure Visualizations (David Galles, USFCA)](https://www.cs.usfca.edu/~galles/visualization/Algorithms.html) — Watch trie insertion and search step by step. <a class="resource-details" href="/start-here/resource-catalog/#usfca-visualizations" aria-label="Resource details for Data Structure Visualizations (David Galles, USFCA)">Resource details</a>

## Practice

- Implement a trie with insert, search, and starts-with, and store a count at each node.
- Explain how a trie prunes the search in word search on a board.

**17 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (1)**

- <a href="https://leetcode.com/problems/longest-common-prefix/" target="_blank" rel="noopener noreferrer">14. Longest Common Prefix</a>

**Medium (11)**

- <a href="https://leetcode.com/problems/implement-trie-prefix-tree/" target="_blank" rel="noopener noreferrer">208. Implement Trie (Prefix Tree)</a>
- <a href="https://leetcode.com/problems/longest-word-in-dictionary/" target="_blank" rel="noopener noreferrer">720. Longest Word in Dictionary</a>
- <a href="https://leetcode.com/problems/replace-words/" target="_blank" rel="noopener noreferrer">648. Replace Words</a>
- <a href="https://leetcode.com/problems/map-sum-pairs/" target="_blank" rel="noopener noreferrer">677. Map Sum Pairs</a>
- <a href="https://leetcode.com/problems/implement-magic-dictionary/" target="_blank" rel="noopener noreferrer">676. Implement Magic Dictionary</a>
- <a href="https://leetcode.com/problems/design-add-and-search-words-data-structure/" target="_blank" rel="noopener noreferrer">211. Design Add and Search Words Data Structure</a>
- <a href="https://leetcode.com/problems/top-k-frequent-words/" target="_blank" rel="noopener noreferrer">692. Top K Frequent Words</a>
- <a href="https://leetcode.com/problems/search-suggestions-system/" target="_blank" rel="noopener noreferrer">1268. Search Suggestions System</a>
- <a href="https://leetcode.com/problems/short-encoding-of-words/" target="_blank" rel="noopener noreferrer">820. Short Encoding of Words</a>
- <a href="https://leetcode.com/problems/lexicographical-numbers/" target="_blank" rel="noopener noreferrer">386. Lexicographical Numbers</a>
- <a href="https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/" target="_blank" rel="noopener noreferrer">421. Maximum XOR of Two Numbers in an Array</a>

**Hard (5)**

- <a href="https://leetcode.com/problems/word-search-ii/" target="_blank" rel="noopener noreferrer">212. Word Search II</a>
- <a href="https://leetcode.com/problems/stream-of-characters/" target="_blank" rel="noopener noreferrer">1032. Stream of Characters</a>
- <a href="https://leetcode.com/problems/prefix-and-suffix-search/" target="_blank" rel="noopener noreferrer">745. Prefix and Suffix Search</a>
- <a href="https://leetcode.com/problems/palindrome-pairs/" target="_blank" rel="noopener noreferrer">336. Palindrome Pairs</a>
- <a href="https://leetcode.com/problems/concatenated-words/" target="_blank" rel="noopener noreferrer">472. Concatenated Words</a>

## Readiness check

Implement a trie from scratch, explain the memory trade-off, and decide between a trie and a hash set for a given query pattern.

## Related topics

[Hashing](/technical-foundations/coding-and-problem-solving/hashing/) · [Backtracking](/technical-foundations/coding-and-problem-solving/backtracking/) · [Bit manipulation](/technical-foundations/coding-and-problem-solving/bit-manipulation/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._
