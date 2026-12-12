---
title: "Trees and BSTs"
description: "Concepts, resources, and practice for trees and BSTs."
sidebar:
  order: 14
---

## Definition

A tree is a connected structure of nodes with no cycles, and a rooted tree gives each node a parent and children. A binary tree allows at most two children per node. A binary search tree (BST) keeps smaller values in the left subtree and larger values in the right, which makes search, insert, and delete take time proportional to the height. A balanced tree keeps the height logarithmic, and an unbalanced one can degrade to a list.

Traversals visit nodes in a defined order. Preorder visits a node before its children, inorder visits left, node, right (which yields sorted order in a BST), postorder visits children first, and level order uses a queue to go one level at a time. Most tree solutions are recursive and follow one template: handle the null case, solve the left and right subtrees, and combine the results with the current node. Many problems pass information downward, such as bounds or a running sum, or return information upward, such as height or a best path.

For BST problems, use the ordering property rather than treating the tree as a general one: validate with value bounds, find a successor, or use an inorder traversal. Be careful about duplicate values and about what a null child means in your tree definition.

For deep trees, recursion can overflow the stack, so know the iterative version with an explicit stack.

## Why it matters

Trees model hierarchies and sorted data, and tree recursion is a core interview skill.

## What to know

- [ ] Binary trees, BSTs, and balanced trees
- [ ] Preorder, inorder, postorder, and level-order traversal
- [ ] Recursive templates, with information passed down and returned up
- [ ] Height, depth, diameter, and path problems
- [ ] BST search, insert, delete, validation, and successor
- [ ] Lowest common ancestor
- [ ] Serialization and reconstruction from traversals
- [ ] Iterative traversal with an explicit stack

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Recursion.

## Learn

Choose a route through these resources; this is a menu, not a requirement to complete every item. Begin with an explanation, watch the two contrasting examples, then use the written material to close checklist gaps.

