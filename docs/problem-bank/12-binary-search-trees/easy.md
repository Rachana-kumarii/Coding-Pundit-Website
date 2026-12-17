# Binary Search Trees – Easy

## Overview

A Binary Search Tree (BST) is a binary tree that follows a specific ordering rule:

- All values in the left subtree are smaller than the node.
- All values in the right subtree are greater than the node.
- Both left and right subtrees must also follow the BST property.

Easy-level BST problems introduce searching, insertion, minimum and maximum values, and inorder traversal.

## Prerequisites

- Binary tree basics
- Node and pointer concepts
- Recursion
- Inorder traversal
- Binary tree construction
- Time and space complexity

## Common BST Convention

- All keys are distinct.
- Duplicate values are not allowed.
- An empty BST is represented by `N = 0`.
- For insertion and search problems, the input values are given in insertion order.
- Each value is inserted according to the BST property.

## Problem List

| No. | Problem Title                  | Tags                      | Time | Space | Status  |
| --- | ------------------------------ | ------------------------- | ---- | ----- | ------- |
| 1   | Insert a Node in a BST         | BST, Insertion, Recursion | O(H) | O(H)  | Pending |
| 2   | Search for an Element in a BST | BST, Searching            | O(H) | O(H)  | Pending |
| 3   | Find Minimum Element in a BST  | BST, Minimum, Traversal   | O(H) | O(1)  | Pending |
| 4   | Find Maximum Element in a BST  | BST, Maximum, Traversal   | O(H) | O(1)  | Pending |
| 5   | Inorder Traversal of a BST     | BST, DFS, Inorder         | O(N) | O(H)  | Pending |

---

## Problem 1: Insert a Node in a BST

**Difficulty:** Easy

**Topic:** Binary Search Trees

**Tags:** BST, Insertion, Recursion

### Problem Statement

You are given N distinct integers.

Insert these integers one by one into an initially empty Binary Search Tree.

After inserting all elements, insert one additional integer X.

Print the inorder traversal of the resulting BST.

### Input Format

- The first line contains an integer N.
- The second line contains N distinct integers in insertion order.
- The third line contains the integer X.

If N is 0, the second line is omitted.

### Output Format

Print the inorder traversal of the BST after inserting X.

Print the values separated by spaces.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Each value, X ≤ 10^9
- All initial values are distinct.
- X is not present among the initial values.

### Sample Input

```text
5
50 30 70 20 40
60
```

### Sample Output

```text
20 30 40 50 60 70
```

### Explanation

The initial values create a BST.

After inserting 60, it becomes the left child of 70.

The inorder traversal prints the values in ascending order.

### Hint

Start from the root.

- If X is smaller than the current node, move left.
- If X is greater than the current node, move right.
- Insert X when you find an empty position.

### Test Cases

| No. | Input                            | Expected Output            |
| --- | -------------------------------- | -------------------------- |
| 1   | `0 / 10`                         | `10`                       |
| 2   | `1 / 5 / 3`                      | `3 5`                      |
| 3   | `1 / 5 / 8`                      | `5 8`                      |
| 4   | `5 / 50 30 70 20 40 / 60`        | `20 30 40 50 60 70`        |
| 5   | `5 / 10 20 30 40 50 / 25`        | `10 20 25 30 40 50`        |
| 6   | `5 / 50 40 30 20 10 / 35`        | `10 20 30 35 40 50`        |
| 7   | `6 / 40 20 60 10 30 50 / 70`     | `10 20 30 40 50 60 70`     |
| 8   | `4 / -10 -20 0 10 / -15`         | `-20 -15 -10 0 10`         |
| 9   | `6 / 100 50 150 25 75 125 / 110` | `25 50 75 100 110 125 150` |
| 10  | `3 / 8 4 12 / 6`                 | `4 6 8 12`                 |

### Complexity Analysis

- **Time Complexity:** O(H) for insertion, where H is the height of the BST.
- **Space Complexity:** O(H) for a recursive implementation.

---

## Problem 2: Search for an Element in a BST

**Difficulty:** Easy

**Topic:** Binary Search Trees

**Tags:** BST, Searching, Recursion

### Problem Statement

You are given N distinct integers that are inserted into an initially empty BST.

After constructing the BST, you are given a value X.

