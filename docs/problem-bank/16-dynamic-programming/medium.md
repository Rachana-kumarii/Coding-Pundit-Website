# Dynamic Programming – Medium

## Overview

Medium-level Dynamic Programming problems focus on solving optimization and counting problems using previously calculated subproblems.

At this level, you will learn to work with:

- One-dimensional and two-dimensional DP
- 0/1 Knapsack
- Longest Common Subsequence
- Longest Increasing Subsequence
- Grid-based Dynamic Programming
- State transitions and recurrence relations

These problems help develop the ability to identify DP states, define transitions, and optimize time and space complexity.

## Prerequisites

- Completed Dynamic Programming – Easy
- Arrays and strings
- Recursion and backtracking basics
- Memoization and tabulation
- Two-dimensional arrays
- Basic understanding of subsequences
- Time and space complexity

## Common Convention

- Array indices start from 0.
- Strings are case-sensitive.
- A subsequence maintains the original relative order of elements but does not need to be contiguous.
- Use 64-bit integers for large sums.
- In test case notation, `/` separates consecutive input lines.
- For grid problems, rows are numbered from top to bottom and columns from left to right.
- Each problem defines its own rules for empty inputs and modulo operations.

## Problem List

| No. | Problem Title                  | Tags                      | Time       | Space    | Status  |
| --- | ------------------------------ | ------------------------- | ---------- | -------- | ------- |
| 1   | 0/1 Knapsack                   | DP, Arrays, Optimization  | O(N × W)   | O(W)     | Pending |
| 2   | Longest Common Subsequence     | DP, Strings, 2D DP        | O(N × M)   | O(N × M) | Pending |
| 3   | Longest Increasing Subsequence | DP, Binary Search, Arrays | O(N log N) | O(N)     | Pending |
| 4   | Unique Paths in a Grid         | DP, 2D DP, Grid           | O(M × N)   | O(N)     | Pending |
| 5   | Minimum Path Sum               | DP, 2D DP, Grid           | O(M × N)   | O(N)     | Pending |

---

## Problem 1: 0/1 Knapsack

**Difficulty:** Medium

**Topic:** Dynamic Programming

**Tags:** DP, Arrays, 0/1 Knapsack, Optimization

### Problem Statement

You are given N items. Each item has:

- A weight.
- A value.

You also have a knapsack with a maximum weight capacity W.

Your task is to select items such that:

1. The total weight does not exceed W.
2. Each item can be selected at most once.
3. The total value of selected items is maximized.

Find the maximum possible total value.

You cannot divide an item into smaller parts.

You may also choose not to select any item.

### Input Format

- The first line contains two integers N and W.
- The second line contains N integers representing the weights of the items.
- The third line contains N integers representing the values of the items.

### Output Format

Print one integer representing the maximum possible total value.

### Constraints

- 0 ≤ N ≤ 1000
- 0 ≤ W ≤ 10000
- 1 ≤ weight[i] ≤ 10^5
- 0 ≤ value[i] ≤ 10^9
- The answer fits in a signed 64-bit integer.

### Sample Input

```text
3 4
1 2 3
10 15 40
```

### Sample Output

```text
50
```

### Explanation

The knapsack capacity is 4.

The available items are:

| Item | Weight | Value |
| ---- | -----: | ----: |
| 1    |      1 |    10 |
| 2    |      2 |    15 |
| 3    |      3 |    40 |

The optimal selection is:

- Item 1: Weight 1, Value 10
- Item 3: Weight 3, Value 40

Total weight = 1 + 3 = 4.

Total value = 10 + 40 = 50.

However, selecting items 2 and 3 would exceed the capacity.

The maximum possible value is **50**.

### Hint

Define `dp[w]` as the maximum value achievable with a knapsack capacity of w.

For each item, update capacities from W down to the item's weight.

The backward iteration ensures that an item is not selected more than once.

### Test Cases

