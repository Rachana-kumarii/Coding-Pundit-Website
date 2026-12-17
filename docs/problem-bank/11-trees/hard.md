# Trees – Hard

## Overview

Hard-level tree problems focus on advanced recursion, tree construction, traversal techniques, and graph-based approaches to binary trees.

These problems help develop skills in maximum path calculations, constructing trees from traversals, vertical and boundary traversal, and finding the time required to burn an entire tree.

## Prerequisites

- Completed Trees – Easy and Medium problems
- Binary tree construction
- DFS and BFS
- Recursion and backtracking
- Tree traversal techniques
- Hash maps and queues
- Parent-child relationships
- Time and space complexity

## Common Input Convention

For Problems 1, 3, 4, and 5, use the following binary tree representation:

- The first line contains N, the number of serialized entries.
- The second line contains N space-separated values in level-order serialization.
- `-1` represents a NULL node and cannot be used as an actual node value.
- Trailing NULL entries may be omitted.
- Read child entries in pairs for each non-NULL parent, following level-order order.
- If the entries end before all child positions are provided, the remaining child positions are NULL.
- If N is 0, the tree is empty.

Example:

```text
7
1 2 3 4 5 -1 6
```

represents:

```text
        1
       / \
      2   3
     / \   \
    4   5   6
```

---

## Problem List

| No. | Problem Title                                   | Tags                             | Time       | Space | Status  |
| --- | ----------------------------------------------- | -------------------------------- | ---------- | ----- | ------- |
| 1   | Maximum Path Sum in a Binary Tree               | DFS, Recursion, Tree DP          | O(N)       | O(H)  | Pending |
| 2   | Construct Binary Tree from Preorder and Inorder | Tree Construction, DFS, Hash Map | O(N)       | O(N)  | Pending |
| 3   | Burning Tree                                    | BFS, DFS, Queue, Tree            | O(N)       | O(N)  | Pending |
| 4   | Vertical Order Traversal                        | BFS, Sorting, Hash Map           | O(N log N) | O(N)  | Pending |
| 5   | Boundary Traversal of a Binary Tree             | DFS, Tree Traversal              | O(N)       | O(H)  | Pending |

---

## Problem 1: Maximum Path Sum in a Binary Tree

**Difficulty:** Hard

**Topic:** Trees

**Tags:** Binary Tree, DFS, Recursion, Tree DP

### Problem Statement

You are given a binary tree.

Find the maximum possible sum of node values along any non-empty path in the tree.

A path can start and end at any two nodes.

A path must follow parent-child connections and cannot visit the same node more than once.

The path does not need to pass through the root.

If the tree is empty, print `EMPTY`.

### Input Format

Use the common input convention defined above.

### Output Format

Print a single integer representing the maximum path sum.

Print `EMPTY` if the tree is empty.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Node value ≤ 10^9
- `-1` is reserved for NULL.
- The tree representation must be valid.

### Sample Input

```text
7
1 2 3 4 5 -1 6
```

### Sample Output

```text
17
```

### Explanation

The maximum-sum path is:

`5 → 2 → 1 → 3 → 6`

Its sum is:

5 + 2 + 1 + 3 + 6 = 17

Therefore, the maximum path sum is 17.

### Hint

Use DFS to calculate the maximum path sum that can be extended upward from each node.

For every node:

1. Find the maximum contribution from its left subtree.
2. Find the maximum contribution from its right subtree.
3. Ignore negative contributions because they decrease the path sum.
4. Calculate the path sum passing through the current node.
5. Update the global maximum.
6. Return the maximum one-sided contribution to the parent.

Remember that a path can pass through a node using both its left and right subtrees, but the value returned to its parent can use only one side.

### Test Cases

| No. | Input                    | Expected Output |
| --- | ------------------------ | --------------- |
| 1   | `0`                      | `EMPTY`         |
| 2   | `1 / 5`                  | `5`             |
| 3   | `3 / 1 2 3`              | `6`             |
| 4   | `7 / 1 2 3 4 5 -1 6`     | `17`            |
| 5   | `5 / 1 2 3 -1 4`         | `10`            |
| 6   | `7 / 1 2 3 -1 -1 4 5`    | `12`            |
| 7   | `3 / -2 -3 -4`           | `-2`            |
| 8   | `5 / 10 2 10 20 1`       | `42`            |
| 9   | `5 / 5 4 8 11 13`        | `30`            |
| 10  | `7 / 10 2 10 20 1 -2 15` | `57`            |

