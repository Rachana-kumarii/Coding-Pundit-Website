# Trees – Easy

## Overview

Easy-level tree problems introduce the basic structure and terminology of trees, especially binary trees.

These problems focus on creating binary trees, traversing nodes, counting nodes, calculating height, and finding leaf nodes.

## Prerequisites

- Basic programming concepts
- Recursion
- Queues
- Stacks
- Linked Lists
- Basic understanding of pointers or references
- Time and space complexity

## Problem List

| No. | Problem Title                        | Tags                        | Time | Space | Status  |
| --- | ------------------------------------ | --------------------------- | ---- | ----- | ------- |
| 1   | Create and Display a Binary Tree     | Binary Tree, Recursion      | O(N) | O(N)  | Pending |
| 2   | Preorder Traversal of a Binary Tree  | Binary Tree, DFS, Recursion | O(N) | O(H)  | Pending |
| 3   | Inorder Traversal of a Binary Tree   | Binary Tree, DFS, Recursion | O(N) | O(H)  | Pending |
| 4   | Postorder Traversal of a Binary Tree | Binary Tree, DFS, Recursion | O(N) | O(H)  | Pending |
| 5   | Count Total Nodes in a Binary Tree   | Binary Tree, Recursion      | O(N) | O(H)  | Pending |
| 6   | Find the Height of a Binary Tree     | Binary Tree, Recursion      | O(N) | O(H)  | Pending |
| 7   | Count Leaf Nodes in a Binary Tree    | Binary Tree, Recursion      | O(N) | O(H)  | Pending |

---

## Problem 1: Create and Display a Binary Tree

**Difficulty:** Easy

**Topic:** Trees

**Tags:** Binary Tree, Recursion, Tree Construction

### Problem Statement

You are given the nodes of a binary tree in level-order format.

The value `-1` represents a NULL node and indicates that no node exists at that position.

Construct the binary tree and print its level-order traversal.

For every non-NULL node, its left and right children are represented by the next available positions in level order.

The input representation is complete: child positions are provided for every existing node, including NULL placeholders.

### Input Format

- The first line contains an integer N, representing the number of entries in the level-order representation.
- The second line contains N space-separated integers.

The first entry represents the root.

If N is 0, the tree is empty.

### Output Format

Print the level-order traversal of all non-NULL nodes, separated by spaces.

Print `EMPTY` if the tree is empty.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9
- `-1` is reserved to represent a NULL node and cannot be used as a node value.
- Every non-NULL node's child positions must be represented in the input.

### Sample Input

```text
7
1 2 3 4 5 -1 6
```

### Sample Output

```text
1 2 3 4 5 6
```

### Explanation

The constructed binary tree is:

```text
        1
       / \
      2   3
     / \   \
    4   5   6
```

The level-order traversal visits nodes level by level from left to right.

Therefore, the output is:

`1 2 3 4 5 6`

### Hint

Use a queue to construct the tree.

For every non-NULL node removed from the queue, read its left and right child entries and add the non-NULL children to the queue.

Use another queue or the same queue to perform level-order traversal.

### Test Cases

| No. | Input                          | Expected Output            |
| --- | ------------------------------ | -------------------------- |
| 1   | `0`                            | `EMPTY`                    |
| 2   | `1 / 5`                        | `5`                        |
| 3   | `3 / 1 2 3`                    | `1 2 3`                    |
| 4   | `7 / 1 2 3 4 5 -1 6`           | `1 2 3 4 5 6`              |
| 5   | `5 / 10 20 30 -1 40`           | `10 20 30 40`              |
| 6   | `3 / 1 -1 2`                   | `1 2`                      |
| 7   | `7 / 1 2 3 -1 -1 4 5`          | `1 2 3 4 5`                |
| 8   | `7 / 1 2 3 4 -1 -1 5`          | `1 2 3 5 4`                |
| 9   | `5 / 10 -1 20 -1 30`           | `10 20 30`                 |
| 10  | `7 / 100 50 150 25 75 125 175` | `100 50 150 25 75 125 175` |

### Complexity Analysis

Let N be the number of entries and H be the height of the tree.

- **Time Complexity:** O(N), for constructing and traversing the tree.
- **Space Complexity:** O(N), for storing the tree and queue.

---

## Problem 2: Preorder Traversal of a Binary Tree

**Difficulty:** Easy

**Topic:** Trees

**Tags:** Binary Tree, DFS, Recursion, Preorder

### Problem Statement

You are given a binary tree in level-order format.

