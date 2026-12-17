# Arrays – Easy

## Overview

Easy array problems build the basics: traversing an array, reading elements, and using simple loops and conditions. No advanced algorithms are needed. Most problems can be solved in a single pass.

## Prerequisites

- Variables, loops, and conditionals
- Array declaration, indexing, and input/output

## Problem List

| No. | Problem Title                         | Tags                  | Time | Space | Status |
| --- | ------------------------------------- | --------------------- | ---- | ----- | ------ |
| 001 | Find the Largest Number in an Array   | traversal, maximum    | O(N) | O(1)  | Draft  |
| 002 | Find the Smallest Element in an Array | traversal, minimum    | O(N) | O(1)  | Draft  |
| 003 | Reverse an Array                      | two-pointer, in-place | O(N) | O(1)  | Draft  |

---

## Problem 1: Find the Largest Number in an Array

**Difficulty:** Easy
**Topic:** Arrays
**Tags:** traversal, maximum

### Problem Statement

Given an array of integers, find the largest element present in the array.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.

### Output Format

Print a single integer: the largest element of the array.

### Constraints

- 1 ≤ N ≤ 100000
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```
5
12 45 7 89 23
```

### Sample Output

```
89
```

### Explanation

Comparing all elements, 89 is greater than every other element, so it is the largest.

### Hint

Start with the first element as your current maximum, then compare it with each remaining element.

### Test Cases

| #   | Type                  | Input                                       | Expected Output |
| --- | --------------------- | ------------------------------------------- | --------------- |
| 1   | Sample                | `5` / `12 45 7 89 23`                       | 89              |
| 2   | Edge: single element  | `1` / `42`                                  | 42              |
| 3   | Edge: all negative    | `4` / `-18 -4 -50 -9`                       | -4              |
| 4   | Edge: all equal       | `4` / `6 6 6 6`                             | 6               |
| 5   | Edge: contains zero   | `3` / `-25 0 -11`                           | 0               |
| 6   | Max at start          | `6` / `100 90 80 70 60 50`                  | 100             |
| 7   | Max at end            | `6` / `1 2 3 4 5 6`                         | 6               |
| 8   | Boundary values       | `2` / `-1000000000 1000000000`              | 1000000000      |
| 9   | Boundary: all minimum | `3` / `-1000000000 -1000000000 -1000000000` | -1000000000     |
| 10  | Large                 | N = 100000, values 1 to 100000 in order     | 100000          |

**Time Complexity:** O(N)
**Space Complexity:** O(1)

---

## Problem 2: Find the Smallest Element in an Array

**Difficulty:** Easy
**Topic:** Arrays
**Tags:** traversal, minimum

### Problem Statement

Given an array of integers, find the smallest element present in the array.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.

### Output Format

Print a single integer: the smallest element of the array.

### Constraints

- 1 ≤ N ≤ 100000
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```
5
15 8 25 3 12
```

### Sample Output

```
3
```

### Explanation

Comparing all elements, 3 is smaller than every other element, so it is the smallest.

### Hint

Start with the first element as your current minimum, then update it whenever you find a smaller value.

### Test Cases

| #   | Type                     | Input                               | Expected Output |
| --- | ------------------------ | ----------------------------------- | --------------- |
| 1   | Sample                   | `5` / `15 8 25 3 12`                | 3               |
| 2   | Edge: single element     | `1` / `7`                           | 7               |
| 3   | Edge: all negative       | `3` / `-5 -12 -2`                   | -12             |
| 4   | Edge: all equal          | `3` / `4 4 4`                       | 4               |
| 5   | Edge: contains zero      | `4` / `0 5 9 2`                     | 0               |
| 6   | Boundary values          | `2` / `-1000000000 1000000000`      | -1000000000     |
| 7   | Min at start (ascending) | `5` / `1 2 3 4 5`                   | 1               |
| 8   | Min at end (descending)  | `5` / `5 4 3 2 1`                   | 1               |
| 9   | Large                    | N = 100000, values 100000 down to 1 | 1               |

**Time Complexity:** O(N)
**Space Complexity:** O(1)

---

## Problem 3: Reverse an Array

**Difficulty:** Easy
**Topic:** Arrays
**Tags:** two-pointer, in-place

### Problem Statement

Given an array of integers, reverse the order of its elements.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.

### Output Format

Print the reversed array as N space-separated integers on a single line.

### Constraints

- 1 ≤ N ≤ 100000
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```
5
1 2 3 4 5
```

### Sample Output

```
5 4 3 2 1
```

### Explanation

The first element becomes the last, the second becomes the second-last, and so on.

### Hint

Use two pointers, one at the start and one at the end. Swap the elements and move the pointers towards each other until they meet.

### Test Cases

| #   | Type                 | Input                                   | Expected Output        |
| --- | -------------------- | --------------------------------------- | ---------------------- |
| 1   | Sample               | `5` / `1 2 3 4 5`                       | 5 4 3 2 1              |
| 2   | Edge: single element | `1` / `10`                              | 10                     |
| 3   | Edge: duplicates     | `3` / `2 2 3`                           | 3 2 2                  |
| 4   | Negative and zero    | `3` / `-1 0 5`                          | 5 0 -1                 |
| 5   | Two elements         | `2` / `1 2`                             | 2 1                    |
| 6   | All equal            | `4` / `7 7 7 7`                         | 7 7 7 7                |
| 7   | Palindrome array     | `6` / `1 2 3 3 2 1`                     | 1 2 3 3 2 1            |
| 8   | Boundary values      | `2` / `-1000000000 1000000000`          | 1000000000 -1000000000 |
| 9   | Large                | N = 100000, values 1 to 100000 in order | 100000 down to 1       |

**Time Complexity:** O(N)
**Space Complexity:** O(1) auxiliary space (in-place reversal)

---

## Common Mistakes

- Initializing max or min to 0 when the array can contain negative numbers
- Off-by-one errors in loop bounds (`<` vs `<=`)
- Printing the array in the wrong format (extra brackets or commas)
- Reversing the array twice by looping over all N elements instead of N/2 swaps

## Next Level

Continue to [Medium](./medium.md).
