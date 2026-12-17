# Dynamic Programming – Hard

## Overview

Hard-level Dynamic Programming problems involve complex state transitions, multiple decision choices, and optimization over several subproblems.

At this level, you will practice:

- Interval Dynamic Programming
- Partition Dynamic Programming
- Bitmask Dynamic Programming
- State Optimization
- Multi-dimensional DP
- DP with Binary Search
- Advanced subsequence problems

These problems help develop the ability to design efficient solutions for problems that cannot be solved using simple greedy techniques or basic recursion.

## Prerequisites

- Completed Dynamic Programming – Easy and Medium
- Recursion and memoization
- Tabulation and space optimization
- Arrays and strings
- Binary search
- Bit manipulation
- Graph and tree fundamentals
- Time and space complexity analysis

## Common Convention

- Array indices start from 0.
- Strings are case-sensitive.
- Use 64-bit integers for large calculations.
- In test case notation, `/` separates consecutive input lines.
- All inputs are valid unless stated otherwise.
- Each problem defines its own modulo and special conditions.

## Problem List

| No. | Problem Title                 | Tags                          | Time       | Space     | Status  |
| --- | ----------------------------- | ----------------------------- | ---------- | --------- | ------- |
| 1   | Matrix Chain Multiplication   | DP, Interval DP, Partitioning | O(N³)      | O(N²)     | Pending |
| 2   | Edit Distance                 | DP, Strings, 2D DP            | O(N × M)   | O(N × M)  | Pending |
| 3   | Burst Balloons                | DP, Interval DP               | O(N³)      | O(N²)     | Pending |
| 4   | Traveling Salesperson Problem | DP, Bitmask DP, Graphs        | O(N² × 2ᴺ) | O(N × 2ᴺ) | Pending |
| 5   | Word Break – Minimum Words    | DP, Strings, Optimization     | O(N²)      | O(N)      | Pending |

---

## Problem 1: Matrix Chain Multiplication

**Difficulty:** Hard

**Topic:** Dynamic Programming

**Tags:** DP, Interval DP, Matrix Multiplication, Partitioning

### Problem Statement

You are given N matrices that need to be multiplied together.

The dimensions of the matrices are represented by an array `dimensions` of size N+1.

The ith matrix has dimensions:

`dimensions[i-1] × dimensions[i]`

Matrix multiplication is associative, meaning the order of multiplication can be changed without changing the final result.

However, different multiplication orders can require different numbers of scalar multiplications.

Your task is to find the minimum number of scalar multiplications required to multiply all N matrices.

You cannot change the order of the matrices. You can only change their grouping using parentheses.

### Input Format

- The first line contains an integer N, representing the number of matrices.
- The second line contains N+1 integers representing the dimensions array.

### Output Format

Print one integer representing the minimum number of scalar multiplications.

### Constraints

- 1 ≤ N ≤ 100
- 1 ≤ dimensions[i] ≤ 1000
- The answer fits in a signed 64-bit integer.

### Sample Input

```text
4
10 20 30 40 30
```

### Sample Output

```text
30000
```

### Explanation

The matrices have dimensions:

- A1 = 10 × 20
- A2 = 20 × 30
- A3 = 30 × 40
- A4 = 40 × 30

An optimal multiplication order is:

`((A1 × A2) × A3) × A4`

Calculation:

1. A1 × A2: 10 × 20 × 30 = 6000
2. Result × A3: 10 × 30 × 40 = 12000
3. Result × A4: 10 × 40 × 30 = 12000

Total:

`6000 + 12000 + 12000 = 30000`

Therefore, the minimum number of scalar multiplications is 30000.

### Hint

Define `dp[i][j]` as the minimum cost of multiplying matrices from i to j.

Try every possible position k to divide the matrix chain into two parts.

The transition is:

`dp[i][j] = min(dp[i][k] + dp[k+1][j] + dimensions[i-1] × dimensions[k] × dimensions[j])`

Use increasing chain lengths to fill the DP table.

### Test Cases

