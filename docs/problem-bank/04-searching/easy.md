# Searching – Easy

## Overview

Easy searching problems introduce the two basic ways to find a value: checking every element (linear search) and repeatedly halving a sorted array (binary search). You will also see binary search used on a number range instead of an array.

## Prerequisites

- Completed the Easy [Arrays](../02-arrays/easy.md) problems
- Loops, conditionals and basic input and output
- Understanding of sorted order

## Problem List

| No. | Problem Title                        | Tags                            | Time     | Space | Status |
| --- | ------------------------------------ | ------------------------------- | -------- | ----- | ------ |
| 001 | Linear Search                        | traversal, searching            | O(N)     | O(1)  | Draft  |
| 002 | Binary Search                        | binary-search, searching        | O(log N) | O(1)  | Draft  |
| 003 | Integer Square Root                  | binary-search, math             | O(log N) | O(1)  | Draft  |
| 004 | Count Zeros in a Sorted Binary Array | binary-search, first-occurrence | O(log N) | O(1)  | Draft  |

---

## Problem 1: Linear Search

**Difficulty:** Easy
**Topic:** Searching
**Tags:** traversal, searching

### Problem Statement

Given an array of integers and a value X, find the index (0-based) of the first occurrence of X in the array. If X is not present, print -1.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.
- The third line contains the integer X.

### Output Format

Print the index of the first occurrence of X, or -1.

### Constraints

- 1 ≤ N ≤ 100000
- -10^9 ≤ A[i], X ≤ 10^9

### Sample Input

```
5
12 45 7 89 23
7
```

### Sample Output

```
2
```

### Explanation

7 is at index 2 (indexes start at 0).

### Hint

Check the elements one by one from left to right and stop at the first match.

### Test Cases

| #   | Type                            | Input                                               | Expected Output |
| --- | ------------------------------- | --------------------------------------------------- | --------------- |
| 1   | Sample                          | `5` / `12 45 7 89 23` / `7`                         | 2               |
| 2   | Edge: single element, found     | `1` / `5` / `5`                                     | 0               |
| 3   | Edge: single element, not found | `1` / `5` / `3`                                     | -1              |
| 4   | First occurrence of a duplicate | `3` / `5 3 5` / `5`                                 | 0               |
| 5   | Last element                    | `4` / `1 2 3 4` / `4`                               | 3               |
| 6   | Not present                     | `3` / `1 2 3` / `9`                                 | -1              |
| 7   | Negative numbers                | `3` / `-4 -1 -9` / `-9`                             | 2               |
| 8   | Boundary values                 | `2` / `-1000000000 1000000000` / `1000000000`       | 1               |
| 9   | Large, last element             | N = 100000, values 1 to 100000 in order; X = 100000 | 99999           |
| 10  | Large, not present              | N = 100000, values 1 to 100000 in order; X = 0      | -1              |

**Time Complexity:** O(N)
**Space Complexity:** O(1)

---

## Problem 2: Binary Search

**Difficulty:** Easy
**Topic:** Searching
**Tags:** binary-search, searching

### Problem Statement

Given an array of distinct integers sorted in ascending order and a value X, find the index (0-based) of X using binary search. If X is not present, print -1.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.
- The third line contains the integer X.

### Output Format

Print the index of X, or -1 if it is not present.

### Constraints

- 1 ≤ N ≤ 100000
- -10^9 ≤ A[i], X ≤ 10^9
- The array is sorted in strictly ascending order.

### Sample Input

```
7
2 5 8 12 16 23 38
23
```

### Sample Output

```
5
```

### Explanation

23 is at index 5. Binary search checks the middle element and discards half of the array each step.

### Hint

Keep two pointers `low` and `high`. Compare X with the middle element. If X is larger, move `low` to `mid + 1`. If smaller, move `high` to `mid - 1`.

### Test Cases

| #   | Type                            | Input                                      | Expected Output |
| --- | ------------------------------- | ------------------------------------------ | --------------- |
| 1   | Sample                          | `7` / `2 5 8 12 16 23 38` / `23`           | 5               |
| 2   | Edge: single element, found     | `1` / `7` / `7`                            | 0               |
| 3   | Edge: single element, not found | `1` / `7` / `8`                            | -1              |
| 4   | First element                   | `4` / `1 3 5 7` / `1`                      | 0               |
| 5   | Last element                    | `4` / `1 3 5 7` / `7`                      | 3               |
| 6   | Smaller than all                | `3` / `10 20 30` / `5`                     | -1              |
| 7   | Larger than all                 | `3` / `10 20 30` / `40`                    | -1              |
| 8   | Between two elements            | `3` / `10 20 30` / `25`                    | -1              |
| 9   | Negative numbers                | `5` / `-9 -4 -1 0 6` / `-4`                | 1               |
| 10  | Large, found in the middle      | N = 100000, values 1 to 100000; X = 50000  | 49999           |
| 11  | Large, not found                | N = 100000, values 1 to 100000; X = 100001 | -1              |

