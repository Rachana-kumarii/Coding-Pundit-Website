# Binary Search Trees – Medium

## Overview

Medium-level Binary Search Tree problems focus on modifying the tree, validating BST properties, and finding relationships between nodes.

These problems introduce deletion, inorder successor, inorder predecessor, Lowest Common Ancestor (LCA), and finding the Kth smallest element.

## Prerequisites

- Completed Binary Search Trees – Easy
- BST insertion and searching
- Inorder traversal
- Recursion
- Binary tree properties
- Parent-child relationships
- Time and space complexity

## Common BST Convention

- All keys are distinct.
- Duplicate values are not allowed.
- An empty BST is represented by `N = 0`.
- Initial values are inserted into the BST in the given order.
- Every operation is performed on the BST constructed from the initial values.
- If a requested key does not exist, follow the specific output rule of that problem.

## Problem List

| No. | Problem Title                      | Tags                     | Time     | Space | Status  |
| --- | ---------------------------------- | ------------------------ | -------- | ----- | ------- |
| 1   | Delete a Node from a BST           | BST, Deletion, Recursion | O(H)     | O(H)  | Pending |
| 2   | Validate a Binary Search Tree      | BST, DFS, Recursion      | O(N)     | O(H)  | Pending |
| 3   | Find Inorder Successor in a BST    | BST, Inorder, Searching  | O(H)     | O(1)  | Pending |
| 4   | Find Inorder Predecessor in a BST  | BST, Inorder, Searching  | O(H)     | O(1)  | Pending |
| 5   | Find Kth Smallest Element in a BST | BST, Inorder, DFS        | O(H + K) | O(H)  | Pending |
| 6   | Lowest Common Ancestor in a BST    | BST, Searching, Tree     | O(H)     | O(1)  | Pending |

---

## Problem 1: Delete a Node from a BST

**Difficulty:** Medium

**Topic:** Binary Search Trees

**Tags:** BST, Deletion, Recursion

### Problem Statement

You are given N distinct integers that are inserted into an initially empty BST.

You are also given a value X.

Delete X from the BST if it exists.

After deletion, print the inorder traversal of the resulting BST.

If X does not exist, leave the BST unchanged.

### Input Format

- The first line contains an integer N.
- The second line contains N distinct integers in insertion order.
- The third line contains the integer X.

If N is 0, the second line is omitted.

### Output Format

Print the inorder traversal after the deletion operation.

Print `EMPTY` if the BST becomes empty.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Each value, X ≤ 10^9
- All initial values are distinct.

### Sample Input

```text
7
50 30 70 20 40 60 80
50
```

### Sample Output

```text
20 30 40 60 70 80
```

### Explanation

The node 50 has two children.

Replace it with its inorder successor, which is 60.

Then delete the original node 60 from the right subtree.

The resulting inorder traversal is:

`20 30 40 60 70 80`

### Hint

There are three deletion cases:

1. **No child:** Remove the node directly.
2. **One child:** Replace the node with its child.
3. **Two children:** Replace the node with its inorder successor or predecessor, then delete that replacement node from its original position.

### Test Cases

| No. | Input                           | Expected Output     |
| --- | ------------------------------- | ------------------- |
| 1   | `0 / 5`                         | `EMPTY`             |
| 2   | `1 / 5 / 5`                     | `EMPTY`             |
| 3   | `3 / 2 1 3 / 1`                 | `2 3`               |
| 4   | `3 / 2 1 3 / 3`                 | `1 2`               |
| 5   | `7 / 50 30 70 20 40 60 80 / 50` | `20 30 40 60 70 80` |
| 6   | `7 / 50 30 70 20 40 60 80 / 30` | `20 40 50 60 70 80` |
| 7   | `5 / 10 20 30 40 50 / 30`       | `10 20 40 50`       |
| 8   | `5 / 50 40 30 20 10 / 100`      | `10 20 30 40 50`    |
| 9   | `6 / 40 20 60 10 30 50 / 40`    | `10 20 30 50 60`    |
| 10  | `5 / -10 -20 0 10 5 / -10`      | `-20 0 5 10`        |

### Complexity Analysis

- **Time Complexity:** O(H), where H is the height of the BST.
- **Space Complexity:** O(H) for the recursive call stack.

---

