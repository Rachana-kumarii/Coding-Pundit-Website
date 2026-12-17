# Stacks – Hard

## Overview

Hard-level stack problems involve advanced techniques such as monotonic stacks, range calculations, expression processing, and efficient data structure design.

These problems require choosing the correct stack strategy to achieve optimal time complexity.

## Prerequisites

- Stack operations
- Arrays and strings
- Monotonic stacks
- Basic mathematics
- Time and space complexity analysis
- Understanding of nested loops and indexing

## Problem List

| No. | Problem Title                      | Tags                | Time     | Space | Status  |
| --- | ---------------------------------- | ------------------- | -------- | ----- | ------- |
| 1   | Largest Rectangle in Histogram     | Stack, Array        | O(N)     | O(N)  | Pending |
| 2   | Trapping Rain Water                | Stack, Array        | O(N)     | O(N)  | Pending |
| 3   | Maximal Rectangle in Binary Matrix | Stack, Matrix       | O(R × C) | O(C)  | Pending |
| 4   | Sum of Subarray Minimums           | Stack, Array        | O(N)     | O(N)  | Pending |
| 5   | Sliding Window Maximum             | Stack, Array, Deque | O(N)     | O(N)  | Pending |

---

## Problem 1: Largest Rectangle in Histogram

**Difficulty:** Hard

**Topic:** Stack

**Tags:** Monotonic Stack, Array, Histogram

### Problem Statement

You are given an array of N non-negative integers representing the heights of bars in a histogram. Each bar has a width of 1 unit.

Find the maximum rectangular area that can be formed using one or more consecutive bars.

A rectangle's height cannot exceed the minimum height among the bars it covers.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers representing bar heights.

### Output Format

Print a single integer representing the maximum rectangular area.

### Constraints

- 1 ≤ N ≤ 10^5
- 0 ≤ Height[i] ≤ 10^9

### Sample Input

```text
6
2 1 5 6 2 3
```

### Sample Output

```text
10
```

### Explanation

The bars with heights 5 and 6 form a rectangle with height 5 and width 2.

Maximum area = 5 × 2 = 10.

### Hint

Use a monotonic increasing stack of indices. When a shorter bar is found, calculate the maximum rectangle for the bars being removed.

### Test Cases

| No. | Input                                              | Expected Output |
| --- | -------------------------------------------------- | --------------- |
| 1   | `1` followed by `5`                                | `5`             |
| 2   | `4` followed by `2 2 2 2`                          | `8`             |
| 3   | `5` followed by `1 2 3 4 5`                        | `9`             |
| 4   | `5` followed by `5 4 3 2 1`                        | `9`             |
| 5   | `6` followed by `2 1 5 6 2 3`                      | `10`            |
| 6   | `4` followed by `0 0 0 0`                          | `0`             |
| 7   | `5` followed by `6 2 5 4 5`                        | `12`            |
| 8   | `3` followed by `1000000000 1000000000 1000000000` | `3000000000`    |
| 9   | `5` followed by `2 4 2 1 10`                       | `10`            |
| 10  | `7` followed by `3 1 3 2 2 2 4`                    | `10`            |

### Complexity Analysis

- **Time Complexity:** O(N), because each index is pushed and popped at most once.
- **Space Complexity:** O(N), for the stack.

---

## Problem 2: Trapping Rain Water

**Difficulty:** Hard

**Topic:** Stack

**Tags:** Monotonic Stack, Array, Water Trapping

### Problem Statement

You are given an array of N non-negative integers representing the heights of vertical bars. Each bar has a width of 1 unit.

After rainfall, water may be trapped between the bars.

Calculate the total amount of water that can be trapped.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers representing bar heights.

### Output Format

Print a single integer representing the total trapped water.

### Constraints

- 1 ≤ N ≤ 10^5
- 0 ≤ Height[i] ≤ 10^9

### Sample Input

```text
12
0 1 0 2 1 0 1 3 2 1 2 1
```

### Sample Output

```text
6
```

### Explanation

Water is trapped in the spaces between taller bars.

The total trapped water across all positions is 6 units.

### Hint

Use a monotonic decreasing stack of indices. When a taller bar appears, it may form a boundary that traps water with a previous taller bar.

### Test Cases