### Complexity Analysis

- **Time Complexity:** O(N), because every node is visited once.
- **Space Complexity:** O(H), for the recursion stack, where H is the height of the tree.

---

## Problem 2: Construct Binary Tree from Preorder and Inorder

**Difficulty:** Hard

**Topic:** Trees

**Tags:** Binary Tree, Tree Construction, DFS, Hash Map, Recursion

### Problem Statement

You are given the preorder and inorder traversals of a binary tree.

Construct the original binary tree and print its postorder traversal.

All node values are distinct.

Preorder traversal visits:

1. Root
2. Left subtree
3. Right subtree

Inorder traversal visits:

1. Left subtree
2. Root
3. Right subtree

If N is 0, print `EMPTY`.

### Input Format

- The first line contains an integer N.
- The second line contains N distinct integers representing preorder traversal.
- The third line contains N distinct integers representing inorder traversal.

If N is 0, the traversal lines are omitted.

### Output Format

Print the postorder traversal separated by spaces.

Print `EMPTY` if the tree is empty.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Node value ≤ 10^9
- All node values are distinct.
- The preorder and inorder arrays contain the same elements.
- The traversals represent a valid binary tree.

### Sample Input

```text
5
1 2 4 5 3
4 2 5 1 3
```

### Sample Output

```text
4 5 2 3 1
```

### Explanation

The first element of preorder is `1`, so it is the root.

In inorder traversal:

- Left subtree: `4 2 5`
- Root: `1`
- Right subtree: `3`

The same process is applied recursively to construct both subtrees.

The resulting postorder traversal is:

`4 5 2 3 1`

### Hint

Use recursion and a hash map.

1. Store the index of every value in the inorder traversal.
2. The first preorder element is the root.
3. Find the root's position in inorder traversal.
4. Elements before the root belong to the left subtree.
5. Elements after the root belong to the right subtree.
6. Recursively construct the left and right subtrees.

Maintain a preorder index that advances whenever a root is selected.

### Test Cases

| No. | Input                                       | Expected Output     |
| --- | ------------------------------------------- | ------------------- |
| 1   | `0`                                         | `EMPTY`             |
| 2   | `1 / 5 / 5`                                 | `5`                 |
| 3   | `3 / 1 2 3 / 2 1 3`                         | `2 3 1`             |
| 4   | `5 / 1 2 4 5 3 / 4 2 5 1 3`                 | `4 5 2 3 1`         |
| 5   | `4 / 1 2 3 4 / 1 2 3 4`                     | `4 3 2 1`           |
| 6   | `4 / 4 3 2 1 / 1 2 3 4`                     | `1 2 3 4`           |
| 7   | `5 / 10 5 2 7 15 / 2 5 7 10 15`             | `2 7 5 15 10`       |
| 8   | `5 / 1 2 3 4 5 / 3 2 4 1 5`                 | `3 4 2 5 1`         |
| 9   | `6 / 8 4 2 6 12 10 / 2 4 6 8 10 12`         | `2 6 4 10 12 8`     |
| 10  | `7 / 10 5 3 7 15 12 20 / 3 5 7 10 12 15 20` | `3 7 5 12 20 15 10` |

### Complexity Analysis

- **Time Complexity:** O(N), using a hash map for constant-time inorder position lookup.
- **Space Complexity:** O(N), for the hash map, constructed tree, and recursion stack.

---

## Problem 3: Burning Tree

**Difficulty:** Hard

**Topic:** Trees

**Tags:** Binary Tree, BFS, DFS, Queue, Tree

### Problem Statement

You are given a binary tree and the value of a target node.

The target node catches fire at time 0.

At every second, the fire spreads from a burning node to its:

- Left child
- Right child
- Parent

Find the minimum time required to burn the entire tree.

Assume all node values are unique.

If the tree is empty or the target value does not exist, print `-1`.

If the tree contains only the target node, print `0`.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers representing the level-order tree.
- The third line contains the target node value.

If N is 0, the tree line is omitted, but the target line is still provided.

### Output Format

Print a single integer representing the time required to burn the entire tree.

Print `-1` if the target does not exist or the tree is empty.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Node value ≤ 10^9
- -10^9 ≤ Target ≤ 10^9
- `-1` is reserved for NULL.
- All node values are unique.
- The tree representation must be valid.