Determine whether X exists in the BST.

### Input Format

- The first line contains an integer N.
- The second line contains N distinct integers in insertion order.
- The third line contains the integer X.

If N is 0, the second line is omitted.

### Output Format

Print `FOUND` if X exists in the BST.

Otherwise, print `NOT FOUND`.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Each value, X ≤ 10^9
- All inserted values are distinct.

### Sample Input

```text
5
50 30 70 20 40
40
```

### Sample Output

```text
FOUND
```

### Explanation

The value 40 exists in the left subtree of 50.

Therefore, the output is `FOUND`.

### Hint

Compare X with the current node:

- If X equals the current node, the element is found.
- If X is smaller, search the left subtree.
- If X is greater, search the right subtree.
- If you reach NULL, the element does not exist.

### Test Cases

| No. | Input                            | Expected Output |
| --- | -------------------------------- | --------------- |
| 1   | `0 / 5`                          | `NOT FOUND`     |
| 2   | `1 / 5 / 5`                      | `FOUND`         |
| 3   | `1 / 5 / 3`                      | `NOT FOUND`     |
| 4   | `5 / 50 30 70 20 40 / 70`        | `FOUND`         |
| 5   | `5 / 10 20 30 40 50 / 25`        | `NOT FOUND`     |
| 6   | `5 / 50 40 30 20 10 / 10`        | `FOUND`         |
| 7   | `6 / 40 20 60 10 30 50 / 30`     | `FOUND`         |
| 8   | `4 / -10 -20 0 10 / -15`         | `NOT FOUND`     |
| 9   | `6 / 100 50 150 25 75 125 / 125` | `FOUND`         |
| 10  | `3 / 8 4 12 / 6`                 | `NOT FOUND`     |

### Complexity Analysis

- **Time Complexity:** O(H), where H is the height of the BST.
- **Space Complexity:** O(H) for recursive search or O(1) for iterative search.

---

## Problem 3: Find Minimum Element in a BST

**Difficulty:** Easy

**Topic:** Binary Search Trees

**Tags:** BST, Minimum, Traversal

### Problem Statement

You are given N distinct integers that are inserted into an initially empty BST.

Find the minimum element in the BST.

If the BST is empty, print `EMPTY`.

### Input Format

- The first line contains an integer N.
- The second line contains N distinct integers in insertion order.

If N is 0, the second line is omitted.

### Output Format

Print the minimum element.

Print `EMPTY` if the BST is empty.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Each value ≤ 10^9
- All inserted values are distinct.

### Sample Input

```text
6
50 30 70 20 40 60
```

### Sample Output

```text
20
```

### Explanation

In a BST, the minimum value is present at the leftmost node.

Starting from 50, move left until there is no left child.

The leftmost node contains 20.

### Hint

Start from the root and repeatedly move to the left child.

The last node reached is the minimum element.

### Test Cases

| No. | Input                      | Expected Output |
| --- | -------------------------- | --------------- |
| 1   | `0`                        | `EMPTY`         |
| 2   | `1 / 5`                    | `5`             |
| 3   | `5 / 50 30 70 20 40`       | `20`            |
| 4   | `5 / 10 20 30 40 50`       | `10`            |
| 5   | `5 / 50 40 30 20 10`       | `10`            |
| 6   | `6 / 40 20 60 10 30 50`    | `10`            |
| 7   | `4 / -10 -20 0 10`         | `-20`           |
| 8   | `6 / 100 50 150 25 75 125` | `25`            |
| 9   | `3 / 8 4 12`               | `4`             |
| 10  | `7 / 35 15 55 5 25 45 65`  | `5`             |

### Complexity Analysis

- **Time Complexity:** O(H), because the algorithm follows only the leftmost path.
- **Space Complexity:** O(1) for an iterative implementation.

---

## Problem 4: Find Maximum Element in a BST

**Difficulty:** Easy

**Topic:** Binary Search Trees

**Tags:** BST, Maximum, Traversal

### Problem Statement

You are given N distinct integers that are inserted into an initially empty BST.

Find the maximum element in the BST.

If the BST is empty, print `EMPTY`.

### Input Format

- The first line contains an integer N.
- The second line contains N distinct integers in insertion order.

If N is 0, the second line is omitted.

### Output Format

Print the maximum element.

