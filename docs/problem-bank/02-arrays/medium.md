# Arrays – Medium

## Overview

Medium array problems need a plan rather than a single loop. You will combine traversal with a technique such as running sums, in-place reversal, or **hashing** (using a hash set or hash map to remember what you have already seen, so lookups take O(1) on average instead of O(N)).

## Prerequisites

- Completed [Easy](./easy.md) array problems
- Nested loops and basic time complexity
- Hash set and hash map basics (insert, lookup, count)

## Hashing Quick Notes

- **Hash set:** stores unique values; answers "have I seen this value before?" in O(1) on average.
- **Hash map:** stores key → value pairs, such as value → count.
- Trade-off: hashing usually reduces time from O(N²) to O(N) but uses O(N) extra space.

## Problem List

| No. | Problem Title                     | Tags                  | Time | Space | Status |
| --- | --------------------------------- | --------------------- | ---- | ----- | ------ |
| 001 | Maximum Subarray Sum              | kadane, dynamic-array | O(N) | O(1)  | Draft  |
| 002 | Rotate an Array to the Right by K | reversal, in-place    | O(N) | O(1)  | Draft  |
| 003 | Pair with Given Sum               | hashing, hash-set     | O(N) | O(N)  | Draft  |
| 004 | First Repeating Element           | hashing, hash-map     | O(N) | O(N)  | Draft  |
| 005 | Subarray with Zero Sum            | hashing, prefix-sum   | O(N) | O(N)  | Draft  |
| 006 | Longest Consecutive Sequence      | hashing, hash-set     | O(N) | O(N)  | Draft  |

---

## Problem 1: Maximum Subarray Sum

**Difficulty:** Medium
**Topic:** Arrays
**Tags:** kadane, dynamic-array

### Problem Statement

Given an array of integers, find the largest possible sum of a non-empty contiguous subarray.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.

### Output Format

Print a single integer: the maximum subarray sum.

### Constraints

- 1 ≤ N ≤ 100000
- -10^4 ≤ A[i] ≤ 10^4

### Sample Input

```
9
-2 1 -3 4 -1 2 1 -5 4
```

### Sample Output

```
6
```

### Explanation

The subarray `[4, -1, 2, 1]` has sum 6, which is the largest among all contiguous subarrays.

### Hint

Keep a running sum. If it becomes negative, it can only hurt the next subarray, so reset it to 0 (but remember to track the best sum seen, including the all-negative case).

### Test Cases

| #   | Type                 | Input                         | Expected Output |
| --- | -------------------- | ----------------------------- | --------------- |
| 1   | Sample               | `9` / `-2 1 -3 4 -1 2 1 -5 4` | 6               |
| 2   | Edge: single element | `1` / `-5`                    | -5              |
| 3   | Edge: all negative   | `3` / `-3 -1 -2`              | -1              |
| 4   | All positive         | `5` / `1 2 3 4 5`             | 15              |
| 5   | All zeros            | `3` / `0 0 0`                 | 0               |
| 6   | Mixed                | `5` / `2 -5 3 -1 4`           | 6               |
| 7   | Whole array is best  | `3` / `5 -2 3`                | 6               |
| 8   | Boundary values      | `3` / `10000 -10000 10000`    | 10000           |
| 9   | Large                | N = 100000, every value 10000 | 1000000000      |

**Time Complexity:** O(N)
**Space Complexity:** O(1)

---

## Problem 2: Rotate an Array to the Right by K

**Difficulty:** Medium
**Topic:** Arrays
**Tags:** reversal, in-place

### Problem Statement

Given an array of N integers and an integer K, rotate the array to the right by K positions.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.
- The third line contains an integer K.

### Output Format

Print the rotated array as N space-separated integers on a single line.

### Constraints

- 1 ≤ N ≤ 100000
- -10^9 ≤ A[i] ≤ 10^9
- 0 ≤ K ≤ 10^9

### Sample Input

```
5
1 2 3 4 5
2
```

### Sample Output

```
4 5 1 2 3
```

### Explanation

Rotating right by 1 gives `5 1 2 3 4`. Rotating right by 1 again gives `4 5 1 2 3`.

### Hint

K can be larger than N, so first reduce it with `K = K % N`. Then try reversing the whole array, then reversing the first K elements, then reversing the remaining N-K elements.

### Test Cases

