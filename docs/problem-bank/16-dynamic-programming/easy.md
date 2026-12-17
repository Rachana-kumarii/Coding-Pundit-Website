# Dynamic Programming – Easy

## Overview

Dynamic Programming (DP) is an algorithmic technique used to solve problems by breaking them into smaller overlapping subproblems and storing their results.

Instead of solving the same subproblem repeatedly, DP stores previously calculated answers and reuses them.

There are two common approaches:

- **Memoization (Top-Down):** Solve using recursion and store calculated results.
- **Tabulation (Bottom-Up):** Solve smaller subproblems first and build the final answer using a table.

Easy-level Dynamic Programming problems introduce basic recurrence relations and help develop an understanding of how to identify overlapping subproblems.

## Prerequisites

- Programming fundamentals
- Arrays and strings
- Recursion
- Basic mathematical operations
- Understanding of time and space complexity
- Basic understanding of memoization and tabulation

## Common Convention

- Array indices start from 0.
- Use 64-bit integers when required.
- All input values are valid unless stated otherwise.
- In test case notation, `/` separates consecutive input lines.
- For problems involving modulo, use the specified modulus.
- Empty arrays and strings are allowed only when explicitly permitted.

## Problem List

| No. | Problem Title                        | Tags                           | Time | Space | Status  |
| --- | ------------------------------------ | ------------------------------ | ---- | ----- | ------- |
| 1   | Fibonacci Number                     | DP, Memoization, Tabulation    | O(N) | O(N)  | Pending |
| 2   | Climbing Stairs                      | DP, Recursion, Tabulation      | O(N) | O(N)  | Pending |
| 3   | Minimum Cost Climbing Stairs         | DP, Arrays, Optimization       | O(N) | O(1)  | Pending |
| 4   | Count Ways to Reach the Nth Stair    | DP, Recursion, Modulo          | O(N) | O(1)  | Pending |
| 5   | Maximum Sum of Non-Adjacent Elements | DP, Arrays, Space Optimization | O(N) | O(1)  | Pending |

---

## Problem 1: Fibonacci Number

**Difficulty:** Easy

**Topic:** Dynamic Programming

**Tags:** DP, Recursion, Memoization, Tabulation

### Problem Statement

The Fibonacci sequence is a sequence in which each number is the sum of the previous two numbers.

The sequence starts with:

`0, 1, 1, 2, 3, 5, 8, 13, ...`

The Fibonacci numbers are defined as:

- F(0) = 0
- F(1) = 1
- F(N) = F(N-1) + F(N-2), for N ≥ 2.

Given an integer N, calculate the Nth Fibonacci number.

Use Dynamic Programming to avoid repeated calculations.

### Input Format

A single integer N.

### Output Format

Print the Nth Fibonacci number.

### Constraints

- 0 ≤ N ≤ 90
- The answer fits in a signed 64-bit integer.

### Sample Input

```text
6
```

### Sample Output

```text
8
```

### Explanation

The Fibonacci sequence is:

`0, 1, 1, 2, 3, 5, 8`

Therefore:

`F(6) = F(5) + F(4) = 5 + 3 = 8`

### Hint

Use an array to store previously calculated Fibonacci numbers.

Alternatively, maintain only the previous two values to achieve O(1) auxiliary space.

### Test Cases

| No. | Input | Expected Output       |
| --- | ----- | --------------------- |
| 1   | `0`   | `0`                   |
| 2   | `1`   | `1`                   |
| 3   | `2`   | `1`                   |
| 4   | `3`   | `2`                   |
| 5   | `5`   | `5`                   |
| 6   | `6`   | `8`                   |
| 7   | `10`  | `55`                  |
| 8   | `15`  | `610`                 |
| 9   | `20`  | `6765`                |
| 10  | `90`  | `2880067194370816120` |

### Complexity Analysis

- **Time Complexity:** O(N), because each Fibonacci number is calculated once.
- **Space Complexity:** O(1) using two variables for space optimization, or O(N) using a DP array.

---

## Problem 2: Climbing Stairs

**Difficulty:** Easy

**Topic:** Dynamic Programming

**Tags:** DP, Recursion, Memoization, Tabulation

### Problem Statement

You are climbing a staircase containing N steps.

You can climb either:

- 1 step at a time.
- 2 steps at a time.

You start at the bottom of the staircase and need to reach exactly the Nth step.

Find the total number of distinct ways to reach the top.

Two ways are considered different if their sequences of steps are different.

### Input Format

A single integer N representing the number of stairs.