Print `EMPTY` if the BST is empty.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Each value ≤ 10^9
- All inserted values are distinct.

### Sample Input

```text
6
50 30 70 20 40 60
```

### Sample Output

```text
70
```

### Explanation

In a BST, the maximum value is present at the rightmost node.

Starting from 50, move right until there is no right child.

The rightmost node contains 70.

### Hint

Start from the root and repeatedly move to the right child.

The last node reached is the maximum element.

### Test Cases

| No. | Input                      | Expected Output |
| --- | -------------------------- | --------------- |
| 1   | `0`                        | `EMPTY`         |
| 2   | `1 / 5`                    | `5`             |
| 3   | `5 / 50 30 70 20 40`       | `70`            |
| 4   | `5 / 10 20 30 40 50`       | `50`            |
| 5   | `5 / 50 40 30 20 10`       | `50`            |
| 6   | `6 / 40 20 60 10 30 50`    | `60`            |
| 7   | `4 / -10 -20 0 10`         | `10`            |
| 8   | `6 / 100 50 150 25 75 125` | `150`           |
| 9   | `3 / 8 4 12`               | `12`            |
| 10  | `7 / 35 15 55 5 25 45 65`  | `65`            |

### Complexity Analysis

- **Time Complexity:** O(H), because the algorithm follows only the rightmost path.
- **Space Complexity:** O(1) for an iterative implementation.

---

## Problem 5: Inorder Traversal of a BST

**Difficulty:** Easy

**Topic:** Binary Search Trees

**Tags:** BST, DFS, Inorder Traversal

### Problem Statement

You are given N distinct integers that are inserted into an initially empty BST.

Print the inorder traversal of the BST.

Inorder traversal visits:

1. Left subtree
2. Root node
3. Right subtree

The inorder traversal of a BST prints its values in ascending order.

### Input Format

- The first line contains an integer N.
- The second line contains N distinct integers in insertion order.

If N is 0, the second line is omitted.

### Output Format

Print the inorder traversal separated by spaces.

Print `EMPTY` if the BST is empty.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Each value ≤ 10^9
- All inserted values are distinct.

### Sample Input

```text
6
50 30 70 20 40 60
```

### Sample Output

```text
20 30 40 50 60 70
```

### Explanation

Inorder traversal visits the left subtree first, then the root, and finally the right subtree.

Since the given tree is a BST, the traversal produces the elements in ascending order.

### Hint

Use recursion:

1. Traverse the left subtree.
2. Print the current node.
3. Traverse the right subtree.

### Test Cases

| No. | Input                      | Expected Output        |
| --- | -------------------------- | ---------------------- |
| 1   | `0`                        | `EMPTY`                |
| 2   | `1 / 5`                    | `5`                    |
| 3   | `3 / 2 1 3`                | `1 2 3`                |
| 4   | `5 / 50 30 70 20 40`       | `20 30 40 50 70`       |
| 5   | `5 / 10 20 30 40 50`       | `10 20 30 40 50`       |
| 6   | `5 / 50 40 30 20 10`       | `10 20 30 40 50`       |
| 7   | `6 / 40 20 60 10 30 50`    | `10 20 30 40 50 60`    |
| 8   | `4 / -10 -20 0 10`         | `-20 -10 0 10`         |
| 9   | `6 / 100 50 150 25 75 125` | `25 50 75 100 125 150` |
| 10  | `7 / 35 15 55 5 25 45 65`  | `5 15 25 35 45 55 65`  |

### Complexity Analysis

- **Time Complexity:** O(N), because every node is visited once.
- **Space Complexity:** O(H) for the recursive call stack.

---

## Common Mistakes

- Placing smaller values in the right subtree.
- Placing larger values in the left subtree.
- Forgetting that every subtree must also satisfy the BST property.
- Searching both subtrees unnecessarily.
- Moving right when searching for the minimum.
- Moving left when searching for the maximum.
- Confusing inorder traversal with preorder or postorder traversal.
- Forgetting to handle an empty BST.
- Ignoring negative values.
- Assuming every BST has height O(log N). A BST can become skewed and have height O(N).

## Next Level

After completing Binary Search Trees – Easy, proceed to [Binary Search Trees – Medium](./medium.md) to practise deletion, validation, successor, predecessor, and other BST operations.