**Time Complexity:** O(log N)
**Space Complexity:** O(1)

---

## Problem 3: Integer Square Root

**Difficulty:** Easy
**Topic:** Searching
**Tags:** binary-search, math

### Problem Statement

Given a non-negative integer N, find the largest integer R such that R × R ≤ N. This is the square root of N rounded down. Do not use a built-in square root function.

### Input Format

- The first line contains the integer N.

### Output Format

Print the integer R.

### Constraints

- 0 ≤ N ≤ 10^18 (use a 64-bit integer type)

### Sample Input

```
8
```

### Sample Output

```
2
```

### Explanation

2 × 2 = 4 ≤ 8, but 3 × 3 = 9 > 8, so the answer is 2.

### Hint

Binary search the answer R between 0 and a safe upper limit (for example 10^9). Be careful: R × R can overflow a 32-bit integer.

### Test Cases

| #   | Type                               | Input                              | Expected Output |
| --- | ---------------------------------- | ---------------------------------- | --------------- |
| 1   | Sample                             | `8`                                | 2               |
| 2   | Edge: zero                         | `0`                                | 0               |
| 3   | Edge: one                          | `1`                                | 1               |
| 4   | Perfect square                     | `16`                               | 4               |
| 5   | Just below a perfect square        | `15`                               | 3               |
| 6   | Two                                | `2`                                | 1               |
| 7   | Just below 100                     | `99`                               | 9               |
| 8   | Large perfect square               | N = 1000000000000000000 (10^18)    | 1000000000      |
| 9   | Large, just below a perfect square | N = 999999999999999999 (10^18 - 1) | 999999999       |

**Time Complexity:** O(log N)
**Space Complexity:** O(1)

---

## Problem 4: Count Zeros in a Sorted Binary Array

**Difficulty:** Easy
**Topic:** Searching
**Tags:** binary-search, first-occurrence

### Problem Statement

You are given an array that contains only 0s and 1s, sorted in non-decreasing order (all the 0s come first, then all the 1s). Count how many 0s the array contains.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.

### Output Format

Print the number of 0s in the array.

### Constraints

- 1 ≤ N ≤ 100000
- A[i] is either 0 or 1
- The array is sorted in non-decreasing order.

### Sample Input

```
6
0 0 0 1 1 1
```

### Sample Output

```
3
```

### Explanation

The first three elements are 0, so the answer is 3.

### Hint

Because the array is sorted, the number of 0s equals the index of the first 1. Find that index with binary search. If there is no 1, the answer is N.

### Test Cases

| #   | Type                 | Input                                    | Expected Output |
| --- | -------------------- | ---------------------------------------- | --------------- |
| 1   | Sample               | `6` / `0 0 0 1 1 1`                      | 3               |
| 2   | Edge: single 0       | `1` / `0`                                | 1               |
| 3   | Edge: single 1       | `1` / `1`                                | 0               |
| 4   | All zeros            | `4` / `0 0 0 0`                          | 4               |
| 5   | All ones             | `4` / `1 1 1 1`                          | 0               |
| 6   | One zero, rest ones  | `5` / `0 1 1 1 1`                        | 1               |
| 7   | One one at the end   | `5` / `0 0 0 0 1`                        | 4               |
| 8   | Two elements         | `2` / `0 1`                              | 1               |
| 9   | Large, half and half | N = 100000, `0` x 50000 then `1` x 50000 | 50000           |
| 10  | Large, all ones      | N = 100000, every element is 1           | 0               |

**Time Complexity:** O(log N)
**Space Complexity:** O(1)

---

## Common Mistakes

- Binary search: computing `mid` as `(low + high) / 2`, which can overflow in some languages (use `low + (high - low) / 2`)
- Binary search: using `low < high` where `low <= high` is needed, or the other way round, which skips elements or loops forever
- Binary search: forgetting that the array must be sorted
- Integer square root: multiplying `mid * mid` in a 32-bit integer, which overflows (use `long`)
- Count zeros: forgetting the case where the array has no 1 (the answer is N) or no 0 (the answer is 0)
- Printing the value instead of the index, or a 1-based index instead of a 0-based one

## Next Level

Continue to [Medium](./medium.md).