| No. | Input                  | Expected Output |
| --- | ---------------------- | --------------- |
| 1   | `1 / 10 20`            | `0`             |
| 2   | `2 / 10 20 30`         | `6000`          |
| 3   | `3 / 10 20 30 40`      | `18000`         |
| 4   | `4 / 10 20 30 40 30`   | `30000`         |
| 5   | `3 / 1 2 3 4`          | `18`            |
| 6   | `3 / 40 20 30 10`      | `14000`         |
| 7   | `4 / 5 10 3 12 5`      | `405`           |
| 8   | `4 / 2 3 4 5 6`        | `124`           |
| 9   | `5 / 10 30 5 60 10 20` | `5000`          |
| 10  | `3 / 100 10 100 10`    | `20000`         |

### Complexity Analysis

- **Time Complexity:** O(N³), because every interval considers all possible partition positions.
- **Space Complexity:** O(N²), for storing the DP table.

---

## Problem 2: Edit Distance

**Difficulty:** Hard

**Topic:** Dynamic Programming

**Tags:** DP, Strings, 2D DP, String Transformation

### Problem Statement

You are given two strings S1 and S2.

Your task is to find the minimum number of operations required to convert S1 into S2.

You can perform the following operations:

1. **Insert:** Insert one character into the string.
2. **Delete:** Remove one character from the string.
3. **Replace:** Replace one character with another character.

Each operation has a cost of 1.

Find the minimum number of operations required to transform S1 into S2.

### Input Format

- The first line contains string S1.
- The second line contains string S2.

Both strings contain only lowercase English letters.

### Output Format

Print one integer representing the minimum number of operations required.

### Constraints

- 1 ≤ length(S1), length(S2) ≤ 1000
- Both strings contain only lowercase English letters.

### Sample Input

```text
horse
ros
```

### Sample Output

```text
3
```

### Explanation

One optimal transformation is:

`horse → rorse → rose → ros`

Operations:

1. Replace `h` with `r`.
2. Delete `r`.
3. Delete `e`.

Total operations = 3.

Therefore, the minimum edit distance is 3.

### Hint

Define `dp[i][j]` as the minimum number of operations required to convert the first i characters of S1 into the first j characters of S2.

If the current characters match, use the diagonal previous state.

Otherwise, consider:

- Insert
- Delete
- Replace

Take the minimum of these three possibilities and add 1.

### Test Cases

| No. | Input                   | Expected Output |
| --- | ----------------------- | --------------- |
| 1   | `abc / abc`             | `0`             |
| 2   | `abc / ab`              | `1`             |
| 3   | `abc / abcd`            | `1`             |
| 4   | `horse / ros`           | `3`             |
| 5   | `intention / execution` | `5`             |
| 6   | `kitten / sitting`      | `3`             |
| 7   | `sunday / saturday`     | `3`             |
| 8   | `abc / xyz`             | `3`             |
| 9   | `abcdef / azced`        | `3`             |
| 10  | `algorithm / logarithm` | `3`             |

### Complexity Analysis

Let N and M be the lengths of the two strings.

- **Time Complexity:** O(N × M), because every pair of character positions is processed once.
- **Space Complexity:** O(N × M), for the DP table.

---

## Problem 3: Burst Balloons

**Difficulty:** Hard

**Topic:** Dynamic Programming

**Tags:** DP, Interval DP, Partitioning, Optimization

### Problem Statement

You are given an array of N balloons.

Each balloon has a number written on it.

When you burst balloon i, you receive coins equal to:

`left × current × right`

Here:

- `current` is the value of the balloon being burst.
- `left` is the value of the nearest balloon still remaining on its left.
- `right` is the value of the nearest balloon still remaining on its right.

If there is no remaining balloon on one side, use the value 1 for that side.

After bursting a balloon, it is removed from the array.

Your task is to find the maximum number of coins you can collect by bursting all balloons in an optimal order.

### Input Format

- The first line contains an integer N.
- The second line contains N integers representing the balloon values.

If N is 0, the second line is empty.

### Output Format

Print one integer representing the maximum number of coins.

### Constraints

- 0 ≤ N ≤ 300
- 0 ≤ balloons[i] ≤ 100
- The answer fits in a signed 64-bit integer.

### Sample Input

```text
4
3 1 5 8
```

### Sample Output

```text
167
```

### Explanation

One optimal bursting order is:

`1 → 5 → 3 → 8`

The coins collected are:

1. Burst balloon 1: 3 × 1 × 5 = 15
2. Burst balloon 5: 3 × 5 × 8 = 120
3. Burst balloon 3: 1 × 3 × 8 = 24
4. Burst balloon 8: 1 × 8 × 1 = 8