### Sample Input

```text
7
1 2 3 4 5 -1 6
2
```

### Sample Output

```text
3
```

### Explanation

The target node is `2`.

The fire spreads as follows:

- Time 0: Node 2
- Time 1: Nodes 1, 4, 5
- Time 2: Nodes 3
- Time 3: Node 6

Therefore, the entire tree burns in 3 seconds.

### Hint

A useful approach is to convert the tree into an undirected graph.

1. Traverse the tree and store the parent of every node.
2. Locate the target node.
3. Start BFS from the target.
4. Visit the left child, right child, and parent of each burning node.
5. Use a visited set to prevent visiting a node more than once.
6. Count the BFS levels to calculate the burning time.

### Test Cases

| No. | Input                     | Expected Output |
| --- | ------------------------- | --------------- |
| 1   | `0 / 5`                   | `-1`            |
| 2   | `1 / 5 / 5`               | `0`             |
| 3   | `3 / 1 2 3 / 2`           | `2`             |
| 4   | `7 / 1 2 3 4 5 -1 6 / 2`  | `3`             |
| 5   | `5 / 1 2 3 -1 4 / 4`      | `3`             |
| 6   | `7 / 1 2 3 -1 -1 4 5 / 4` | `3`             |
| 7   | `7 / 1 2 3 4 5 6 7 / 4`   | `4`             |
| 8   | `7 / 1 2 3 4 5 6 7 / 1`   | `2`             |
| 9   | `5 / 10 -1 20 -1 30 / 30` | `2`             |
| 10  | `3 / 1 2 3 / 9`           | `-1`            |

### Complexity Analysis

- **Time Complexity:** O(N), because every node is visited at most once.
- **Space Complexity:** O(N), for the parent map, visited set, and BFS queue.

---

## Problem 4: Vertical Order Traversal

**Difficulty:** Hard

**Topic:** Trees

**Tags:** Binary Tree, BFS, Hash Map, Sorting, Tree Traversal

### Problem Statement

You are given a binary tree.

Print its vertical order traversal.

Assign the root node the horizontal distance (HD) 0.

For every left child, decrease the horizontal distance by 1.

For every right child, increase the horizontal distance by 1.

Print nodes column by column from the smallest horizontal distance to the largest.

Within the same column:

1. Print nodes at smaller depths first.
2. If two nodes have the same depth and horizontal distance, print their values in ascending order.

Print each vertical column on a separate line.

If the tree is empty, print `EMPTY`.

### Input Format

Use the common input convention defined above.

### Output Format

Print the vertical order traversal, with each column on a separate line.

Print `EMPTY` if the tree is empty.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Node value ≤ 10^9
- `-1` is reserved for NULL.
- The tree representation must be valid.

### Sample Input

```text
7
1 2 3 4 5 -1 6
```

### Sample Output

```text
4
2
1 5
3
6
```

### Explanation

The horizontal distances are:

- HD -2: Node 4
- HD -1: Node 2
- HD 0: Nodes 1 and 5
- HD 1: Node 3
- HD 2: Node 6

Therefore, the vertical order traversal is:

```text
4
2
1 5
3
6
```

### Hint

Use BFS and store the horizontal distance and depth of each node.

You can maintain a collection of nodes containing:

- Horizontal distance
- Depth
- Node value

Group nodes by horizontal distance.

Sort nodes by horizontal distance, then depth, then value.

### Test Cases

| No. | Input                      | Expected Output            |
| --- | -------------------------- | -------------------------- |
| 1   | `0`                        | `EMPTY`                    |
| 2   | `1 / 5`                    | `5`                        |
| 3   | `3 / 1 2 3`                | `2; 1; 3`                  |
| 4   | `7 / 1 2 3 4 5 -1 6`       | `4; 2; 1 5; 3; 6`          |
| 5   | `7 / 1 2 3 4 5 6 7`        | `4; 2; 1 5 6; 3; 7`        |
| 6   | `5 / 1 2 3 -1 4`           | `2; 1 4; 3`                |
| 7   | `7 / 1 2 3 -1 -1 4 5`      | `2; 1 4; 3; 5`             |
| 8   | `7 / 1 2 3 4 -1 -1 5`      | `4; 2; 1; 3; 5`            |
| 9   | `7 / 1 2 3 4 5 6 7`        | `4; 2; 1 5 6; 3; 7`        |
| 10  | `7 / 10 20 30 40 50 60 70` | `40; 20; 10 50 60; 30; 70` |

