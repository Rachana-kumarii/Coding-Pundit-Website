# Arrays – Hard

## Overview

Hard array problems need an optimized approach. A simple brute-force solution is usually O(N²) or worse and will time out on the large tests. You will combine techniques such as prefix sums with hashing, precomputed boundaries, divide and conquer, and in-place tricks.

## Prerequisites

- Completed [Easy](./easy.md) and [Medium](./medium.md) array problems
- Prefix sums and hash maps
- Recursion and merge sort (for Problem 5)

## Problem List

| No. | Problem Title              | Tags                           | Time       | Space | Status |
| --- | -------------------------- | ------------------------------ | ---------- | ----- | ------ |
| 001 | Trapping Rain Water        | prefix-max, two-pointer        | O(N)       | O(N)  | Draft  |
| 002 | Maximum Product Subarray   | dynamic-array, kadane          | O(N)       | O(1)  | Draft  |
| 003 | Count Subarrays with Sum K | hashing, prefix-sum            | O(N)       | O(N)  | Draft  |
| 004 | First Missing Positive     | in-place, cyclic-sort          | O(N)       | O(1)  | Draft  |
| 005 | Count Inversions           | divide-and-conquer, merge-sort | O(N log N) | O(N)  | Draft  |

---

## Problem 1: Trapping Rain Water

**Difficulty:** Hard
**Topic:** Arrays
**Tags:** prefix-max, two-pointer

### Problem Statement

You are given N non-negative integers representing the heights of bars, where each bar has width 1. After it rains, water is trapped between the bars. Find the total amount of water trapped.

### Input Format

- The first line contains an integer N, the number of bars.
- The second line contains N space-separated integers, the heights.

### Output Format

Print a single integer: the total units of trapped water.

### Constraints

- 1 ≤ N ≤ 100000
- 0 ≤ H[i] ≤ 10^4

### Sample Input

```
12
0 1 0 2 1 0 1 3 2 1 2 1
```

### Sample Output

```
6
```

### Explanation

Water above a bar equals `min(tallest bar to its left, tallest bar to its right) - its own height`. Adding this for every bar gives 6 units.

### Hint

Precompute two arrays: the tallest bar up to each position from the left, and from the right. For O(1) extra space, use two pointers moving inward.

### Test Cases

| #   | Type                  | Input                                                                      | Expected Output |
| --- | --------------------- | -------------------------------------------------------------------------- | --------------- |
| 1   | Sample                | `12` / `0 1 0 2 1 0 1 3 2 1 2 1`                                           | 6               |
| 2   | Basic                 | `6` / `4 2 0 3 2 5`                                                        | 9               |
| 3   | Edge: single bar      | `1` / `5`                                                                  | 0               |
| 4   | Edge: two bars        | `2` / `5 1`                                                                | 0               |
| 5   | Ascending (no water)  | `5` / `1 2 3 4 5`                                                          | 0               |
| 6   | Descending (no water) | `5` / `5 4 3 2 1`                                                          | 0               |
| 7   | All equal             | `3` / `3 3 3`                                                              | 0               |
| 8   | Simple valley         | `3` / `2 0 2`                                                              | 2               |
| 9   | Wide valley           | `6` / `3 0 0 2 0 4`                                                        | 10              |
| 10  | Large, flat           | N = 100000, every value 10000                                              | 0               |
| 11  | Large, zigzag         | N = 100000, values alternate 10000, 0, 10000, 0, ... (starting with 10000) | 499990000       |

**Time Complexity:** O(N)
**Space Complexity:** O(N), or O(1) with two pointers

---

## Problem 2: Maximum Product Subarray

**Difficulty:** Hard
**Topic:** Arrays
**Tags:** dynamic-array, kadane

### Problem Statement

Given an array of integers, find the largest possible product of a non-empty contiguous subarray.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.

### Output Format

Print a single integer: the maximum subarray product.

### Constraints

- 1 ≤ N ≤ 18
- -10 ≤ A[i] ≤ 10
- The answer always fits in a 64-bit signed integer (use `long`).

### Sample Input

```
4
2 3 -2 4
```

### Sample Output

```
6
```

### Explanation

The subarray `[2, 3]` has product 6. Including `-2` makes the product negative, and `[4]` alone gives only 4.

### Hint

A negative number can turn the smallest product into the largest. At each position, keep both the maximum and the minimum product of subarrays ending there.

