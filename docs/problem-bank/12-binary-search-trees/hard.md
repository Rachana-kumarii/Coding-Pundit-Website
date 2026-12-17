# Binary Search Trees – Hard

## Overview

Hard-level Binary Search Tree problems focus on advanced tree manipulation, efficient searching, and maintaining BST properties during complex operations.

These problems introduce merging BSTs, recovering swapped nodes, constructing balanced BSTs, finding pairs with a target sum, and counting BSTs with unique structures.

## Prerequisites

- Completed Binary Search Trees – Easy and Medium
- BST insertion and deletion
- Inorder traversal
- Tree rotations and balancing concepts
- DFS and recursion
- Two-pointer technique
- Dynamic programming
- Hash maps and stacks
- Time and space complexity

## Common BST Convention

- All keys are distinct unless a problem explicitly states otherwise.
- Duplicate values are not allowed.
- An empty BST is represented by `N = 0`.
- For construction problems, values are inserted in the given order unless another construction method is specified.
- For problems using level-order serialization, `-1` represents NULL and cannot be used as an actual node value.
- Every operation must preserve the BST property whenever the problem requires a valid BST.

## Problem List

| No. | Problem Title                              | Tags                                     | Time     | Space    | Status  |
| --- | ------------------------------------------ | ---------------------------------------- | -------- | -------- | ------- |
| 1   | Recover a BST with Two Swapped Nodes       | BST, Inorder, Tree Repair                | O(N)     | O(H)     | Pending |
| 2   | Merge Two BSTs into a Balanced BST         | BST, Merge, Sorting                      | O(N + M) | O(N + M) | Pending |
| 3   | Convert a Sorted Array into a Balanced BST | BST, Divide and Conquer                  | O(N)     | O(N)     | Pending |
| 4   | Find a Pair with a Given Sum in a BST      | BST, Two Pointers, Stack                 | O(N)     | O(H)     | Pending |
| 5   | Count Unique Binary Search Trees           | BST, Dynamic Programming, Catalan Number | O(N²)    | O(N)     | Pending |

---

## Problem 1: Recover a BST with Two Swapped Nodes

**Difficulty:** Hard

**Topic:** Binary Search Trees

**Tags:** BST, Inorder Traversal, Tree Repair, DFS

### Problem Statement

You are given a Binary Search Tree in which the values of exactly two nodes have been swapped accidentally.

The tree structure remains unchanged, but the BST property is violated.

Identify the two incorrect values and swap them back to restore the BST.

Print the inorder traversal of the corrected BST.

You must restore the original BST without changing its structure.

### Input Format

- The first line contains an integer N.
- The second line contains N values in level-order serialization.
- `-1` represents NULL.
- Trailing NULL entries may be omitted.
- If N is 0, the tree is empty.

### Output Format

Print the inorder traversal of the corrected BST.

Print `EMPTY` if the tree is empty.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Node value ≤ 10^9
- `-1` is reserved for NULL.
- All node values are distinct.
- Exactly two node values are swapped in an otherwise valid BST.

### Sample Input

```text
7
10 5 15 2 20 12 18
```

### Sample Output

```text
2 5 10 12 15 18 20
```

### Explanation

The correct BST inorder traversal should be sorted.

The values 12 and 20 have been swapped.

After identifying and exchanging these values, the inorder traversal becomes:

`2 5 10 12 15 18 20`

### Hint

Use inorder traversal.

A valid BST produces an increasing inorder sequence.

During traversal:

1. Compare the current node with the previously visited node.
2. If the current value is smaller, an incorrect ordering is found.
3. Store the first incorrect previous node.
4. Update the second incorrect node whenever another violation is found.
5. Swap the stored node values after traversal.

There can be one or two ordering violations depending on the positions of the swapped nodes.

### Test Cases