## Problem 2: Validate a Binary Search Tree

**Difficulty:** Medium

**Topic:** Binary Search Trees

**Tags:** BST, DFS, Recursion, Validation

### Problem Statement

You are given a binary tree in level-order serialization.

Determine whether the given tree is a valid Binary Search Tree.

A valid BST must satisfy:

- Every value in the left subtree is smaller than the current node.
- Every value in the right subtree is greater than the current node.
- Both subtrees must also be valid BSTs.
- Duplicate values are not allowed.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated values in level-order serialization.
- `-1` represents a NULL node and cannot be used as an actual node value.
- Trailing NULL entries may be omitted.
- If N is 0, the tree is empty.

### Output Format

Print `YES` if the given tree is a valid BST.

Otherwise, print `NO`.

An empty tree is considered a valid BST.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Node value ≤ 10^9
- `-1` is reserved for NULL.
- The tree representation must be valid.

### Sample Input

```text
7
10 5 15 2 7 -1 20
```

### Sample Output

```text
YES
```

### Explanation

- The left subtree of 10 contains 5, 2, and 7, all smaller than 10.
- The right subtree contains 15 and 20, both greater than 10.
- The left and right subtrees also satisfy the BST property.

Therefore, the tree is a valid BST.

### Hint

Use recursion with a valid range for every node.

For each node:

- Its value must be greater than the allowed minimum.
- Its value must be smaller than the allowed maximum.
- The left subtree receives an updated maximum equal to the current node value.
- The right subtree receives an updated minimum equal to the current node value.

Use a sufficiently wide numeric range to handle all allowed node values.

### Test Cases

| No. | Input                    | Expected Output |
| --- | ------------------------ | --------------- |
| 1   | `0`                      | `YES`           |
| 2   | `1 / 5`                  | `YES`           |
| 3   | `3 / 2 1 3`              | `YES`           |
| 4   | `3 / 2 3 1`              | `NO`            |
| 5   | `7 / 10 5 15 2 7 -1 20`  | `YES`           |
| 6   | `7 / 10 5 15 2 12 -1 20` | `NO`            |
| 7   | `5 / 10 5 15 5 7`        | `NO`            |
| 8   | `5 / 0 -5 5 -10 -2`      | `YES`           |
| 9   | `7 / 8 4 12 2 6 10 14`   | `YES`           |
| 10  | `7 / 8 4 12 2 10 6 14`   | `NO`            |

### Complexity Analysis

- **Time Complexity:** O(N), because every node is visited once.
- **Space Complexity:** O(H) for the recursion stack.

---

## Problem 3: Find Inorder Successor in a BST

**Difficulty:** Medium

**Topic:** Binary Search Trees

**Tags:** BST, Inorder, Searching

### Problem Statement

You are given N distinct integers that are inserted into an initially empty BST.

You are also given a value X.

Find the inorder successor of X.

The inorder successor is the smallest value in the BST that is strictly greater than X.

If X does not exist or no greater value exists, print `-1`.

### Input Format

- The first line contains an integer N.
- The second line contains N distinct integers in insertion order.
- The third line contains the integer X.

If N is 0, the second line is omitted.

### Output Format

Print the inorder successor of X.

Print `-1` if X does not exist or has no inorder successor.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Each value, X ≤ 10^9
- All inserted values are distinct.

### Sample Input

```text
7
50 30 70 20 40 60 80
50
```

### Sample Output

```text
60
```

### Explanation

The inorder traversal is:

`20 30 40 50 60 70 80`

The smallest value greater than 50 is 60.

Therefore, the inorder successor is 60.

### Hint

Search for X while maintaining a possible successor.

- If X is smaller than the current node, the current node may be the successor. Move left.
- If X is greater, move right.
- If X is equal and a right subtree exists, find the minimum value in that right subtree.
- If X is absent, return `-1`.

### Test Cases

