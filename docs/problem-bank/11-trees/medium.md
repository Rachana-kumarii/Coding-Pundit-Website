# Trees – Medium

## Overview

Medium-level tree problems focus on understanding tree structure and applying recursion, depth-first search (DFS), and breadth-first search (BFS).

These problems introduce zigzag traversal, tree views, diameter calculation, height balancing, and root-to-leaf path searching.

## Prerequisites

- Completed Trees – Easy problems
- Binary tree construction
- Preorder, inorder, and postorder traversal
- Level-order traversal
- Recursion
- DFS and BFS
- Queues
- Time and space complexity

## Common Input Convention

All problems use the following binary tree representation:

- The first line contains N, the number of entries.
- The second line contains N space-separated values in level-order serialization.
- `-1` represents a NULL node and cannot be used as an actual node value.
- Trailing NULL entries may be omitted.
- If N is 0, the tree is empty.
- If the root is NULL, the tree is empty.

For example:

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

## Problem List

| No. | Problem Title                           | Tags                           | Time | Space | Status  |
| --- | --------------------------------------- | ------------------------------ | ---- | ----- | ------- |
| 1   | Zigzag Level Order Traversal            | Binary Tree, BFS, Queue        | O(N) | O(N)  | Pending |
| 2   | Left View of a Binary Tree              | Binary Tree, DFS, BFS          | O(N) | O(H)  | Pending |
| 3   | Diameter of a Binary Tree               | Binary Tree, DFS, Recursion    | O(N) | O(H)  | Pending |
| 4   | Check Whether a Binary Tree Is Balanced | Binary Tree, DFS, Recursion    | O(N) | O(H)  | Pending |
| 5   | Root-to-Leaf Path Sum                   | Binary Tree, DFS, Backtracking | O(N) | O(H)  | Pending |

---

## Problem 1: Zigzag Level Order Traversal

**Difficulty:** Medium

**Topic:** Trees

**Tags:** Binary Tree, BFS, Queue, Level Order Traversal

### Problem Statement

You are given a binary tree.

Print its nodes in zigzag level-order traversal.

In zigzag traversal:

- The first level is traversed from left to right.
- The second level is traversed from right to left.
- The third level is traversed from left to right.
- The direction continues alternating at every level.

Print all node values in a single line.

### Input Format

Use the common input convention defined above.

### Output Format

Print the zigzag traversal separated by spaces.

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
1 3 2 4 5 6
```

### Explanation

The tree has three levels:

- Level 1: `1` (left to right)
- Level 2: `3 2` (right to left)
- Level 3: `4 5 6` (left to right)

Therefore, the zigzag traversal is:

`1 3 2 4 5 6`

### Hint

Use a queue to process the tree level by level.

Maintain a variable to track the traversal direction.

You can use a temporary array or deque to store each level in the required order.

### Test Cases

| No. | Input                          | Expected Output            |
| --- | ------------------------------ | -------------------------- |
| 1   | `0`                            | `EMPTY`                    |
| 2   | `1 / 5`                        | `5`                        |
| 3   | `3 / 1 2 3`                    | `1 3 2`                    |
| 4   | `7 / 1 2 3 4 5 -1 6`           | `1 3 2 4 5 6`              |
| 5   | `5 / 1 2 3 -1 4`               | `1 3 2 4`                  |
| 6   | `7 / 1 2 3 -1 -1 4 5`          | `1 3 2 4 5`                |
| 7   | `7 / 1 2 3 4 -1 -1 5`          | `1 3 2 4 5`                |
| 8   | `7 / 1 2 3 4 5 6 7`            | `1 3 2 4 5 6 7`            |
| 9   | `5 / 10 -1 20 -1 30`           | `10 20 30`                 |
| 10  | `7 / 100 50 150 25 75 125 175` | `100 150 50 25 75 125 175` |

### Complexity Analysis

- **Time Complexity:** O(N), because every node is visited once.
- **Space Complexity:** O(N), for the queue and temporary level storage.

---

## Problem 2: Left View of a Binary Tree

**Difficulty:** Medium

**Topic:** Trees

**Tags:** Binary Tree, DFS, BFS, Tree View

### Problem Statement

You are given a binary tree.

Find the left view of the tree.

The left view contains the first node visible at every level when the tree is viewed from the left side.

Print the nodes from the top level to the bottom level.

### Input Format

Use the common input convention defined above.

### Output Format

Print the left view nodes separated by spaces.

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
1 2 4
```

### Explanation

The leftmost visible node at each level is:

- Level 1: `1`
- Level 2: `2`
- Level 3: `4`

Therefore, the left view is:

`1 2 4`

### Hint

Use either BFS or DFS.

With BFS, process the tree level by level and print the first node of each level.

With DFS, visit the left subtree before the right subtree and record the first node encountered at each depth.

### Test Cases

| No. | Input                          | Expected Output |
| --- | ------------------------------ | --------------- |
| 1   | `0`                            | `EMPTY`         |
| 2   | `1 / 5`                        | `5`             |
| 3   | `3 / 1 2 3`                    | `1 2`           |
| 4   | `7 / 1 2 3 4 5 -1 6`           | `1 2 4`         |
| 5   | `5 / 1 2 3 -1 4`               | `1 2 4`         |
| 6   | `7 / 1 2 3 -1 -1 4 5`          | `1 2 4`         |
| 7   | `7 / 1 2 3 4 -1 -1 5`          | `1 2 4`         |
| 8   | `7 / 1 -1 2 -1 3 -1 4`         | `1 2 3 4`       |
| 9   | `5 / 10 -1 20 -1 30`           | `10 20 30`      |
| 10  | `7 / 100 50 150 25 75 125 175` | `100 50 25`     |

### Complexity Analysis

- **Time Complexity:** O(N), because every node is visited once.
- **Space Complexity:** O(N) for BFS or O(H) auxiliary recursion space for DFS, where H is the tree height.

---

## Problem 3: Diameter of a Binary Tree

**Difficulty:** Medium

**Topic:** Trees

**Tags:** Binary Tree, DFS, Recursion, Tree Properties

### Problem Statement

You are given a binary tree.

Find its diameter.

The diameter is defined as the maximum number of edges on any path between two nodes in the tree.

The path does not need to pass through the root.

For an empty tree or a tree containing only one node, the diameter is 0.

### Input Format

Use the common input convention defined above.

### Output Format

Print a single integer representing the diameter of the binary tree.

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
```

### Explanation

One of the longest paths is:

`4 → 2 → 1 → 3 → 6`

This path contains 5 nodes and therefore 4 edges.

No other path contains more edges.

Hence, the diameter is 4.

### Hint

Use DFS to calculate the height of each subtree.

For every node:

1. Calculate the height of its left subtree.
2. Calculate the height of its right subtree.
3. Calculate the path passing through that node as the sum of both subtree heights.
4. Maintain the maximum diameter found.

Calculate height and update the diameter in the same recursive traversal.

### Test Cases

| No. | Input                          | Expected Output |
| --- | ------------------------------ | --------------- |
| 1   | `0`                            | `0`             |
| 2   | `1 / 5`                        | `0`             |
| 3   | `3 / 1 2 3`                    | `2`             |
| 4   | `7 / 1 2 3 4 5 -1 6`           | `4`             |
| 5   | `5 / 1 2 3 -1 4`               | `3`             |
| 6   | `7 / 1 2 3 -1 -1 4 5`          | `4`             |
| 7   | `7 / 1 2 3 4 -1 -1 5`          | `4`             |
| 8   | `7 / 1 -1 2 -1 3 -1 4`         | `3`             |
| 9   | `5 / 10 -1 20 -1 30`           | `2`             |
| 10  | `7 / 100 50 150 25 75 125 175` | `4`             |

### Complexity Analysis

- **Time Complexity:** O(N), because each node's height is calculated once.
- **Space Complexity:** O(H) auxiliary space for the recursion stack.

---

## Problem 4: Check Whether a Binary Tree Is Balanced

**Difficulty:** Medium

**Topic:** Trees

**Tags:** Binary Tree, DFS, Recursion, Tree Properties

### Problem Statement

You are given a binary tree.

Determine whether the tree is height-balanced.

A binary tree is height-balanced if, for every node, the absolute difference between the heights of its left and right subtrees is at most 1.

The height of an empty subtree is 0.

Print `YES` if the tree is height-balanced.

Otherwise, print `NO`.

### Input Format

Use the common input convention defined above.

### Output Format

Print `YES` if the binary tree is height-balanced.

Otherwise, print `NO`.

An empty tree is considered balanced.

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
YES
```

### Explanation

For every node, the height difference between its left and right subtrees is at most 1.

Therefore, the binary tree is height-balanced.

### Hint

Use DFS to calculate subtree heights.

At every node:

1. Calculate the height of the left subtree.
2. Calculate the height of the right subtree.
3. Check whether their difference is greater than 1.
4. If the difference is greater than 1, the tree is unbalanced.