- **Video · NeetCode:** [Validate Binary Search Tree](https://www.youtube.com/watch?v=s6ATEkipzow) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Video · NeetCode:** [Binary Tree Level Order Traversal](https://www.youtube.com/watch?v=6ZnyEApgFYg) — Watch the derivation and trace before the implementation; pause to explain the invariant and complexity yourself.
- **Read · tutorial:** [VisuAlgo: Binary Search Tree](https://visualgo.net/en/bst) — Trace search, insertion, deletion, predecessor, and balancing.
- **Read · tutorial:** [cp-algorithms: Lowest Common Ancestor — Binary Lifting](https://cp-algorithms.com/graph/lca_binary_lifting.html) — Optional extension: contrast one-off recursive LCA with preprocessing many queries.
- **Worked tutorial · NeetCode:** [Delete Node in a BST](https://neetcode.io/solutions/delete-node-in-a-bst) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Worked tutorial · NeetCode:** [Serialize and Deserialize Binary Tree](https://neetcode.io/solutions/serialize-and-deserialize-binary-tree) — Compare the illustrated approaches and complexity, then reconstruct the solution without the code. Some practice features may require an account.
- **Primary:** [Algorithms, 4th ed. (Sedgewick and Wayne) — 3.2 Binary Search Trees](https://algs4.cs.princeton.edu/32bst/) — Study binary search trees, including ordered operations and deletion. <a class="resource-details" href="/start-here/resource-catalog/#algs4-bst" aria-label="Resource details for Algorithms, 4th ed. (Sedgewick and Wayne) — 3.2 Binary Search Trees">Resource details</a>
- **Complementary:** [Algorithms, 4th ed. (Sedgewick and Wayne) — 3.3 Balanced Search Trees](https://algs4.cs.princeton.edu/33balanced/) — See how balanced trees keep operations logarithmic. <a class="resource-details" href="/start-here/resource-catalog/#algs4-balanced" aria-label="Resource details for Algorithms, 4th ed. (Sedgewick and Wayne) — 3.3 Balanced Search Trees">Resource details</a>

## Practice

- Write inorder traversal recursively and iteratively, and compare their space use.
- Explain why checking only a node’s direct children is not enough to validate a BST.

**36 problems on LeetCode**, grouped by difficulty. Each link opens in a new tab.

**Easy (13)**

- <a href="https://leetcode.com/problems/maximum-depth-of-binary-tree/" target="_blank" rel="noopener noreferrer">104. Maximum Depth of Binary Tree</a>
- <a href="https://leetcode.com/problems/same-tree/" target="_blank" rel="noopener noreferrer">100. Same Tree</a>
- <a href="https://leetcode.com/problems/invert-binary-tree/" target="_blank" rel="noopener noreferrer">226. Invert Binary Tree</a>
- <a href="https://leetcode.com/problems/symmetric-tree/" target="_blank" rel="noopener noreferrer">101. Symmetric Tree</a>
- <a href="https://leetcode.com/problems/path-sum/" target="_blank" rel="noopener noreferrer">112. Path Sum</a>
- <a href="https://leetcode.com/problems/minimum-depth-of-binary-tree/" target="_blank" rel="noopener noreferrer">111. Minimum Depth of Binary Tree</a>
- <a href="https://leetcode.com/problems/diameter-of-binary-tree/" target="_blank" rel="noopener noreferrer">543. Diameter of Binary Tree</a>
- <a href="https://leetcode.com/problems/balanced-binary-tree/" target="_blank" rel="noopener noreferrer">110. Balanced Binary Tree</a>
- <a href="https://leetcode.com/problems/subtree-of-another-tree/" target="_blank" rel="noopener noreferrer">572. Subtree of Another Tree</a>
- <a href="https://leetcode.com/problems/binary-tree-inorder-traversal/" target="_blank" rel="noopener noreferrer">94. Binary Tree Inorder Traversal</a>
- <a href="https://leetcode.com/problems/binary-tree-preorder-traversal/" target="_blank" rel="noopener noreferrer">144. Binary Tree Preorder Traversal</a>
- <a href="https://leetcode.com/problems/binary-tree-postorder-traversal/" target="_blank" rel="noopener noreferrer">145. Binary Tree Postorder Traversal</a>
- <a href="https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/" target="_blank" rel="noopener noreferrer">108. Convert Sorted Array to Binary Search Tree</a>

**Medium (19)**

- <a href="https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" target="_blank" rel="noopener noreferrer">235. Lowest Common Ancestor of a Binary Search Tree</a>
- <a href="https://leetcode.com/problems/binary-tree-level-order-traversal/" target="_blank" rel="noopener noreferrer">102. Binary Tree Level Order Traversal</a>
- <a href="https://leetcode.com/problems/binary-tree-right-side-view/" target="_blank" rel="noopener noreferrer">199. Binary Tree Right Side View</a>
- <a href="https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/" target="_blank" rel="noopener noreferrer">103. Binary Tree Zigzag Level Order Traversal</a>
- <a href="https://leetcode.com/problems/count-good-nodes-in-binary-tree/" target="_blank" rel="noopener noreferrer">1448. Count Good Nodes in Binary Tree</a>
- <a href="https://leetcode.com/problems/validate-binary-search-tree/" target="_blank" rel="noopener noreferrer">98. Validate Binary Search Tree</a>
- <a href="https://leetcode.com/problems/kth-smallest-element-in-a-bst/" target="_blank" rel="noopener noreferrer">230. Kth Smallest Element in a BST</a>
- <a href="https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" target="_blank" rel="noopener noreferrer">236. Lowest Common Ancestor of a Binary Tree</a>
- <a href="https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/" target="_blank" rel="noopener noreferrer">105. Construct Binary Tree from Preorder and Inorder Traversal</a>
- <a href="https://leetcode.com/problems/path-sum-ii/" target="_blank" rel="noopener noreferrer">113. Path Sum II</a>
- <a href="https://leetcode.com/problems/sum-root-to-leaf-numbers/" target="_blank" rel="noopener noreferrer">129. Sum Root to Leaf Numbers</a>
- <a href="https://leetcode.com/problems/flatten-binary-tree-to-linked-list/" target="_blank" rel="noopener noreferrer">114. Flatten Binary Tree to Linked List</a>
- <a href="https://leetcode.com/problems/populating-next-right-pointers-in-each-node/" target="_blank" rel="noopener noreferrer">116. Populating Next Right Pointers in Each Node</a>
- <a href="https://leetcode.com/problems/binary-search-tree-iterator/" target="_blank" rel="noopener noreferrer">173. Binary Search Tree Iterator</a>
- <a href="https://leetcode.com/problems/insert-into-a-binary-search-tree/" target="_blank" rel="noopener noreferrer">701. Insert into a Binary Search Tree</a>
- <a href="https://leetcode.com/problems/delete-node-in-a-bst/" target="_blank" rel="noopener noreferrer">450. Delete Node in a BST</a>
- <a href="https://leetcode.com/problems/house-robber-iii/" target="_blank" rel="noopener noreferrer">337. House Robber III</a>
- <a href="https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/" target="_blank" rel="noopener noreferrer">863. All Nodes Distance K in Binary Tree</a>
- <a href="https://leetcode.com/problems/recover-binary-search-tree/" target="_blank" rel="noopener noreferrer">99. Recover Binary Search Tree</a>

**Hard (4)**

- <a href="https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/" target="_blank" rel="noopener noreferrer">987. Vertical Order Traversal of a Binary Tree</a>
- <a href="https://leetcode.com/problems/binary-tree-maximum-path-sum/" target="_blank" rel="noopener noreferrer">124. Binary Tree Maximum Path Sum</a>
- <a href="https://leetcode.com/problems/serialize-and-deserialize-binary-tree/" target="_blank" rel="noopener noreferrer">297. Serialize and Deserialize Binary Tree</a>
- <a href="https://leetcode.com/problems/binary-tree-cameras/" target="_blank" rel="noopener noreferrer">968. Binary Tree Cameras</a>

## Readiness check

Solve a new tree problem by stating what each recursive call receives and returns, and handle the null, single-node, and skewed cases.

## Related topics

[Recursion](/technical-foundations/coding-and-problem-solving/recursion/) · [BFS and DFS](/technical-foundations/coding-and-problem-solving/bfs-and-dfs/) · [Heaps](/technical-foundations/coding-and-problem-solving/heaps/)

[Back to Coding and problem solving](/technical-foundations/coding-and-problem-solving/)

_Resources reviewed: December 12, 2026._