Total:

`15 + 120 + 24 + 8 = 167`

Therefore, the maximum number of coins is 167.

### Hint

Instead of choosing the first balloon to burst, consider choosing the last balloon to burst in an interval.

Add a virtual balloon with value 1 at both ends of the array.

Define `dp[left][right]` as the maximum coins collected by bursting all balloons between left and right.

Try every balloon as the last balloon to burst in that interval.

### Test Cases

| No. | Input           | Expected Output |
| --- | --------------- | --------------- |
| 1   | `0 /`           | `0`             |
| 2   | `1 / 5`         | `5`             |
| 3   | `2 / 3 4`       | `12`            |
| 4   | `3 / 1 2 3`     | `12`            |
| 5   | `4 / 3 1 5 8`   | `167`           |
| 6   | `3 / 1 1 1`     | `3`             |
| 7   | `3 / 2 4 3`     | `36`            |
| 8   | `4 / 1 5 2 6`   | `90`            |
| 9   | `3 / 0 5 0`     | `5`             |
| 10  | `5 / 1 2 3 4 5` | `110`           |

### Complexity Analysis

- **Time Complexity:** O(N³), because every interval considers each possible last balloon.
- **Space Complexity:** O(N²), for the DP table.

---

## Problem 4: Traveling Salesperson Problem

**Difficulty:** Hard

**Topic:** Dynamic Programming

**Tags:** DP, Bitmask DP, Graphs, Optimization

### Problem Statement

A salesperson needs to visit N cities exactly once and return to the starting city.

You are given an N × N cost matrix where `cost[i][j]` represents the cost of travelling from city i to city j.

The salesperson starts from city 0.

Your task is to find the minimum total travel cost required to:

1. Start at city 0.
2. Visit every other city exactly once.
3. Return to city 0.

The graph is complete, and travel costs are non-negative.

### Input Format

- The first line contains an integer N.
- The next N lines contain N integers each, representing the cost matrix.

The diagonal values are 0 because travelling from a city to itself has no cost.

### Output Format

Print one integer representing the minimum total travel cost.

### Constraints

- 1 ≤ N ≤ 15
- 0 ≤ cost[i][j] ≤ 10^6
- cost[i][i] = 0
- The answer fits in a signed 64-bit integer.

### Sample Input

```text
4
0 10 15 20
10 0 35 25
15 35 0 30
20 25 30 0
```

### Sample Output

```text
80
```

### Explanation

One optimal route is:

`0 → 1 → 3 → 2 → 0`

Travel cost:

- 0 to 1 = 10
- 1 to 3 = 25
- 3 to 2 = 30
- 2 to 0 = 15

Total cost:

`10 + 25 + 30 + 15 = 80`

Therefore, the minimum travel cost is 80.

### Hint

Use Bitmask DP to represent the set of visited cities.

Define:

`dp[mask][city]`

as the minimum cost to start from city 0, visit all cities represented by mask, and finish at city.

For every unvisited city, try travelling to it and update the corresponding state.

When all cities have been visited, add the cost of returning to city 0.

### Test Cases

| No. | Input                                                   | Expected Output |
| --- | ------------------------------------------------------- | --------------- |
| 1   | `1 / 0`                                                 | `0`             |
| 2   | `2 / 0 5 / 7 0`                                         | `12`            |
| 3   | `3 / 0 1 2 / 1 0 3 / 2 3 0`                             | `6`             |
| 4   | `4 / 0 10 15 20 / 10 0 35 25 / 15 35 0 30 / 20 25 30 0` | `80`            |
| 5   | `3 / 0 10 15 / 10 0 20 / 15 20 0`                       | `45`            |
| 6   | `4 / 0 1 10 10 / 1 0 1 10 / 10 1 0 1 / 10 10 1 0`       | `13`            |
| 7   | `3 / 0 5 9 / 6 0 2 / 3 4 0`                             | `10`            |
| 8   | `4 / 0 2 9 10 / 1 0 6 4 / 15 7 0 8 / 6 3 12 0`          | `21`            |
| 9   | `3 / 0 100 1 / 1 0 100 / 100 1 0`                       | `3`             |
| 10  | `4 / 0 5 9 4 / 5 0 10 3 / 9 10 0 8 / 4 3 8 0`           | `21`            |