### Test Cases

| #   | Type                       | Input                          | Expected Output     |
| --- | -------------------------- | ------------------------------ | ------------------- |
| 1   | Sample                     | `4` / `2 3 -2 4`               | 6                   |
| 2   | Zero splits the array      | `3` / `-2 0 -1`                | 0                   |
| 3   | Edge: single negative      | `1` / `-3`                     | -3                  |
| 4   | Two negatives              | `2` / `-2 -3`                  | 6                   |
| 5   | Negative in the middle     | `3` / `-2 3 -4`                | 24                  |
| 6   | All zeros                  | `3` / `0 0 0`                  | 0                   |
| 7   | Odd count of negatives     | `3` / `-1 -1 -1`               | 1                   |
| 8   | Mixed                      | `5` / `2 -5 -2 -4 3`           | 24                  |
| 9   | Alternating signs          | `4` / `-10 10 -10 10`          | 10000               |
| 10  | Zero then positives        | `4` / `-2 0 3 4`               | 12                  |
| 11  | Boundary: 18 tens          | `18` / `10` repeated 18 times  | 1000000000000000000 |
| 12  | Boundary: 18 negative tens | `18` / `-10` repeated 18 times | 1000000000000000000 |
| 13  | Boundary: 17 negative tens | `17` / `-10` repeated 17 times | 10000000000000000   |

**Time Complexity:** O(N)
**Space Complexity:** O(1)

---

## Problem 3: Count Subarrays with Sum K

**Difficulty:** Hard
**Topic:** Arrays, Hashing
**Tags:** hashing, prefix-sum

### Problem Statement

Given an array of integers (which may contain negative numbers) and an integer K, count the number of non-empty contiguous subarrays whose sum equals K.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.
- The third line contains an integer K.

### Output Format

Print a single integer: the number of subarrays with sum K.

### Constraints

- 1 ≤ N ≤ 100000
- -1000 ≤ A[i] ≤ 1000
- -10^9 ≤ K ≤ 10^9
- The answer can exceed 32 bits (use `long`).

### Sample Input

```
3
1 1 1
2
```

### Sample Output

```
2
```

### Explanation

The subarrays `[1, 1]` at positions 0–1 and `[1, 1]` at positions 1–2 both have sum 2.

### Hint

Keep a running prefix sum and a hash map of how many times each prefix sum has appeared (start with sum 0 appearing once). For each position, add `map[prefix - K]` to the answer, then record the current prefix sum. Sliding window does not work because of negative numbers.

### Test Cases

| #   | Type                   | Input                                 | Expected Output |
| --- | ---------------------- | ------------------------------------- | --------------- |
| 1   | Sample                 | `3` / `1 1 1` / `2`                   | 2               |
| 2   | Basic                  | `3` / `1 2 3` / `3`                   | 2               |
| 3   | Edge: single match     | `1` / `3` / `3`                       | 1               |
| 4   | Edge: single, no match | `1` / `3` / `5`                       | 0               |
| 5   | All zeros, K = 0       | `3` / `0 0 0` / `0`                   | 6               |
| 6   | Zeros and negatives    | `3` / `1 -1 0` / `0`                  | 3               |
| 7   | Multiple matches       | `5` / `1 2 1 2 1` / `3`               | 4               |
| 8   | Negatives              | `3` / `-1 -1 1` / `0`                 | 1               |
| 9   | Alternating            | `4` / `2 -2 2 -2` / `0`               | 4               |
| 10  | Whole array only       | `3` / `5 5 5` / `10`                  | 2               |
| 11  | Large, whole array     | N = 100000, every value 1, K = 100000 | 1               |
| 12  | Large, many matches    | N = 100000, every value 0, K = 0      | 5000050000      |

**Time Complexity:** O(N) on average
**Space Complexity:** O(N)

---

## Problem 4: First Missing Positive

**Difficulty:** Hard
**Topic:** Arrays
**Tags:** in-place, cyclic-sort

### Problem Statement

Given an unsorted array of integers, find the smallest positive integer (1, 2, 3, ...) that does not appear in the array.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.

### Output Format

Print a single integer: the smallest missing positive integer.

### Constraints

- 1 ≤ N ≤ 100000
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```
4
3 4 -1 1
```

### Sample Output

```
2
```

### Explanation

1 is present, but 2 is not, so the answer is 2.

### Hint