| #   | Type                 | Input                                 | Expected Output        |
| --- | -------------------- | ------------------------------------- | ---------------------- |
| 1   | Sample               | `5` / `1 2 3 4 5` / `2`               | 4 5 1 2 3              |
| 2   | Edge: single element | `1` / `9` / `3`                       | 9                      |
| 3   | Edge: K = 0          | `5` / `1 2 3 4 5` / `0`               | 1 2 3 4 5              |
| 4   | Edge: K = N          | `5` / `1 2 3 4 5` / `5`               | 1 2 3 4 5              |
| 5   | Edge: K > N          | `5` / `1 2 3 4 5` / `7`               | 4 5 1 2 3              |
| 6   | K = 1                | `4` / `10 20 30 40` / `1`             | 40 10 20 30            |
| 7   | Negatives and zero   | `3` / `-1 0 7` / `2`                  | 0 7 -1                 |
| 8   | Huge K               | `4` / `10 20 30 40` / `1000000000`    | 10 20 30 40            |
| 9   | Large                | N = 100000, values 1 to 100000, K = 1 | 100000 1 2 3 ... 99999 |

**Time Complexity:** O(N)
**Space Complexity:** O(1) (using the three-reversal method)

---

## Problem 3: Pair with Given Sum

**Difficulty:** Medium
**Topic:** Arrays, Hashing
**Tags:** hashing, hash-set

### Problem Statement

Given an array of N integers and a target value, determine whether there exist two elements at different positions in the array whose sum equals the target.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.
- The third line contains an integer T, the target sum.

### Output Format

Print `YES` if such a pair exists, otherwise print `NO`.

### Constraints

- 1 ≤ N ≤ 100000
- -10^9 ≤ A[i] ≤ 10^9
- -2 × 10^9 ≤ T ≤ 2 × 10^9 (use a 64-bit integer type)

### Sample Input

```
6
8 3 5 1 9 2
10
```

### Sample Output

```
YES
```

### Explanation

8 + 2 = 10 (also 1 + 9 = 10), so a valid pair exists.

### Hint

For each element x, the number you need is `T - x`. Check whether it is already in a hash set, then insert x. This also correctly handles using the same element twice, because x is inserted only after the check.

### Test Cases

| #   | Type                          | Input                                        | Expected Output |
| --- | ----------------------------- | -------------------------------------------- | --------------- |
| 1   | Sample                        | `6` / `8 3 5 1 9 2` / `10`                   | YES             |
| 2   | No pair exists                | `4` / `1 2 3 4` / `8`                        | NO              |
| 3   | Edge: single element          | `1` / `5` / `10`                             | NO              |
| 4   | Two equal elements            | `2` / `5 5` / `10`                           | YES             |
| 5   | Same element cannot be reused | `3` / `5 1 2` / `10`                         | NO              |
| 6   | Negative number in pair       | `4` / `-3 4 1 8` / `5`                       | YES             |
| 7   | Target zero with two zeros    | `3` / `0 0 7` / `0`                          | YES             |
| 8   | Pair at the end               | `5` / `1 2 3 4 5` / `9`                      | YES             |
| 9   | Boundary: sum exceeds 32-bit  | `2` / `1000000000 1000000000` / `2000000000` | YES             |
| 10  | Large                         | N = 100000, values 1 to 100000, T = 200001   | NO              |

**Time Complexity:** O(N) on average
**Space Complexity:** O(N)

---

## Problem 4: First Repeating Element

**Difficulty:** Medium
**Topic:** Arrays, Hashing
**Tags:** hashing, hash-map

### Problem Statement

Given an array of positive integers, find the element that repeats and whose **first occurrence** has the smallest index. If no element repeats, print -1.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.

### Output Format

Print a single integer: the first repeating element, or -1 if none exists.

### Constraints

- 1 ≤ N ≤ 100000
- 1 ≤ A[i] ≤ 10^9

### Sample Input

```
7
10 5 3 4 3 5 6
```

### Sample Output

```
5
```

### Explanation

Both 5 and 3 repeat. The first occurrence of 5 is at index 1 and the first occurrence of 3 is at index 2, so 5 is the answer.

### Hint

Count the frequency of every element with a hash map. Then scan the array from left to right and print the first element whose count is greater than 1.

### Test Cases

| #   | Type                     | Input                                               | Expected Output |
| --- | ------------------------ | --------------------------------------------------- | --------------- |
| 1   | Sample                   | `7` / `10 5 3 4 3 5 6`                              | 5               |
| 2   | No repeats               | `5` / `1 2 3 4 5`                                   | -1              |
| 3   | Edge: single element     | `1` / `7`                                           | -1              |
| 4   | All equal                | `4` / `2 2 2 2`                                     | 2               |
| 5   | Several repeating values | `6` / `1 2 3 1 3 2`                                 | 1               |
| 6   | Repeat at the end        | `5` / `4 6 6 4 9`                                   | 4               |
| 7   | Only one repeating value | `8` / `3 1 4 1 5 9 2 6`                             | 1               |
| 8   | Large, no repeats        | N = 100000, values 1 to 100000                      | -1              |
| 9   | Large, every value twice | N = 100000, values 1 to 50000 listed twice in order | 1               |