| No. | Input                              | Expected Output |
| --- | ---------------------------------- | --------------- |
| 1   | `0 10 / /`                         | `0`             |
| 2   | `1 5 / 3 / 10`                     | `10`            |
| 3   | `1 2 / 3 / 10`                     | `0`             |
| 4   | `3 4 / 1 2 3 / 10 15 40`           | `50`            |
| 5   | `4 5 / 2 3 4 5 / 3 4 5 6`          | `7`             |
| 6   | `4 8 / 2 3 4 5 / 3 4 5 8`          | `12`            |
| 7   | `5 10 / 2 3 5 7 1 / 10 5 15 20 3`  | `33`            |
| 8   | `3 0 / 1 2 3 / 10 20 30`           | `0`             |
| 9   | `4 7 / 1 3 4 5 / 1 4 5 7`          | `9`             |
| 10  | `5 10 / 6 3 4 2 5 / 30 14 16 9 25` | `48`            |

### Complexity Analysis

- **Time Complexity:** O(N × W), because every item is considered for each possible capacity.
- **Space Complexity:** O(W), using a one-dimensional DP array.

---

## Problem 2: Longest Common Subsequence

**Difficulty:** Medium

**Topic:** Dynamic Programming

**Tags:** DP, Strings, 2D DP, Subsequences

### Problem Statement

You are given two strings S1 and S2.

A subsequence is a sequence of characters obtained by deleting zero or more characters without changing the relative order of the remaining characters.

Your task is to find the length of the Longest Common Subsequence (LCS) present in both strings.

The common subsequence does not need to be contiguous.

### Input Format

- The first line contains string S1.
- The second line contains string S2.

Both strings contain only lowercase English letters.

### Output Format

Print one integer representing the length of the longest common subsequence.

### Constraints

- 1 ≤ length(S1), length(S2) ≤ 1000
- Both strings contain only lowercase English letters.

### Sample Input

```text
abcde
ace
```

### Sample Output

```text
3
```

### Explanation

The longest common subsequence is:

`ace`

It appears in both strings in the same relative order.

Therefore, the length of the LCS is 3.

### Hint

Create a two-dimensional DP table.

Let `dp[i][j]` represent the length of the LCS of the first i characters of S1 and the first j characters of S2.

- If the current characters match, add 1 to the diagonal previous state.
- Otherwise, take the maximum of the state above and the state to the left.

### Test Cases

| No. | Input                  | Expected Output |
| --- | ---------------------- | --------------- |
| 1   | `abc / abc`            | `3`             |
| 2   | `abc / def`            | `0`             |
| 3   | `abcde / ace`          | `3`             |
| 4   | `abc / ac`             | `2`             |
| 5   | `AGGTAB / GXTXAYB`     | `4`             |
| 6   | `aaaa / aa`            | `2`             |
| 7   | `abcdgh / aedfhr`      | `3`             |
| 8   | `abcbdab / bdcaba`     | `4`             |
| 9   | `programming / gaming` | `6`             |
| 10  | `abcdefghij / acegik`  | `5`             |

### Complexity Analysis

Let N and M be the lengths of the two strings.

- **Time Complexity:** O(N × M), because every pair of positions is processed once.
- **Space Complexity:** O(N × M), using a two-dimensional DP table.

---

## Problem 3: Longest Increasing Subsequence

**Difficulty:** Medium

**Topic:** Dynamic Programming

**Tags:** DP, Arrays, Binary Search, Subsequence

### Problem Statement

You are given an array of N integers.

Your task is to find the length of the Longest Increasing Subsequence (LIS).

An increasing subsequence is a sequence in which every element is strictly greater than the previous element.

The selected elements must maintain their original relative order, but they do not need to be contiguous.

For example:

Array: `[10, 9, 2, 5, 3, 7, 101, 18]`

One longest increasing subsequence is:

`[2, 3, 7, 18]`