**Note:** In the expected outputs above, semicolons separate lines. Each group represents one vertical column.

### Complexity Analysis

- **Time Complexity:** O(N log N), when sorting the collected node records.
- **Space Complexity:** O(N), for BFS and storing the vertical traversal records.

---

## Problem 5: Boundary Traversal of a Binary Tree

**Difficulty:** Hard

**Topic:** Trees

**Tags:** Binary Tree, DFS, Recursion, Boundary Traversal

### Problem Statement

You are given a binary tree.

Print its boundary traversal in anti-clockwise order.

The boundary traversal consists of:

1. Root node.
2. Left boundary, excluding leaf nodes.
3. All leaf nodes from left to right.
4. Right boundary, excluding leaf nodes, in bottom-to-top order.

A leaf node is a node that has neither a left child nor a right child.

Every node must appear exactly once in the result.

If the tree is empty, print `EMPTY`.

If the tree contains only one node, print that node once.

### Input Format

Use the common input convention defined above.

### Output Format

Print the boundary traversal separated by spaces.

Print `EMPTY` if the tree is empty.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Node value ≤ 10^9
- `-1` is reserved for NULL.
- The tree representation must be valid.

### Sample Input

```text
7
1 2 3 4 5 -1 6
```

### Sample Output

```text
1 2 4 5 6 3
```

### Explanation

The boundary traversal is:

- Root: `1`
- Left boundary: `2`
- Leaf nodes from left to right: `4 5 6`
- Right boundary in reverse order: `3`

Combining them gives:

`1 2 4 5 6 3`

### Hint

Divide the problem into three separate traversals.

1. Add the root node.
2. Traverse the left boundary, preferring the left child and otherwise the right child. Do not include leaves.
3. Collect all leaf nodes using DFS from left to right.
4. Traverse the right boundary, preferring the right child and otherwise the left child. Store these nodes and add them in reverse order.

Be careful not to add leaf nodes more than once.

### Test Cases

| No. | Input                          | Expected Output            |
| --- | ------------------------------ | -------------------------- |
| 1   | `0`                            | `EMPTY`                    |
| 2   | `1 / 5`                        | `5`                        |
| 3   | `3 / 1 2 3`                    | `1 2 3`                    |
| 4   | `7 / 1 2 3 4 5 -1 6`           | `1 2 4 5 6 3`              |
| 5   | `5 / 1 2 3 -1 4`               | `1 2 4 3`                  |
| 6   | `7 / 1 2 3 4 -1 -1 5`          | `1 2 4 5 3`                |
| 7   | `7 / 1 2 3 -1 -1 4 5`          | `1 2 4 5 3`                |
| 8   | `7 / 1 2 3 4 5 6 7`            | `1 2 4 5 6 7 3`            |
| 9   | `5 / 10 -1 20 -1 30`           | `10 30 20`                 |
| 10  | `7 / 100 50 150 25 75 125 175` | `100 50 25 75 125 175 150` |

### Complexity Analysis

- **Time Complexity:** O(N), because every node is visited a constant number of times.
- **Space Complexity:** O(H) auxiliary recursion space, excluding the output list.

---

## Common Mistakes

- Assuming the maximum path must pass through the root.
- Ignoring negative node values while calculating maximum path sum.
- Returning a path containing both left and right subtrees to the parent.
- Confusing preorder and inorder traversal during tree construction.
- Assuming node values are repeated when the problem guarantees distinct values.
- Forgetting to maintain the correct preorder index.
- Ignoring parent connections while solving the Burning Tree problem.
- Counting the target node as burning at time 1 instead of time 0.
- Visiting the same node multiple times during BFS.
- Sorting vertical traversal only by horizontal distance and ignoring depth.
- Forgetting the ascending-value rule when nodes share both horizontal distance and depth.
- Including leaf nodes twice during boundary traversal.
- Printing the right boundary from top to bottom instead of bottom to top.
- Forgetting special cases such as an empty tree or a single-node tree.

## Next Level

After completing Trees – Hard, proceed to [Binary Search Trees – Easy](../12-binary-search-trees/easy.md) to learn BST operations and properties.