| No. | Input                                      | Expected Output |
| --- | ------------------------------------------ | --------------- |
| 1   | `3` followed by `0 1 0`                    | `0`             |
| 2   | `5` followed by `3 0 2 0 4`                | `7`             |
| 3   | `6` followed by `4 2 0 3 2 5`              | `9`             |
| 4   | `5` followed by `1 2 3 4 5`                | `0`             |
| 5   | `5` followed by `5 4 3 2 1`                | `0`             |
| 6   | `6` followed by `3 0 0 0 0 3`              | `12`            |
| 7   | `7` followed by `2 0 2 0 2 0 2`            | `6`             |
| 8   | `4` followed by `0 0 0 0`                  | `0`             |
| 9   | `6` followed by `5 0 1 0 2 5`              | `17`            |
| 10  | `12` followed by `0 1 0 2 1 0 1 3 2 1 2 1` | `6`             |

### Complexity Analysis

- **Time Complexity:** O(N), because each index is pushed and popped at most once.
- **Space Complexity:** O(N), for the stack.

---

## Problem 3: Maximal Rectangle in Binary Matrix

**Difficulty:** Hard

**Topic:** Stack

**Tags:** Stack, Matrix, Histogram, Dynamic Processing

### Problem Statement

You are given a binary matrix containing only 0s and 1s.

Find the area of the largest rectangle containing only 1s.

The rectangle must consist of consecutive rows and consecutive columns.

### Input Format

- The first line contains two integers R and C, representing the number of rows and columns.
- The next R lines contain C space-separated binary integers.

### Output Format

Print a single integer representing the maximum rectangle area.

### Constraints

- 1 ≤ R, C ≤ 200
- Matrix[i][j] is either 0 or 1.

### Sample Input

```text
4 5
1 0 1 0 0
1 0 1 1 1
1 1 1 1 1
1 0 0 1 0
```

### Sample Output

```text
6
```

### Explanation

The largest rectangle of 1s has an area of 6. It is formed using two consecutive rows and three consecutive columns in the middle portion of the matrix.

### Hint

Treat each row as the base of a histogram. Maintain the height of consecutive 1s in every column and use the Largest Rectangle in Histogram algorithm for each row.

### Test Cases

| No. | Input                                                                | Expected Output |
| --- | -------------------------------------------------------------------- | --------------- |
| 1   | `1 1` followed by `1`                                                | `1`             |
| 2   | `2 2` followed by `1 1` and `1 1`                                    | `4`             |
| 3   | `2 3` followed by `0 0 0` and `0 0 0`                                | `0`             |
| 4   | `3 3` followed by `1 0 1`, `1 1 1`, `1 1 1`                          | `6`             |
| 5   | `3 4` followed by `1 1 1 1`, `1 1 1 1`, `1 1 1 1`                    | `12`            |
| 6   | `3 3` followed by `1 0 0`, `0 1 0`, `0 0 1`                          | `1`             |
| 7   | `4 4` followed by `1 1 0 0`, `1 1 0 0`, `0 0 1 1`, `0 0 1 1`         | `4`             |
| 8   | `2 4` followed by `1 1 1 0`, `1 1 1 1`                               | `6`             |
| 9   | `4 5` followed by `1 0 1 0 0`, `1 0 1 1 1`, `1 1 1 1 1`, `1 0 0 1 0` | `6`             |
| 10  | `3 2` followed by `1 1`, `1 0`, `1 1`                                | `3`             |

### Complexity Analysis

- **Time Complexity:** O(R × C), because each row is processed using a linear-time histogram algorithm.
- **Space Complexity:** O(C), for the height array and auxiliary stack.

---

## Problem 4: Sum of Subarray Minimums

**Difficulty:** Hard

**Topic:** Stack

**Tags:** Monotonic Stack, Array, Subarrays, Contribution Technique

### Problem Statement

You are given an array of N integers.

A subarray is a contiguous, non-empty part of an array.

Find the sum of the minimum element of every possible subarray.

Since the result can be large, print the answer modulo 1,000,000,007.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers.

### Output Format

Print the sum of minimum elements of all possible non-empty subarrays modulo 1,000,000,007.

### Constraints

- 1 ≤ N ≤ 10^5
- 1 ≤ A[i] ≤ 10^9

### Sample Input

```text
4
3 1 2 4
```

### Sample Output

```text
17
```

### Explanation

All possible subarrays and their minimum elements are:

- [3] → 3
- [1] → 1
- [2] → 2
- [4] → 4
- [3, 1] → 1
- [1, 2] → 1
- [2, 4] → 2
- [3, 1, 2] → 1
- [1, 2, 4] → 1
- [3, 1, 2, 4] → 1

Sum = 3 + 1 + 2 + 4 + 1 + 1 + 2 + 1 + 1 + 1 = 17.

### Hint

For each element, calculate how many subarrays have it as their minimum.

Use two monotonic stack passes to find the nearest smaller element on the left and the nearest smaller-or-equal element on the right. This tie-breaking rule ensures duplicate minimum values are counted only once.

### Test Cases

| No. | Input                                   | Expected Output |
| --- | --------------------------------------- | --------------- |
| 1   | `1` followed by `5`                     | `5`             |
| 2   | `2` followed by `1 2`                   | `4`             |
| 3   | `3` followed by `3 3 3`                 | `18`            |
| 4   | `3` followed by `1 2 3`                 | `10`            |
| 5   | `3` followed by `3 2 1`                 | `10`            |
| 6   | `4` followed by `3 1 2 4`               | `17`            |
| 7   | `4` followed by `2 2 1 2`               | `14`            |
| 8   | `3` followed by `5 1 5`                 | `14`            |
| 9   | `2` followed by `1000000000 1000000000` | `999999986`     |
| 10  | `5` followed by `4 3 2 1 5`             | `29`            |

### Complexity Analysis

- **Time Complexity:** O(N), because each element is pushed and popped at most once in each pass.
- **Space Complexity:** O(N), for the auxiliary stacks.

---

## Problem 5: Sliding Window Maximum

**Difficulty:** Hard

**Topic:** Stack

**Tags:** Monotonic Queue, Array, Sliding Window

### Problem Statement

You are given an array of N integers and an integer K.

Consider every contiguous subarray of size K, called a sliding window.

Find the maximum element in each sliding window and print the results in order.

### Input Format

- The first line contains two integers N and K.
- The second line contains N space-separated integers.

### Output Format

Print N - K + 1 space-separated integers representing the maximum element in each window.

### Constraints

- 1 ≤ K ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```text
8 3
1 3 -1 -3 5 3 6 7
```

### Sample Output

```text
3 3 5 5 6 7
```

### Explanation

The windows and their maximum elements are:

- [1, 3, -1] → 3
- [3, -1, -3] → 3
- [-1, -3, 5] → 5
- [-3, 5, 3] → 5
- [5, 3, 6] → 6
- [3, 6, 7] → 7

### Hint

Use a deque to maintain indices of elements in decreasing order. Remove indices that are outside the current window and remove smaller elements from the back.

### Test Cases

| No. | Input                                 | Expected Output  |
| --- | ------------------------------------- | ---------------- |
| 1   | `3 1` followed by `1 2 3`             | `1 2 3`          |
| 2   | `3 3` followed by `1 2 3`             | `3`              |
| 3   | `5 2` followed by `5 4 3 2 1`         | `5 4 3 2`        |
| 4   | `5 2` followed by `1 2 3 4 5`         | `2 3 4 5`        |
| 5   | `5 3` followed by `2 2 2 2 2`         | `2 2 2`          |
| 6   | `8 3` followed by `1 3 -1 -3 5 3 6 7` | `3 3 5 5 6 7`    |
| 7   | `4 2` followed by `-5 -2 -8 -1`       | `-2 -2 -1`       |
| 8   | `6 4` followed by `9 7 2 4 6 8`       | `9 7 8`          |
| 9   | `5 1` followed by `-1 -2 -3 -4 -5`    | `-1 -2 -3 -4 -5` |
| 10  | `6 3` followed by `10 10 5 5 10 10`   | `10 10 10 10`    |

### Complexity Analysis

- **Time Complexity:** O(N), because every index is inserted and removed from the deque at most once.
- **Space Complexity:** O(N), for the deque.

---

## Common Mistakes

- Using a normal stack when a monotonic stack is required.
- Forgetting to calculate the width correctly in histogram problems.
- Counting the same subarray minimum multiple times when duplicate values exist.
- Not updating histogram heights correctly for every matrix row.
- Forgetting to remove expired indices from the sliding window.
- Using 32-bit integers when the result may exceed their range.

## Next Level

Proceed to [Queues – Easy](../09-queues/easy.md) to learn queue operations, circular queues, and queue-based problem solving.