### Output Format

Print the total number of distinct ways to reach the top.

### Constraints

- 0 ≤ N ≤ 90
- The answer fits in a signed 64-bit integer.
- For N = 0, there is exactly one way: take no steps.

### Sample Input

```text
4
```

### Sample Output

```text
5
```

### Explanation

There are five ways to reach the fourth step:

1. 1 + 1 + 1 + 1
2. 1 + 1 + 2
3. 1 + 2 + 1
4. 2 + 1 + 1
5. 2 + 2

Therefore, the answer is 5.

### Hint

To reach step N, you must come from either:

- Step N-1 by taking one step.
- Step N-2 by taking two steps.

Therefore:

`dp[N] = dp[N-1] + dp[N-2]`

Use previously calculated values instead of solving the same subproblems repeatedly.

### Test Cases

| No. | Input | Expected Output |
| --- | ----- | --------------- |
| 1   | `0`   | `1`             |
| 2   | `1`   | `1`             |
| 3   | `2`   | `2`             |
| 4   | `3`   | `3`             |
| 5   | `4`   | `5`             |
| 6   | `5`   | `8`             |
| 7   | `6`   | `13`            |
| 8   | `10`  | `89`            |
| 9   | `20`  | `10946`         |
| 10  | `45`  | `1836311903`    |

### Complexity Analysis

- **Time Complexity:** O(N), because each stair's number of ways is calculated once.
- **Space Complexity:** O(1) using two variables, or O(N) using a DP array.

---

## Problem 3: Minimum Cost Climbing Stairs

**Difficulty:** Easy

**Topic:** Dynamic Programming

**Tags:** DP, Arrays, Tabulation, Space Optimization

### Problem Statement

You are given an integer array cost, where cost[i] represents the cost of stepping on the ith stair.

After paying the cost of a stair, you can climb either one or two steps.

You can start from either stair 0 or stair 1.

Your task is to find the minimum cost required to reach beyond the last stair.

You do not need to pay any cost for the position beyond the last stair.

### Input Format

- The first line contains an integer N, representing the number of stairs.
- The second line contains N integers representing the cost array.

### Output Format

Print one integer representing the minimum cost required to reach the top.

### Constraints

- 2 ≤ N ≤ 10^5
- 0 ≤ cost[i] ≤ 10^6
- The minimum total cost fits in a signed 64-bit integer.

### Sample Input

```text
3
10 15 20
```

### Sample Output

```text
15
```

### Explanation

You can start from stair 0 or stair 1.

The optimal choice is to start from stair 1:

- Pay 15.
- Jump two steps to reach beyond the last stair.

Minimum cost = 15.

### Hint

Define the minimum cost required to reach each stair.

For every stair, consider the minimum cost of reaching it from the previous one or the stair before it.

You can optimize space by storing only the previous two results.

### Test Cases

| No. | Input                     | Expected Output |
| --- | ------------------------- | --------------- |
| 1   | `2 / 10 15`               | `10`            |
| 2   | `3 / 10 15 20`            | `15`            |
| 3   | `4 / 1 100 1 1`           | `2`             |
| 4   | `4 / 10 15 20 5`          | `20`            |
| 5   | `5 / 1 2 3 4 5`           | `6`             |
| 6   | `5 / 5 4 3 2 1`           | `6`             |
| 7   | `6 / 0 0 0 0 0 0`         | `0`             |
| 8   | `5 / 10 1 10 1 10`        | `2`             |
| 9   | `6 / 5 10 5 10 5 10`      | `15`            |
| 10  | `7 / 1 100 1 100 1 100 1` | `3`             |

### Complexity Analysis

- **Time Complexity:** O(N), because each stair is processed once.
- **Space Complexity:** O(1) using space optimization, or O(N) using a DP array.

---

## Problem 4: Count Ways to Reach the Nth Stair

**Difficulty:** Easy

**Topic:** Dynamic Programming

**Tags:** DP, Recursion, Tabulation, Modulo

### Problem Statement

You are standing at the bottom of a staircase containing N steps.

You can climb either one step or two steps at a time.

Your task is to calculate the total number of distinct ways to reach exactly the Nth step.

Since the answer can become very large, print the result modulo:

`1000000007`

For this problem:

- There is exactly one way to reach step 0: take no steps.
- The answer for step 1 is 1.
- The answer for every later step is the sum of the answers for the previous two steps.

### Input Format

A single integer N representing the number of stairs.

### Output Format

Print the total number of ways modulo 1000000007.

### Constraints