| No. | Input                            | Expected Output |
| --- | -------------------------------- | --------------- |
| 1   | `0 / 5`                          | `-1`            |
| 2   | `1 / 5 / 5`                      | `-1`            |
| 3   | `3 / 2 1 3 / 1`                  | `2`             |
| 4   | `3 / 2 1 3 / 2`                  | `3`             |
| 5   | `7 / 50 30 70 20 40 60 80 / 50`  | `60`            |
| 6   | `7 / 50 30 70 20 40 60 80 / 80`  | `-1`            |
| 7   | `5 / 10 20 30 40 50 / 25`        | `30`            |
| 8   | `5 / 50 40 30 20 10 / 30`        | `40`            |
| 9   | `4 / -10 -20 0 10 / -20`         | `-10`           |
| 10  | `6 / 100 50 150 25 75 125 / 110` | `125`           |

### Complexity Analysis

- **Time Complexity:** O(H), where H is the height of the BST.
- **Space Complexity:** O(1) for an iterative implementation.

---

## Problem 4: Find Inorder Predecessor in a BST

**Difficulty:** Medium

**Topic:** Binary Search Trees

**Tags:** BST, Inorder, Searching

### Problem Statement

You are given N distinct integers that are inserted into an initially empty BST.

You are also given a value X.

Find the inorder predecessor of X.

The inorder predecessor is the greatest value in the BST that is strictly smaller than X.

If X does not exist or no smaller value exists, print `-1`.

### Input Format

- The first line contains an integer N.
- The second line contains N distinct integers in insertion order.
- The third line contains the integer X.

If N is 0, the second line is omitted.

### Output Format

Print the inorder predecessor of X.

Print `-1` if X does not exist or has no inorder predecessor.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Each value, X ≤ 10^9
- All inserted values are distinct.

### Sample Input

```text
7
50 30 70 20 40 60 80
50
```

### Sample Output

```text
40
```

### Explanation

The inorder traversal is:

`20 30 40 50 60 70 80`

The greatest value smaller than 50 is 40.

Therefore, the inorder predecessor is 40.

### Hint

Search for X while maintaining a possible predecessor.

- If X is greater than the current node, the current node may be the predecessor. Move right.
- If X is smaller, move left.
- If X is equal and a left subtree exists, find the maximum value in that left subtree.
- If X is absent, return `-1`.

### Test Cases

| No. | Input                            | Expected Output |
| --- | -------------------------------- | --------------- |
| 1   | `0 / 5`                          | `-1`            |
| 2   | `1 / 5 / 5`                      | `-1`            |
| 3   | `3 / 2 1 3 / 3`                  | `2`             |
| 4   | `3 / 2 1 3 / 2`                  | `1`             |
| 5   | `7 / 50 30 70 20 40 60 80 / 50`  | `40`            |
| 6   | `7 / 50 30 70 20 40 60 80 / 20`  | `-1`            |
| 7   | `5 / 10 20 30 40 50 / 25`        | `20`            |
| 8   | `5 / 50 40 30 20 10 / 30`        | `20`            |
| 9   | `4 / -10 -20 0 10 / 0`           | `-10`           |
| 10  | `6 / 100 50 150 25 75 125 / 110` | `100`           |

### Complexity Analysis

- **Time Complexity:** O(H), where H is the height of the BST.
- **Space Complexity:** O(1) for an iterative implementation.

---

## Problem 5: Find Kth Smallest Element in a BST

**Difficulty:** Medium

**Topic:** Binary Search Trees

**Tags:** BST, Inorder, DFS, Searching

### Problem Statement

You are given N distinct integers that are inserted into an initially empty BST.

You are also given an integer K.

Find the Kth smallest element in the BST.

K is 1-based.

If K is less than 1 or greater than the number of nodes, print `-1`.

### Input Format

- The first line contains an integer N.
- The second line contains N distinct integers in insertion order.
- The third line contains the integer K.

If N is 0, the second line is omitted.

### Output Format

Print the Kth smallest element.

Print `-1` if K is invalid.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Each value ≤ 10^9
- 1 ≤ K ≤ 10^9
- All inserted values are distinct.

### Sample Input

```text
7
50 30 70 20 40 60 80
3
```

### Sample Output

```text
40
```

### Explanation

The inorder traversal is:

`20 30 40 50 60 70 80`

The third smallest element is 40.

Therefore, the answer is 40.

### Hint

Use inorder traversal because it visits BST nodes in ascending order.

Maintain a counter while visiting nodes.

When the counter reaches K, store the current node value and stop further traversal.

### Test Cases