| No. | Input                      | Expected Output        |
| --- | -------------------------- | ---------------------- |
| 1   | `0`                        | `EMPTY`                |
| 2   | `1 / 5`                    | `5`                    |
| 3   | `3 / 2 3 1`                | `1 2 3`                |
| 4   | `7 / 10 5 15 2 20 12 18`   | `2 5 10 12 15 18 20`   |
| 5   | `7 / 10 15 5 2 7 12 20`    | `2 5 7 10 12 15 20`    |
| 6   | `7 / 10 5 15 20 7 12 18`   | `5 7 10 12 15 18 20`   |
| 7   | `7 / 10 5 15 2 7 12 20`    | `2 5 7 10 12 15 20`    |
| 8   | `7 / 40 20 60 10 50 30 70` | `10 20 30 40 50 60 70` |
| 9   | `7 / 25 10 40 5 30 20 50`  | `5 10 20 25 30 40 50`  |
| 10  | `7 / 50 30 70 20 60 40 80` | `20 30 40 50 60 70 80` |

### Complexity Analysis

- **Time Complexity:** O(N), because every node is visited once.
- **Space Complexity:** O(H) for the recursion stack.

---

## Problem 2: Merge Two BSTs into a Balanced BST

**Difficulty:** Hard

**Topic:** Binary Search Trees

**Tags:** BST, Merge, Inorder Traversal, Sorting

### Problem Statement

You are given two Binary Search Trees containing distinct values.

Merge both trees into one balanced BST containing all values from both trees.

The resulting BST must satisfy:

- Every value from both original trees appears exactly once.
- The inorder traversal is in strictly increasing order.
- The height of the resulting tree is minimized among BSTs formed from the merged values.

Print the inorder traversal of the resulting BST.

### Input Format

- The first line contains two integers N and M.
- The second line contains N distinct integers representing insertion order for the first BST.
- The third line contains M distinct integers representing insertion order for the second BST.

If N or M is 0, the corresponding value line is omitted.

The two trees have no common values.

### Output Format

Print the inorder traversal of the merged BST in ascending order.

Print `EMPTY` if both trees are empty.

### Constraints

- 0 ≤ N, M ≤ 10^5
- 1 ≤ N + M ≤ 2 × 10^5, unless both are zero.
- -10^9 ≤ Every value ≤ 10^9
- All values are distinct across both trees.

### Sample Input

```text
4 3
5 3 7 2
6 1 8
```

### Sample Output

```text
1 2 3 5 6 7 8
```

### Explanation

The first BST contains:

`2 3 5 7`

The second BST contains:

`1 6 8`

Merging both sorted sequences produces:

`1 2 3 5 6 7 8`

A balanced BST can be constructed from this sorted sequence by repeatedly selecting the middle element.

### Hint

Use inorder traversal on both BSTs.

1. Generate the sorted sequence from the first tree.
2. Generate the sorted sequence from the second tree.
3. Merge the two sorted sequences.
4. Construct a balanced BST by choosing the middle element as the root.
5. Recursively construct the left and right subtrees.

### Test Cases

| No. | Input                              | Expected Output            |
| --- | ---------------------------------- | -------------------------- |
| 1   | `0 0`                              | `EMPTY`                    |
| 2   | `1 0 / 5`                          | `5`                        |
| 3   | `0 1 / 7`                          | `7`                        |
| 4   | `2 2 / 2 4 / 1 3`                  | `1 2 3 4`                  |
| 5   | `3 3 / 10 5 15 / 20 18 25`         | `5 10 15 18 20 25`         |
| 6   | `4 3 / 5 3 7 2 / 6 1 8`            | `1 2 3 5 6 7 8`            |
| 7   | `3 4 / -10 -20 0 / -5 5 10 15`     | `-20 -10 -5 0 5 10 15`     |
| 8   | `5 2 / 50 30 70 20 40 / 60 80`     | `20 30 40 50 60 70 80`     |
| 9   | `2 5 / 100 50 / 25 75 125 150 175` | `25 50 75 100 125 150 175` |
| 10  | `4 4 / 40 20 60 10 / 30 50 70 80`  | `10 20 30 40 50 60 70 80`  |

### Complexity Analysis

Let N and M be the number of nodes in the two trees.

- **Time Complexity:** O(N + M), for inorder traversals, merging, and balanced tree construction.
- **Space Complexity:** O(N + M), for the sorted sequences and resulting tree.

---

## Problem 3: Convert a Sorted Array into a Balanced BST

**Difficulty:** Hard

**Topic:** Binary Search Trees

**Tags:** BST, Divide and Conquer, Recursion, Balanced Tree