- 0 ≤ N ≤ 10^6
- Use modulo 1000000007 during calculations.

### Sample Input

```text
5
```

### Sample Output

```text
8
```

### Explanation

The eight possible ways to reach step 5 are:

1. 1 + 1 + 1 + 1 + 1
2. 1 + 1 + 1 + 2
3. 1 + 1 + 2 + 1
4. 1 + 2 + 1 + 1
5. 2 + 1 + 1 + 1
6. 1 + 2 + 2
7. 2 + 1 + 2
8. 2 + 2 + 1

Therefore, the answer is 8.

### Hint

Use the recurrence:

`dp[N] = (dp[N-1] + dp[N-2]) % MOD`

You can calculate the answer using two variables instead of storing the complete DP array.

### Test Cases

| No. | Input | Expected Output |
| --- | ----- | --------------- |
| 1   | `0`   | `1`             |
| 2   | `1`   | `1`             |
| 3   | `2`   | `2`             |
| 4   | `3`   | `3`             |
| 5   | `4`   | `5`             |
| 6   | `5`   | `8`             |
| 7   | `10`  | `89`            |
| 8   | `20`  | `10946`         |
| 9   | `50`  | `365010934`     |
| 10  | `100` | `782204094`     |

### Complexity Analysis

- **Time Complexity:** O(N), because each state is calculated once.
- **Space Complexity:** O(1) using two variables, or O(N) using a DP array.

---

## Problem 5: Maximum Sum of Non-Adjacent Elements

**Difficulty:** Easy

**Topic:** Dynamic Programming

**Tags:** DP, Arrays, Recursion, Tabulation, Space Optimization

### Problem Statement

You are given an array of N integers.

Your task is to select elements such that no two selected elements are adjacent in the original array.

Find the maximum possible sum of the selected elements.

You may also select no elements. Therefore, if all elements are negative, the maximum sum is 0.

### Input Format

- The first line contains an integer N, representing the size of the array.
- The second line contains N integers representing the array elements.

If N is 0, the second line is empty.

### Output Format

Print one integer representing the maximum possible sum of non-adjacent elements.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ arr[i] ≤ 10^9
- The maximum sum fits in a signed 64-bit integer.

### Sample Input

```text
6
5 5 10 100 10 5
```

### Sample Output

```text
110
```

### Explanation

The optimal selection is:

`5 + 100 + 5 = 110`

The selected elements are at indices 0, 3, and 5.

No two selected elements are adjacent.

Therefore, the maximum possible sum is 110.

### Hint

For every element, consider two choices:

1. Include the current element and add the best result from two positions before it.
2. Exclude the current element and use the best result from the previous position.

Take the maximum of these two choices.

For negative values, remember that selecting no elements is allowed.

### Test Cases

| No. | Input                 | Expected Output |
| --- | --------------------- | --------------- |
| 1   | `0 /`                 | `0`             |
| 2   | `1 / 5`               | `5`             |
| 3   | `1 / -5`              | `0`             |
| 4   | `4 / 1 2 3 4`         | `6`             |
| 5   | `5 / 5 5 10 100 10`   | `110`           |
| 6   | `6 / 5 5 10 100 10 5` | `110`           |
| 7   | `5 / 2 7 9 3 1`       | `12`            |
| 8   | `4 / -1 -2 -3 -4`     | `0`             |
| 9   | `6 / 3 2 7 10 12 7`   | `22`            |
| 10  | `7 / 4 1 1 4 2 1 1`   | `9`             |

### Complexity Analysis

- **Time Complexity:** O(N), because every element is processed once.
- **Space Complexity:** O(1) using two variables, or O(N) using a DP array.

---

## Common Mistakes

- Using ordinary recursion without storing previously calculated results.
- Confusing memoization with tabulation.
- Forgetting the base cases of a DP problem.
- Using incorrect indices in recurrence relations.
- Recalculating the same subproblems repeatedly.
- Forgetting that climbing stairs allows jumps of either one or two steps.
- Paying the cost for the position beyond the last stair.
- Forgetting to apply modulo in problems with large answers.
- Selecting adjacent elements in the Maximum Sum of Non-Adjacent Elements problem.
- Forgetting that selecting no elements is allowed when all array elements are negative.
- Using more memory than necessary when the problem can be solved with a few variables.

## Next Level

After completing Dynamic Programming – Easy, proceed to [Dynamic Programming – Medium](./medium.md) to practice more advanced DP techniques, including subsequences, grid-based problems, and the 0/1 Knapsack pattern.