Perform preorder traversal of the binary tree.

Preorder traversal follows this order:

1. Visit the root node.
2. Traverse the left subtree.
3. Traverse the right subtree.

Print all visited node values in a single line.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers representing the level-order tree.

The value `-1` represents a NULL node.

If N is 0, the tree is empty.

### Output Format

Print the preorder traversal separated by spaces.

Print `EMPTY` if the tree is empty.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9
- `-1` is reserved for NULL.
- The input representation is complete and valid.

### Sample Input

```text
7
1 2 3 4 5 -1 6
```

### Sample Output

```text
1 2 4 5 3 6
```

### Explanation

The tree is:

```text
        1
       / \
      2   3
     / \   \
    4   5   6
```

Preorder traversal visits:

- Root: 1
- Left subtree: 2, 4, 5
- Right subtree: 3, 6

Therefore, the output is:

`1 2 4 5 3 6`

### Hint

Use recursion.

For every node:

1. Print its value.
2. Recursively traverse its left child.
3. Recursively traverse its right child.

### Test Cases

| No. | Input                          | Expected Output            |
| --- | ------------------------------ | -------------------------- |
| 1   | `0`                            | `EMPTY`                    |
| 2   | `1 / 5`                        | `5`                        |
| 3   | `3 / 1 2 3`                    | `1 2 3`                    |
| 4   | `7 / 1 2 3 4 5 -1 6`           | `1 2 4 5 3 6`              |
| 5   | `5 / 10 20 30 -1 40`           | `10 20 40 30`              |
| 6   | `3 / 1 -1 2`                   | `1 2`                      |
| 7   | `7 / 1 2 3 -1 -1 4 5`          | `1 2 3 4 5`                |
| 8   | `7 / 1 2 3 4 -1 -1 5`          | `1 2 4 3 5`                |
| 9   | `5 / 10 -1 20 -1 30`           | `10 20 30`                 |
| 10  | `7 / 100 50 150 25 75 125 175` | `100 50 25 75 150 125 175` |

### Complexity Analysis

- **Time Complexity:** O(N), because every node is visited once.
- **Space Complexity:** O(H) auxiliary space for the recursion stack, where H is the tree height.

---

## Problem 3: Inorder Traversal of a Binary Tree

**Difficulty:** Easy

**Topic:** Trees

**Tags:** Binary Tree, DFS, Recursion, Inorder

### Problem Statement

You are given a binary tree in level-order format.

Perform inorder traversal of the binary tree.

Inorder traversal follows this order:

1. Traverse the left subtree.
2. Visit the root node.
3. Traverse the right subtree.

Print all visited node values in a single line.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers representing the level-order tree.

The value `-1` represents a NULL node.

If N is 0, the tree is empty.

### Output Format

Print the inorder traversal separated by spaces.

Print `EMPTY` if the tree is empty.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9
- `-1` is reserved for NULL.
- The input representation is complete and valid.

### Sample Input

```text
7
1 2 3 4 5 -1 6
```

### Sample Output

```text
4 2 5 1 3 6
```

### Explanation

Inorder traversal visits the left subtree first, then the root, and finally the right subtree.

The visiting order is:

`4 → 2 → 5 → 1 → 3 → 6`

### Hint

Use recursion.

For every node:

1. Recursively traverse its left child.
2. Print its value.
3. Recursively traverse its right child.

### Test Cases

| No. | Input                          | Expected Output            |
| --- | ------------------------------ | -------------------------- |
| 1   | `0`                            | `EMPTY`                    |
| 2   | `1 / 5`                        | `5`                        |
| 3   | `3 / 1 2 3`                    | `2 1 3`                    |
| 4   | `7 / 1 2 3 4 5 -1 6`           | `4 2 5 1 3 6`              |
| 5   | `5 / 10 20 30 -1 40`           | `20 40 10 30`              |
| 6   | `3 / 1 -1 2`                   | `1 2`                      |
| 7   | `7 / 1 2 3 -1 -1 4 5`          | `1 2 4 3 5`                |
| 8   | `7 / 1 2 3 4 -1 -1 5`          | `4 2 1 3 5`                |
| 9   | `5 / 10 -1 20 -1 30`           | `10 20 30`                 |
| 10  | `7 / 100 50 150 25 75 125 175` | `25 50 75 100 125 150 175` |

### Complexity Analysis

- **Time Complexity:** O(N), because every node is visited once.
- **Space Complexity:** O(H) auxiliary space for the recursion stack.