Its length is 4.

Find the length of the longest strictly increasing subsequence.

### Input Format

- The first line contains an integer N.
- The second line contains N integers representing the array.

If N is 0, the second line is empty.

### Output Format

Print one integer representing the length of the longest increasing subsequence.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ arr[i] ≤ 10^9

### Sample Input

```text
8
10 9 2 5 3 7 101 18
```

### Sample Output

```text
4
```

### Explanation

One longest increasing subsequence is:

`2 3 7 18`

The elements are strictly increasing and appear in the same order as the original array.

Therefore, the LIS length is 4.

### Hint

An efficient solution can use a temporary array called `tails`.

For each element:

1. Find the first position in `tails` containing a value greater than or equal to the current element.
2. Replace that value with the current element.
3. If no such position exists, append the current element.

Use binary search to find the position efficiently.

The length of `tails` gives the LIS length.

### Test Cases

| No. | Input                     | Expected Output |
| --- | ------------------------- | --------------- |
| 1   | `0 /`                     | `0`             |
| 2   | `1 / 5`                   | `1`             |
| 3   | `5 / 1 2 3 4 5`           | `5`             |
| 4   | `5 / 5 4 3 2 1`           | `1`             |
| 5   | `8 / 10 9 2 5 3 7 101 18` | `4`             |
| 6   | `6 / 2 2 2 2 2 2`         | `1`             |
| 7   | `7 / 3 10 2 1 20 4 6`     | `3`             |
| 8   | `6 / -5 -2 -3 0 4 1`      | `4`             |
| 9   | `7 / 1 3 5 4 7 6 8`       | `5`             |
| 10  | `8 / 4 10 4 3 8 9 10 11`  | `5`             |

### Complexity Analysis

- **Time Complexity:** O(N log N), because each element is processed using binary search.
- **Space Complexity:** O(N), for storing the tails array.

---

## Problem 4: Unique Paths in a Grid

**Difficulty:** Medium

**Topic:** Dynamic Programming

**Tags:** DP, 2D DP, Grid, Path Counting

### Problem Statement

You are given a grid containing M rows and N columns.

You start at the top-left cell `(0, 0)` and need to reach the bottom-right cell `(M-1, N-1)`.

You can move only:

- One cell to the right.
- One cell downward.

Your task is to find the total number of distinct paths from the starting cell to the destination.

All cells are available for movement. There are no blocked cells.

Since the answer can become large, print it modulo:

`1000000007`

### Input Format

A single line containing two integers M and N.

### Output Format

Print the number of distinct paths modulo 1000000007.

### Constraints

- 1 ≤ M, N ≤ 1000
- Use modulo 1000000007 during calculations.

### Sample Input

```text
3 3
```

### Sample Output

```text
6
```

### Explanation

There are six distinct paths from the top-left corner to the bottom-right corner.

Every valid path requires:

- 2 downward moves.
- 2 rightward moves.

The different arrangements of these moves produce 6 unique paths.

Therefore, the answer is 6.

### Hint

Define `dp[i][j]` as the number of ways to reach cell `(i, j)`.

You can reach a cell only from:

- The cell directly above it.
- The cell directly to its left.

Therefore:

`dp[i][j] = dp[i-1][j] + dp[i][j-1]`

Use a one-dimensional DP array to reduce space.

### Test Cases

| No. | Input   | Expected Output |
| --- | ------- | --------------- |
| 1   | `1 1`   | `1`             |
| 2   | `1 5`   | `1`             |
| 3   | `5 1`   | `1`             |
| 4   | `2 2`   | `2`             |
| 5   | `3 3`   | `6`             |
| 6   | `3 7`   | `28`            |
| 7   | `4 4`   | `20`            |
| 8   | `5 5`   | `70`            |
| 9   | `10 10` | `48620`         |
| 10  | `20 20` | `345263555`     |

### Complexity Analysis