| No. | Input                          | Expected Output |
| --- | ------------------------------ | --------------- |
| 1   | `0 / 1`                        | `-1`            |
| 2   | `1 / 5 / 1`                    | `5`             |
| 3   | `3 / 2 1 3 / 2`                | `2`             |
| 4   | `7 / 50 30 70 20 40 60 80 / 1` | `20`            |
| 5   | `7 / 50 30 70 20 40 60 80 / 7` | `80`            |
| 6   | `5 / 10 20 30 40 50 / 3`       | `30`            |
| 7   | `5 / 50 40 30 20 10 / 4`       | `40`            |
| 8   | `4 / -10 -20 0 10 / 2`         | `-10`           |
| 9   | `6 / 100 50 150 25 75 125 / 6` | `150`           |
| 10  | `3 / 8 4 12 / 4`               | `-1`            |

### Complexity Analysis

- **Time Complexity:** O(H + K) in the usual inorder traversal implementation, because traversal stops after visiting K nodes.
- **Space Complexity:** O(H) for the recursion stack.

---

## Problem 6: Lowest Common Ancestor in a BST

**Difficulty:** Medium

**Topic:** Binary Search Trees

**Tags:** BST, Searching, Lowest Common Ancestor

### Problem Statement

You are given N distinct integers that are inserted into an initially empty BST.

You are also given two values P and Q.

Find the Lowest Common Ancestor (LCA) of P and Q.

The LCA is the lowest node in the tree that has both P and Q as descendants. A node can be a descendant of itself.

If either P or Q does not exist in the BST, print `-1`.

### Input Format

- The first line contains an integer N.
- The second line contains N distinct integers in insertion order.
- The third line contains two integers P and Q.

If N is 0, the second line is omitted.

### Output Format

Print the value of the Lowest Common Ancestor.

Print `-1` if either value does not exist.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Each value, P, Q ≤ 10^9
- All inserted values are distinct.

### Sample Input

```text
7
50 30 70 20 40 60 80
20 40
```

### Sample Output

```text
30
```

### Explanation

The paths from the root are:

- 20: `50 → 30 → 20`
- 40: `50 → 30 → 40`

The lowest node common to both paths is 30.

Therefore, the LCA is 30.

### Hint

Use the BST ordering property.

- If both P and Q are smaller than the current node, move left.
- If both are greater, move right.
- Otherwise, the current node is the LCA.

First verify that both values exist in the BST.

### Test Cases

| No. | Input                               | Expected Output |
| --- | ----------------------------------- | --------------- |
| 1   | `0 / 2 3`                           | `-1`            |
| 2   | `1 / 5 / 5 5`                       | `5`             |
| 3   | `3 / 2 1 3 / 1 3`                   | `2`             |
| 4   | `7 / 50 30 70 20 40 60 80 / 20 40`  | `30`            |
| 5   | `7 / 50 30 70 20 40 60 80 / 20 80`  | `50`            |
| 6   | `7 / 50 30 70 20 40 60 80 / 60 80`  | `70`            |
| 7   | `5 / 10 20 30 40 50 / 20 40`        | `20`            |
| 8   | `5 / 50 40 30 20 10 / 10 30`        | `30`            |
| 9   | `4 / -10 -20 0 10 / -20 10`         | `-10`           |
| 10  | `6 / 100 50 150 25 75 125 / 25 200` | `-1`            |

### Complexity Analysis

- **Time Complexity:** O(H) to find the LCA, plus O(H) to verify that both keys exist.
- **Space Complexity:** O(1) for an iterative implementation.

---

## Common Mistakes

- Deleting a node without handling all three deletion cases.
- Forgetting to reconnect the parent to the replacement child.
- Checking only immediate children while validating a BST.
- Using an incorrect range when validating a node's value.
- Returning the current node as its own successor or predecessor.
- Confusing successor with the right child instead of the smallest value in the right subtree.
- Confusing predecessor with the left child instead of the largest value in the left subtree.
- Treating K as zero-based instead of one-based.
- Continuing traversal after finding the Kth smallest element unnecessarily.
- Finding an LCA without checking whether both requested values exist.
- Assuming every BST operation takes O(log N). A skewed BST can have height O(N).

## Next Level

After completing Binary Search Trees – Medium, proceed to [Binary Search Trees – Hard](./hard.md) to practise advanced BST transformations, range queries, and optimized tree operations.