### Problem Statement

You are given a sorted array containing N distinct integers.

Construct a height-balanced Binary Search Tree using all array elements.

A height-balanced BST is a BST in which the heights of the left and right subtrees of every node differ by at most 1.

To construct the tree:

- Select the middle element as the root.
- Recursively construct the left subtree from the left half.
- Recursively construct the right subtree from the right half.

For an even-sized range, select the lower middle element.

Print the level-order traversal of the constructed BST.

Do not print trailing NULL markers.

### Input Format

- The first line contains an integer N.
- The second line contains N distinct integers in strictly increasing order.

If N is 0, the second line is omitted.

### Output Format

Print the level-order traversal separated by spaces.

Print `EMPTY` if N is 0.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Each value ≤ 10^9
- All array elements are distinct.
- The input array is strictly increasing.

### Sample Input

```text
7
1 2 3 4 5 6 7
```

### Sample Output

```text
4 2 6 1 3 5 7
```

### Explanation

The middle element is 4, so it becomes the root.

The left half is:

`1 2 3`

Its middle element, 2, becomes the left child.

The right half is:

`5 6 7`

Its middle element, 6, becomes the right child.

The resulting tree is balanced, and its level-order traversal is:

`4 2 6 1 3 5 7`

### Hint

Use divide and conquer.

Maintain the left and right indices of the current array range.

For each range:

1. Find the lower middle index.
2. Create a node using that element.
3. Recursively construct the left subtree.
4. Recursively construct the right subtree.

Use a queue to print the resulting tree in level order.

### Test Cases

| No. | Input                            | Expected Output              |
| --- | -------------------------------- | ---------------------------- |
| 1   | `0`                              | `EMPTY`                      |
| 2   | `1 / 5`                          | `5`                          |
| 3   | `3 / 1 2 3`                      | `2 1 3`                      |
| 4   | `4 / 1 2 3 4`                    | `2 1 3 4`                    |
| 5   | `5 / 1 2 3 4 5`                  | `3 1 4 2 5`                  |
| 6   | `7 / 1 2 3 4 5 6 7`              | `4 2 6 1 3 5 7`              |
| 7   | `3 / -10 0 10`                   | `0 -10 10`                   |
| 8   | `6 / 10 20 30 40 50 60`          | `30 10 50 20 40 60`          |
| 9   | `8 / 1 2 3 4 5 6 7 8`            | `4 2 6 1 3 5 7 8`            |
| 10  | `9 / 10 20 30 40 50 60 70 80 90` | `50 20 70 10 30 60 80 40 90` |

### Complexity Analysis

- **Time Complexity:** O(N), because every array element becomes exactly one tree node.
- **Space Complexity:** O(N), for the constructed tree and recursion stack.

---

## Problem 4: Find a Pair with a Given Sum in a BST

**Difficulty:** Hard

**Topic:** Binary Search Trees

**Tags:** BST, Two Pointers, Inorder Traversal, Stack

### Problem Statement

You are given N distinct integers that are inserted into an initially empty BST.

You are also given an integer target S.

Determine whether there are two different nodes in the BST whose values add up exactly to S.

Each node can be used only once.

Print `YES` if such a pair exists.

Otherwise, print `NO`.

### Input Format

- The first line contains an integer N.
- The second line contains N distinct integers in insertion order.
- The third line contains the integer S.

If N is 0, the second line is omitted.

### Output Format

Print `YES` if two different nodes have a sum equal to S.

Otherwise, print `NO`.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Each value ≤ 10^9
- -2 × 10^9 ≤ S ≤ 2 × 10^9
- All inserted values are distinct.

### Sample Input

```text
7
50 30 70 20 40 60 80
100
```

### Sample Output

```text
YES
```

### Explanation

The BST contains the values:

`20 30 40 50 60 70 80`

The pair 20 and 80 has sum:

20 + 80 = 100

Therefore, the answer is `YES`.

### Hint

Use two iterators over the BST.

- One iterator generates values in ascending order.
- The other generates values in descending order.
- Compare the sum of the two current values with the target.
- If the sum is smaller, move the ascending iterator forward.
- If the sum is greater, move the descending iterator backward.
- Stop when both iterators meet or cross.