---

## Problem 4: Postorder Traversal of a Binary Tree

**Difficulty:** Easy

**Topic:** Trees

**Tags:** Binary Tree, DFS, Recursion, Postorder

### Problem Statement

You are given a binary tree in level-order format.

Perform postorder traversal of the binary tree.

Postorder traversal follows this order:

1. Traverse the left subtree.
2. Traverse the right subtree.
3. Visit the root node.

Print all visited node values in a single line.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers representing the level-order tree.

The value `-1` represents a NULL node.

If N is 0, the tree is empty.

### Output Format

Print the postorder traversal separated by spaces.

Print `EMPTY` if the tree is empty.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9
- `-1` is reserved for NULL.
- The input representation is complete and valid.

### Sample Input

```text
7
1 2 3 4 5 -1 6
```

### Sample Output

```text
4 5 2 6 3 1
```

### Explanation

Postorder traversal visits the left subtree, then the right subtree, and finally the root.

The visiting order is:

`4 → 5 → 2 → 6 → 3 → 1`

### Hint

Use recursion.

For every node:

1. Recursively traverse its left child.
2. Recursively traverse its right child.
3. Print its value.

### Test Cases

| No. | Input                          | Expected Output            |
| --- | ------------------------------ | -------------------------- |
| 1   | `0`                            | `EMPTY`                    |
| 2   | `1 / 5`                        | `5`                        |
| 3   | `3 / 1 2 3`                    | `2 3 1`                    |
| 4   | `7 / 1 2 3 4 5 -1 6`           | `4 5 2 6 3 1`              |
| 5   | `5 / 10 20 30 -1 40`           | `40 20 30 10`              |
| 6   | `3 / 1 -1 2`                   | `2 1`                      |
| 7   | `7 / 1 2 3 -1 -1 4 5`          | `2 4 5 3 1`                |
| 8   | `7 / 1 2 3 4 -1 -1 5`          | `4 2 5 3 1`                |
| 9   | `5 / 10 -1 20 -1 30`           | `30 20 10`                 |
| 10  | `7 / 100 50 150 25 75 125 175` | `25 75 50 125 175 150 100` |

### Complexity Analysis

- **Time Complexity:** O(N), because every node is visited once.
- **Space Complexity:** O(H) auxiliary space for the recursion stack.

---

## Problem 5: Count Total Nodes in a Binary Tree

**Difficulty:** Easy

**Topic:** Trees

**Tags:** Binary Tree, Recursion, Tree Traversal

### Problem Statement

You are given a binary tree in level-order format.

Count the total number of non-NULL nodes present in the binary tree.

The value `-1` represents a NULL node and must not be counted.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers representing the level-order tree.

If N is 0, the tree is empty.

### Output Format

Print the total number of non-NULL nodes.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9
- `-1` is reserved for NULL.
- The input representation is complete and valid.

### Sample Input

```text
7
1 2 3 4 5 -1 6
```

### Sample Output

```text
6
```

### Explanation

The tree contains the following non-NULL nodes:

`1, 2, 3, 4, 5, 6`

The NULL position is not counted.

Therefore, the total number of nodes is 6.

### Hint

Use recursion.

For every non-NULL node:

- Count the current node as 1.
- Add the number of nodes in its left subtree.
- Add the number of nodes in its right subtree.

### Test Cases

| No. | Input                          | Expected Output |
| --- | ------------------------------ | --------------- |
| 1   | `0`                            | `0`             |
| 2   | `1 / 5`                        | `1`             |
| 3   | `3 / 1 2 3`                    | `3`             |
| 4   | `7 / 1 2 3 4 5 -1 6`           | `6`             |
| 5   | `5 / 10 20 30 -1 40`           | `4`             |
| 6   | `3 / 1 -1 2`                   | `2`             |
| 7   | `7 / 1 2 3 -1 -1 4 5`          | `5`             |
| 8   | `7 / 1 2 3 4 -1 -1 5`          | `5`             |
| 9   | `5 / 10 -1 20 -1 30`           | `3`             |
| 10  | `7 / 100 50 150 25 75 125 175` | `7`             |

### Complexity Analysis

- **Time Complexity:** O(N), because every node is visited once.
- **Space Complexity:** O(H) auxiliary space for the recursion stack.

---

## Problem 6: Find the Height of a Binary Tree

**Difficulty:** Easy

**Topic:** Trees

**Tags:** Binary Tree, Recursion, Tree Height

### Problem Statement

You are given a binary tree in level-order format.