The answer is always between 1 and N+1. Place each value x (where 1 ≤ x ≤ N) at index x-1 by swapping. Then the first index i where `A[i] != i+1` gives the answer i+1. A hash set also works in O(N) time, but with O(N) space; try for O(1) extra space.

### Test Cases

| #   | Type                      | Input                          | Expected Output |
| --- | ------------------------- | ------------------------------ | --------------- |
| 1   | Sample                    | `4` / `3 4 -1 1`               | 2               |
| 2   | Contains zero             | `3` / `1 2 0`                  | 3               |
| 3   | No small positives        | `5` / `7 8 9 11 12`            | 1               |
| 4   | Edge: single 1            | `1` / `1`                      | 2               |
| 5   | Edge: single 2            | `1` / `2`                      | 1               |
| 6   | Edge: single negative     | `1` / `-5`                     | 1               |
| 7   | Complete 1..N             | `3` / `1 2 3`                  | 4               |
| 8   | Gap in the middle         | `4` / `2 1 3 5`                | 4               |
| 9   | Duplicates                | `3` / `1 1 1`                  | 2               |
| 10  | Negatives and zero        | `4` / `0 -1 3 1`               | 2               |
| 11  | Reverse order             | `5` / `5 4 3 2 1`              | 6               |
| 12  | Boundary: huge value      | `2` / `1000000000 1`           | 2               |
| 13  | Large, values 1 to 100000 | N = 100000, values 1 to 100000 | 100001          |
| 14  | Large, 1 missing          | N = 100000, values 2 to 100001 | 1               |

**Time Complexity:** O(N)
**Space Complexity:** O(1) extra space

---

## Problem 5: Count Inversions

**Difficulty:** Hard
**Topic:** Arrays
**Tags:** divide-and-conquer, merge-sort

### Problem Statement

An inversion is a pair of indices (i, j) with i < j and A[i] > A[j]. Given an array of integers, count the total number of inversions.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.

### Output Format

Print a single integer: the number of inversions.

### Constraints

- 1 ≤ N ≤ 100000
- -10^9 ≤ A[i] ≤ 10^9
- The answer can exceed 32 bits (use `long`).

### Sample Input

```
5
2 4 1 3 5
```

### Sample Output

```
3
```

### Explanation

The inversions are (2, 1), (4, 1) and (4, 3), so the count is 3.

### Hint

Use merge sort. While merging two sorted halves, if an element from the right half is smaller than the current element in the left half, then it forms an inversion with every remaining element of the left half. A nested-loop solution is O(N²) and will time out on large tests.

### Test Cases

| #   | Type                  | Input                                    | Expected Output |
| --- | --------------------- | ---------------------------------------- | --------------- |
| 1   | Sample                | `5` / `2 4 1 3 5`                        | 3               |
| 2   | Fully reversed        | `5` / `5 4 3 2 1`                        | 10              |
| 3   | Already sorted        | `5` / `1 2 3 4 5`                        | 0               |
| 4   | Edge: single element  | `1` / `7`                                | 0               |
| 5   | Edge: all equal       | `3` / `3 3 3`                            | 0               |
| 6   | Two elements          | `2` / `2 1`                              | 1               |
| 7   | Basic                 | `5` / `1 20 6 4 5`                       | 5               |
| 8   | Reversed, even length | `4` / `8 4 2 1`                          | 6               |
| 9   | Duplicates            | `5` / `1 3 2 3 1`                        | 4               |
| 10  | Boundary values       | `2` / `1000000000 -1000000000`           | 1               |
| 11  | Large, sorted         | N = 100000, values 1 to 100000 ascending | 0               |
| 12  | Large, reversed       | N = 100000, values 100000 down to 1      | 4999950000      |

**Time Complexity:** O(N log N)
**Space Complexity:** O(N)

---

## Common Mistakes

- Trapping rain water: forgetting that bars at the edges cannot hold water
- Maximum product: tracking only the maximum, so a negative number breaks the answer (track the minimum too)
- Count subarrays with sum K: using a sliding window, which fails when there are negatives; also forgetting to start the map with sum 0 appearing once
- First missing positive: using extra space when O(1) space is expected, or looping forever when duplicates are swapped
- Count inversions: using `int` for the answer, which overflows on large inputs
- Using nested loops on large inputs, which gives the right answer but exceeds the time limit

## Next Topic

Continue to [03_Strings](../03-strings/easy.md).