This avoids creating a separate sorted array.

### Test Cases

| No. | Input                            | Expected Output |
| --- | -------------------------------- | --------------- |
| 1   | `0 / 5`                          | `NO`            |
| 2   | `1 / 5 / 10`                     | `NO`            |
| 3   | `3 / 2 1 3 / 5`                  | `YES`           |
| 4   | `3 / 2 1 3 / 4`                  | `YES`           |
| 5   | `7 / 50 30 70 20 40 60 80 / 100` | `YES`           |
| 6   | `7 / 50 30 70 20 40 60 80 / 150` | `YES`           |
| 7   | `5 / 10 20 30 40 50 / 60`        | `YES`           |
| 8   | `5 / -10 -20 0 10 5 / -15`       | `YES`           |
| 9   | `6 / 100 50 150 25 75 125 / 175` | `YES`           |
| 10  | `5 / 8 4 12 2 6 / 20`            | `YES`           |

### Complexity Analysis

- **Time Complexity:** O(N), because each iterator visits nodes at most once.
- **Space Complexity:** O(H), for the two traversal stacks.

---

## Problem 5: Count Unique Binary Search Trees

**Difficulty:** Hard

**Topic:** Binary Search Trees

**Tags:** BST, Dynamic Programming, Catalan Number

### Problem Statement

You are given an integer N representing the number of distinct keys from 1 to N.

Find the total number of structurally unique Binary Search Trees that can be constructed using all N keys exactly once.

Two BSTs are considered structurally different if their node arrangements differ.

For N = 0, there is exactly one possible empty BST.

### Input Format

The first line contains an integer N.

### Output Format

Print the total number of structurally unique BSTs that can be constructed.

### Constraints

- 0 ≤ N ≤ 19

### Sample Input

```text
3
```

### Sample Output

```text
5
```

### Explanation

For three distinct keys, the possible BST structures are:

- Root 1 with a right subtree containing 2 and 3.
- Root 1 with a right subtree rooted at 3.
- Root 2 with left child 1 and right child 3.
- Root 3 with a left subtree rooted at 1.
- Root 3 with a left subtree containing 1 and 2.

Therefore, the total number of unique BSTs is 5.

### Hint

Use dynamic programming.

Let `dp[i]` represent the number of structurally unique BSTs that can be formed using i distinct keys.

For every possible root:

1. Count the possible left subtrees.
2. Count the possible right subtrees.
3. Multiply these two counts.
4. Add the result to `dp[i]`.

The recurrence is:

\[
dp[i] = \sum_{j=1}^{i} dp[j-1] \times dp[i-j]
\]

Base case:

\[
dp[0] = 1
\]

### Test Cases

| No. | Input | Expected Output |
| --- | ----- | --------------- |
| 1   | `0`   | `1`             |
| 2   | `1`   | `1`             |
| 3   | `2`   | `2`             |
| 4   | `3`   | `5`             |
| 5   | `4`   | `14`            |
| 6   | `5`   | `42`            |
| 7   | `6`   | `132`           |
| 8   | `7`   | `429`           |
| 9   | `8`   | `1430`          |
| 10  | `10`  | `16796`         |

### Complexity Analysis

- **Time Complexity:** O(N²), because each DP state considers all possible roots.
- **Space Complexity:** O(N), for the DP array.

---

## Common Mistakes

- Assuming the inorder traversal of an invalid BST is always sorted.
- Forgetting to identify both swapped nodes when recovering a BST.
- Modifying the tree structure when only node values should be exchanged.
- Merging two BSTs without preserving sorted order.
- Constructing a skewed tree instead of a balanced tree from a sorted array.
- Using the same node twice while finding a pair with a target sum.
- Moving both BST iterators in the same direction.
- Forgetting that N = 0 has one unique empty BST structure.
- Using an incorrect base case in the Catalan number recurrence.
- Ignoring integer overflow when counting unique BSTs.
- Assuming every BST operation takes O(log N), even when the tree is skewed.

## Next Level

After completing Binary Search Trees – Hard, proceed to [Heaps – Easy](../13-heaps/easy.md) to learn heap construction, insertion, deletion, and priority-based operations.