Find the height of the binary tree.

The height of a binary tree is defined as the maximum number of nodes on a path from the root node to any leaf node.

An empty tree has height 0.

A tree containing only one node has height 1.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers representing the level-order tree.

If N is 0, the tree is empty.

### Output Format

Print the height of the binary tree.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9
- `-1` is reserved for NULL.
- The input representation is complete and valid.

### Sample Input

```text
7
1 2 3 4 5 -1 6
```

### Sample Output

```text
3
```

### Explanation

The longest path from the root to a leaf is:

`1 → 2 → 4`

This path contains 3 nodes.

Therefore, the height of the binary tree is 3.

### Hint

Use recursion.

For every node:

- Find the height of its left subtree.
- Find the height of its right subtree.
- Add 1 to the maximum of these two heights.

For an empty subtree, return 0.

### Test Cases

| No. | Input                          | Expected Output |
| --- | ------------------------------ | --------------- |
| 1   | `0`                            | `0`             |
| 2   | `1 / 5`                        | `1`             |
| 3   | `3 / 1 2 3`                    | `2`             |
| 4   | `7 / 1 2 3 4 5 -1 6`           | `3`             |
| 5   | `5 / 10 20 30 -1 40`           | `3`             |
| 6   | `3 / 1 -1 2`                   | `2`             |
| 7   | `7 / 1 2 3 -1 -1 4 5`          | `3`             |
| 8   | `7 / 1 2 3 4 -1 -1 5`          | `3`             |
| 9   | `5 / 10 -1 20 -1 30`           | `3`             |
| 10  | `7 / 100 50 150 25 75 125 175` | `3`             |

### Complexity Analysis

- **Time Complexity:** O(N), because every node is visited once.
- **Space Complexity:** O(H) auxiliary space for the recursion stack.

---

## Problem 7: Count Leaf Nodes in a Binary Tree

**Difficulty:** Easy

**Topic:** Trees

**Tags:** Binary Tree, Recursion, Leaf Nodes

### Problem Statement

You are given a binary tree in level-order format.

Count the number of leaf nodes in the binary tree.

A leaf node is a node that has neither a left child nor a right child.

A NULL node is not considered a leaf node.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers representing the level-order tree.

If N is 0, the tree is empty.

### Output Format

Print the total number of leaf nodes.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9
- `-1` is reserved for NULL.
- The input representation is complete and valid.

### Sample Input

```text
7
1 2 3 4 5 -1 6
```

### Sample Output

```text
3
```

### Explanation

The tree is:

```text
        1
       / \
      2   3
     / \   \
    4   5   6
```

The leaf nodes are:

- 4
- 5
- 6

Therefore, the total number of leaf nodes is 3.

### Hint

Use recursion.

A node is a leaf if both its left and right children are NULL.

Count that node as 1.

Otherwise, add the number of leaf nodes in its left and right subtrees.

### Test Cases

| No. | Input                          | Expected Output |
| --- | ------------------------------ | --------------- |
| 1   | `0`                            | `0`             |
| 2   | `1 / 5`                        | `1`             |
| 3   | `3 / 1 2 3`                    | `2`             |
| 4   | `7 / 1 2 3 4 5 -1 6`           | `3`             |
| 5   | `5 / 10 20 30 -1 40`           | `2`             |
| 6   | `3 / 1 -1 2`                   | `1`             |
| 7   | `7 / 1 2 3 -1 -1 4 5`          | `3`             |
| 8   | `7 / 1 2 3 4 -1 -1 5`          | `2`             |
| 9   | `5 / 10 -1 20 -1 30`           | `1`             |
| 10  | `7 / 100 50 150 25 75 125 175` | `4`             |

### Complexity Analysis

- **Time Complexity:** O(N), because every node is visited once.
- **Space Complexity:** O(H) auxiliary space for the recursion stack.

---

## Common Mistakes

- Confusing preorder, inorder, and postorder traversal.
- Forgetting to check whether a node is NULL before accessing its children.
- Counting NULL positions as actual nodes.
- Treating a node with only one child as a leaf node.
- Confusing the height measured in nodes with the height measured in edges.
- Forgetting that an empty tree has height 0.
- Not handling trees containing only one node.
- Forgetting to process the right subtree during recursive traversal.
- Using an incorrect base case in recursive functions.

## Next Level

After completing Trees – Easy, proceed to [Trees – Medium](./medium.md) to practise level-order traversal, tree properties, and more advanced binary tree operations.