**Time Complexity:** O(N) on average
**Space Complexity:** O(N)

---

## Problem 5: Subarray with Zero Sum

**Difficulty:** Medium
**Topic:** Arrays, Hashing
**Tags:** hashing, prefix-sum

### Problem Statement

Given an array of integers, determine whether there exists a non-empty contiguous subarray whose sum is 0.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.

### Output Format

Print `YES` if such a subarray exists, otherwise print `NO`.

### Constraints

- 1 ≤ N ≤ 100000
- -10^9 ≤ A[i] ≤ 10^9 (prefix sums can exceed 32 bits, so use a 64-bit integer type)

### Sample Input

```
5
4 2 -3 1 6
```

### Sample Output

```
YES
```

### Explanation

The subarray `[2, -3, 1]` has sum 2 - 3 + 1 = 0.

### Hint

Compute prefix sums as you go and store them in a hash set (starting with 0). If the same prefix sum appears twice, the elements between those two positions add up to 0.

### Test Cases

| #   | Type                                | Input                                    | Expected Output |
| --- | ----------------------------------- | ---------------------------------------- | --------------- |
| 1   | Sample                              | `5` / `4 2 -3 1 6`                       | YES             |
| 2   | Contains a zero                     | `3` / `4 2 0`                            | YES             |
| 3   | All positive                        | `3` / `1 2 3`                            | NO              |
| 4   | Edge: single zero                   | `1` / `0`                                | YES             |
| 5   | Edge: single non-zero               | `1` / `5`                                | NO              |
| 6   | No zero-sum subarray                | `4` / `-3 2 3 1`                         | NO              |
| 7   | Cancelling pair at start            | `4` / `1 -1 5 5`                         | YES             |
| 8   | Prefix sum becomes zero             | `5` / `3 4 -7 3 1`                       | YES             |
| 9   | Boundary: large values, no zero sum | `3` / `1000000000 1000000000 1000000000` | NO              |
| 10  | Boundary: large values, zero sum    | `4` / `1000000000 -1000000000 1 1`       | YES             |

**Time Complexity:** O(N) on average
**Space Complexity:** O(N)

---

## Problem 6: Longest Consecutive Sequence

**Difficulty:** Medium
**Topic:** Arrays, Hashing
**Tags:** hashing, hash-set

### Problem Statement

Given an unsorted array of integers, find the length of the longest sequence of consecutive integers (such as 4, 5, 6, 7) whose values all appear in the array. The elements do not need to be adjacent in the array, and duplicates count only once.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.

### Output Format

Print a single integer: the length of the longest consecutive sequence.

### Constraints

- 1 ≤ N ≤ 100000
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```
6
100 4 200 1 3 2
```

### Sample Output

```
4
```

### Explanation

The numbers 1, 2, 3, 4 form the longest consecutive sequence, with length 4.

### Hint

Put all numbers in a hash set. Start counting only from a number x where `x - 1` is not in the set (the start of a sequence), then keep checking `x + 1`, `x + 2`, and so on. This keeps the work to O(N) overall.

### Test Cases

| #   | Type                          | Input                                            | Expected Output |
| --- | ----------------------------- | ------------------------------------------------ | --------------- |
| 1   | Sample                        | `6` / `100 4 200 1 3 2`                          | 4               |
| 2   | Edge: single element          | `1` / `5`                                        | 1               |
| 3   | Edge: all equal               | `5` / `1 1 1 1 1`                                | 1               |
| 4   | Two sequences                 | `7` / `9 1 4 7 3 2 8`                            | 4               |
| 5   | Negatives and zero            | `5` / `-1 -2 0 1 5`                              | 4               |
| 6   | No consecutive values         | `5` / `10 5 12 3 55`                             | 1               |
| 7   | Duplicates inside sequence    | `10` / `0 3 7 2 5 8 4 6 0 1`                     | 9               |
| 8   | Boundary: far apart           | `2` / `-1000000000 1000000000`                   | 1               |
| 9   | Boundary: adjacent at maximum | `2` / `1000000000 999999999`                     | 2               |
| 10  | Large                         | N = 100000, values 1 to 100000 in shuffled order | 100000          |

**Time Complexity:** O(N) on average
**Space Complexity:** O(N)

---

## Common Mistakes

- Using a 32-bit integer for sums or targets that can exceed 2 × 10^9
- Maximum subarray: starting the best sum at 0, which gives the wrong answer for all-negative arrays
- Rotation: forgetting `K % N` when K is larger than N
- Pair sum: counting the same element twice (check the set _before_ inserting)
- Zero-sum subarray: forgetting to put 0 in the set at the start
- Longest consecutive: starting a count from every element instead of only from sequence starts, which becomes O(N²)

## Next Level

Continue to [Hard](./hard.md).