An efficient solution should calculate the height and check balance together instead of repeatedly calculating subtree heights.

### Test Cases

| No. | Input                  | Expected Output |
| --- | ---------------------- | --------------- |
| 1   | `0`                    | `YES`           |
| 2   | `1 / 5`                | `YES`           |
| 3   | `3 / 1 2 3`            | `YES`           |
| 4   | `7 / 1 2 3 4 5 -1 6`   | `YES`           |
| 5   | `5 / 1 2 3 -1 4`       | `YES`           |
| 6   | `7 / 1 2 3 -1 -1 4 5`  | `YES`           |
| 7   | `7 / 1 2 3 4 -1 -1 5`  | `YES`           |
| 8   | `7 / 1 2 -1 3 -1 4`    | `NO`            |
| 9   | `7 / 1 -1 2 -1 3 -1 4` | `NO`            |
| 10  | `7 / 1 2 3 4 5 6 7`    | `YES`           |

### Complexity Analysis

- **Time Complexity:** O(N), because every node is processed once.
- **Space Complexity:** O(H) auxiliary space for the recursion stack.

---

## Problem 5: Root-to-Leaf Path Sum

**Difficulty:** Medium

**Topic:** Trees

**Tags:** Binary Tree, DFS, Recursion, Path Sum

### Problem Statement

You are given a binary tree and an integer target.

Determine whether there exists at least one root-to-leaf path whose node values add up exactly to the target.

A root-to-leaf path starts at the root and ends at a leaf node.

A leaf node is a node that has neither a left child nor a right child.

Print `YES` if such a path exists.

Otherwise, print `NO`.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers representing the level-order tree.
- The third line contains an integer target.

If N is 0, the second line is omitted, but the target must still be provided.

### Output Format

Print `YES` if at least one root-to-leaf path has a sum equal to target.

Otherwise, print `NO`.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Node value ≤ 10^9
- -10^14 ≤ target ≤ 10^14
- `-1` is reserved for NULL.
- The tree representation must be valid.

### Sample Input

```text
7
1 2 3 4 5 -1 6
10
```

### Sample Output

```text
YES
```

### Explanation

The root-to-leaf path:

`1 → 2 → 4`

has sum:

1 + 2 + 4 = 7

The other root-to-leaf path:

`1 → 2 → 5`

has sum:

1 + 2 + 5 = 8

The path:

`1 → 3 → 6`

has sum:

1 + 3 + 6 = 10

Since a root-to-leaf path has sum equal to the target 10, the answer is `YES`.

### Hint

Use DFS with a running sum.

Start from the root and add each visited node's value to the running sum.

When you reach a leaf node, check whether the running sum equals the target.

Remember that reaching an internal node with the target sum is not sufficient; the path must end at a leaf.

### Test Cases

| No. | Input                     | Expected Output |
| --- | ------------------------- | --------------- |
| 1   | `0 / 5`                   | `NO`            |
| 2   | `1 / 5 / 5`               | `YES`           |
| 3   | `1 / 5 / 3`               | `NO`            |
| 4   | `3 / 1 2 3 / 3`           | `YES`           |
| 5   | `7 / 1 2 3 4 5 -1 6 / 7`  | `YES`           |
| 6   | `7 / 1 2 3 4 5 -1 6 / 8`  | `YES`           |
| 7   | `7 / 1 2 3 4 5 -1 6 / 10` | `YES`           |
| 8   | `7 / 1 2 3 4 5 -1 6 / 6`  | `NO`            |
| 9   | `5 / 1 2 3 -1 4 / 7`      | `YES`           |
| 10  | `5 / -2 -3 4 -1 -1 / -5`  | `YES`           |

### Complexity Analysis

- **Time Complexity:** O(N), because every node may need to be visited once.
- **Space Complexity:** O(H) auxiliary space for the recursion stack.

---

## Common Mistakes

- Reversing the wrong levels in zigzag traversal.
- Confusing the left view with inorder traversal.
- Printing every node at a level instead of only the first visible node.
- Defining diameter as the number of nodes when the problem asks for edges.
- Calculating the diameter only through the root instead of considering every node.
- Recalculating subtree heights repeatedly, resulting in an inefficient solution.
- Checking balance only at the root instead of at every node.
- Treating an empty tree as unbalanced.
- Counting a root-to-leaf path that actually ends at an internal node.
- Forgetting that node values may be negative.
- Using a 32-bit integer for large path sums.

## Next Level

After completing Trees – Medium, proceed to [Trees – Hard](./hard.md) to practise advanced tree algorithms, tree construction, and path-based problems.