- **Time Complexity:** O(M × N), because each cell is processed once.
- **Space Complexity:** O(N), using a one-dimensional DP array.

---

## Problem 5: Minimum Path Sum

**Difficulty:** Medium

**Topic:** Dynamic Programming

**Tags:** DP, 2D DP, Grid, Optimization

### Problem Statement

You are given a grid containing M rows and N columns.

Each cell contains a non-negative integer representing its cost.

You start at the top-left cell `(0, 0)` and need to reach the bottom-right cell `(M-1, N-1)`.

You can move only:

- One cell to the right.
- One cell downward.

The total path cost is the sum of the values of all cells visited, including the starting and destination cells.

Your task is to find the minimum possible path cost.

### Input Format

- The first line contains two integers M and N.
- The next M lines contain N integers each, representing the grid.

### Output Format

Print one integer representing the minimum path cost.

### Constraints

- 1 ≤ M, N ≤ 500
- 0 ≤ grid[i][j] ≤ 10^6
- The minimum path sum fits in a signed 64-bit integer.

### Sample Input

```text
3 3
1 3 1
1 5 1
4 2 1
```

### Sample Output

```text
7
```

### Explanation

The minimum-cost path is:

`1 → 3 → 1 → 1 → 1`

The path moves right, right, down, down.

Total cost:

`1 + 3 + 1 + 1 + 1 = 7`

Therefore, the minimum path sum is 7.

### Hint

Define `dp[i][j]` as the minimum cost required to reach cell `(i, j)`.

The current cell can be reached from:

- The cell above it.
- The cell to its left.

Therefore:

`dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1])`

Handle the first row and first column separately.

You can use a one-dimensional array to optimize space.

### Test Cases

| No. | Input                                         | Expected Output |
| --- | --------------------------------------------- | --------------- |
| 1   | `1 1 / 5`                                     | `5`             |
| 2   | `1 3 / 1 2 3`                                 | `6`             |
| 3   | `3 1 / 1 / 2 / 3`                             | `6`             |
| 4   | `2 2 / 1 2 / 3 4`                             | `7`             |
| 5   | `3 3 / 1 3 1 / 1 5 1 / 4 2 1`                 | `7`             |
| 6   | `2 3 / 1 2 3 / 4 5 6`                         | `12`            |
| 7   | `3 3 / 1 1 1 / 9 9 1 / 1 1 1`                 | `5`             |
| 8   | `3 3 / 0 0 0 / 0 0 0 / 0 0 0`                 | `0`             |
| 9   | `3 4 / 5 9 6 2 / 4 7 3 8 / 2 1 5 3`           | `22`            |
| 10  | `4 4 / 1 2 3 4 / 2 1 8 2 / 4 2 1 3 / 5 3 2 1` | `11`            |

### Complexity Analysis

- **Time Complexity:** O(M × N), because every grid cell is processed once.
- **Space Complexity:** O(N), using a one-dimensional DP array.

---

## Common Mistakes

- Confusing a subsequence with a subarray.
- Updating the 0/1 Knapsack DP array in the wrong direction.
- Allowing an item to be selected multiple times in a 0/1 Knapsack problem.
- Forgetting base cases in recursive DP solutions.
- Using `>` instead of `>=` while finding the replacement position in the strictly increasing LIS problem.
- Forgetting that an increasing subsequence does not need to be contiguous.
- Initializing the first row and first column incorrectly in grid problems.
- Forgetting to include the starting cell's cost in Minimum Path Sum.
- Moving diagonally when only right and downward movements are allowed.
- Forgetting to apply modulo in counting problems.
- Using 32-bit integers for large DP values.
- Creating unnecessary DP arrays when space optimization is possible.

## Next Level

After completing Dynamic Programming – Medium, proceed to [Dynamic Programming – Hard](./hard.md) to practice advanced problems involving state transitions, partitioning, interval DP, and more complex optimization techniques.