### Complexity Analysis

- **Time Complexity:** O(N² × 2ᴺ), because each subset of cities can be processed with each possible ending city and next city.
- **Space Complexity:** O(N × 2ᴺ), for storing the DP states.

---

## Problem 5: Word Break – Minimum Words

**Difficulty:** Hard

**Topic:** Dynamic Programming

**Tags:** DP, Strings, Dictionary, Optimization

### Problem Statement

You are given a string S and a dictionary containing N distinct words.

Your task is to divide the entire string into dictionary words using the minimum possible number of words.

Each selected word must appear in the dictionary.

The selected words must appear in the same order as the original string.

You must use every character of the string exactly once.

If the string cannot be divided completely into dictionary words, print `-1`.

If multiple valid divisions use the same minimum number of words, any one of them is acceptable because only the minimum count is required.

### Input Format

- The first line contains string S.
- The second line contains an integer N, representing the number of dictionary words.
- The next N lines contain one dictionary word each.

### Output Format

Print one integer representing the minimum number of dictionary words required.

Print `-1` if no valid division exists.

### Constraints

- 1 ≤ length(S) ≤ 1000
- 1 ≤ N ≤ 1000
- 1 ≤ length(dictionary[i]) ≤ 100
- All strings contain only lowercase English letters.
- Dictionary words are distinct.

### Sample Input

```text
applepie
4
apple
app
pie
le
```

### Sample Output

```text
2
```

### Explanation

The string can be divided into:

`apple + pie`

Both words are present in the dictionary.

The division uses 2 words.

Another possible division is:

`app + le + pie`

This uses 3 words.

Therefore, the minimum number of words required is 2.

### Hint

Define `dp[i]` as the minimum number of dictionary words needed to construct the first i characters of the string.

Initialize:

- `dp[0] = 0`
- All other states as infinity.

For every reachable position, try every possible next substring.

If the substring exists in the dictionary, update the DP state.

### Test Cases

| No. | Input                                                               | Expected Output |
| --- | ------------------------------------------------------------------- | --------------- |
| 1   | `apple / 2 / app / le`                                              | `2`             |
| 2   | `applepie / 4 / apple / app / pie / le`                             | `2`             |
| 3   | `catsanddog / 5 / cat / cats / and / sand / dog`                    | `3`             |
| 4   | `ilike / 3 / i / like / il`                                         | `2`             |
| 5   | `aaaa / 3 / a / aa / aaa`                                           | `2`             |
| 6   | `leetcode / 2 / leet / code`                                        | `2`             |
| 7   | `applepenapple / 2 / apple / pen`                                   | `3`             |
| 8   | `catsandog / 4 / cats / dog / sand / and`                           | `-1`            |
| 9   | `pineapplepenapple / 5 / apple / pen / applepen / pine / pineapple` | `2`             |
| 10  | `abcd / 3 / ab / bc / cd`                                           | `-1`            |

### Complexity Analysis

Let L be the length of the input string.

- **Time Complexity:** O(L³) in the straightforward implementation using substring creation and hashing, because each position considers possible substring lengths and substring handling may take linear time.
- **Space Complexity:** O(L + D), where D is the total number of characters stored in the dictionary.

---

## Common Mistakes

- Choosing an arbitrary multiplication order in Matrix Chain Multiplication instead of checking all partitions.
- Using incorrect matrix dimensions in the multiplication cost formula.
- Forgetting that Edit Distance allows insertion, deletion, and replacement.
- Incorrectly handling matching characters in Edit Distance.
- Choosing the first balloon to burst instead of considering the last balloon in an interval.
- Forgetting the virtual balloons with value 1 in Burst Balloons.
- Incorrectly representing visited cities in Bitmask DP.
- Forgetting to return to city 0 in the Traveling Salesperson Problem.
- Treating a substring as a subsequence in Word Break.
- Allowing words that are not present in the dictionary.
- Forgetting unreachable DP states.
- Using insufficient integer types for large calculations.
- Failing to define the base cases and state transitions clearly.

## Next Level

After completing Dynamic Programming – Hard, proceed to [Backtracking – Easy](../17-backtracking/easy.md) to learn how to explore possible solutions using recursion, decision trees, and pruning.
