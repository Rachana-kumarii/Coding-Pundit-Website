# Hashing – Hard

## Overview

Hard-level hashing problems focus on combining hash maps and hash sets with advanced algorithmic techniques.

These problems involve prefix sums, sliding windows, frequency tracking, mathematical transformations, and efficient lookup strategies.

## Prerequisites

- Completed Hashing – Easy and Medium problems
- Hash Maps and Hash Sets
- Prefix sums
- Sliding window
- Frequency counting
- Arrays and strings
- Two pointers
- Time and space complexity

## Problem List

| No. | Problem Title                              | Tags                              | Time         | Space | Status  |
| --- | ------------------------------------------ | --------------------------------- | ------------ | ----- | ------- |
| 1   | Count Distinct Elements in Every Window    | Hash Map, Sliding Window          | O(N) Average | O(K)  | Pending |
| 2   | Longest Subarray with Sum Divisible by K   | Hash Map, Prefix Sum              | O(N)         | O(K)  | Pending |
| 3   | Subarrays with Exactly K Distinct Integers | Hash Map, Sliding Window          | O(N) Average | O(N)  | Pending |
| 4   | Minimum Window Substring                   | Hash Map, Sliding Window, Strings | O(N + M)     | O(K)  | Pending |
| 5   | Count Pairs with XOR Equal to K            | Hash Map, Bit Manipulation        | O(N) Average | O(N)  | Pending |

---

## Problem 1: Count Distinct Elements in Every Window

**Difficulty:** Hard

**Topic:** Hashing

**Tags:** Hash Map, Sliding Window, Frequency Counting

### Problem Statement

You are given an array of N integers and an integer K.

Consider every continuous subarray of length K, called a window.

For each window, count the number of distinct elements present in it.

Print the distinct count for every window from left to right.

### Input Format

- The first line contains two integers N and K.
- The second line contains N space-separated integers.

If N is 0, the second line is omitted.

### Output Format

Print N - K + 1 integers representing the number of distinct elements in each window, separated by spaces.

Print `INVALID` if K is less than 1 or greater than N.

### Constraints

- 0 ≤ N ≤ 10^5
- 1 ≤ K ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```text
7 4
1 2 1 3 4 2 3
```

### Sample Output

```text
3 4 4 3
```

### Explanation

The windows are:

- `[1, 2, 1, 3]` → 3 distinct elements.
- `[2, 1, 3, 4]` → 4 distinct elements.
- `[1, 3, 4, 2]` → 4 distinct elements.
- `[3, 4, 2, 3]` → 3 distinct elements.

Therefore, the output is `3 4 4 3`.

### Hint

Use a sliding window and a hash map to maintain the frequency of each element in the current window.

When the window moves:

1. Remove the outgoing element.
2. Delete its frequency entry if its frequency becomes zero.
3. Add the incoming element.
4. The number of keys in the frequency map is the distinct count.

### Test Cases

| No. | Input                     | Expected Output |
| --- | ------------------------- | --------------- |
| 1   | `0 1`                     | `INVALID`       |
| 2   | `1 1 / 5`                 | `1`             |
| 3   | `5 1 / 1 2 2 3 3`         | `1 1 1 1 1`     |
| 4   | `5 5 / 1 2 1 3 2`         | `3`             |
| 5   | `6 3 / 1 2 1 3 4 2`       | `2 3 3 3`       |
| 6   | `7 4 / 1 2 1 3 4 2 3`     | `3 4 4 3`       |
| 7   | `5 2 / 0 0 0 0 0`         | `1 1 1 1`       |
| 8   | `6 3 / -1 -2 -1 -3 -2 -3` | `2 3 3 2`       |
| 9   | `4 5 / 1 2 3 4`           | `INVALID`       |
| 10  | `5 2 / 1 2 3 4 5`         | `2 2 2 2`       |

### Complexity Analysis

- **Time Complexity:** O(N) average, because each element enters and leaves the window at most once.
- **Space Complexity:** O(K), for storing frequencies of elements in the current window.

---

## Problem 2: Longest Subarray with Sum Divisible by K

**Difficulty:** Hard

**Topic:** Hashing

**Tags:** Hash Map, Prefix Sum, Modular Arithmetic

### Problem Statement

You are given an array of N integers and a positive integer K.

Find the length of the longest continuous subarray whose sum is divisible by K.

The array may contain positive numbers, negative numbers, and zero.

If no non-empty subarray has a sum divisible by K, print `0`.

### Input Format

- The first line contains two integers N and K.
- The second line contains N space-separated integers.

If N is 0, the second line is omitted.

### Output Format

Print a single integer representing the maximum length of a subarray whose sum is divisible by K.

Print `0` if no such subarray exists.

### Constraints

- 0 ≤ N ≤ 10^5
- 1 ≤ K ≤ 10^9
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```text
6 3
2 7 6 1 4 5
```

### Sample Output

```text
4
```

### Explanation

The subarray `[7, 6, 1, 4]` has sum:

7 + 6 + 1 + 4 = 18

Since 18 is divisible by 3, this subarray is valid.

Its length is 4, which is the maximum possible length.

### Hint

Use prefix sums and a hash map.

If two prefix sums have the same remainder when divided by K, the sum of the elements between those positions is divisible by K.

Store the earliest index at which each remainder appears.

Normalize negative remainders so that they fall between 0 and K - 1.

Initially, store remainder 0 at index -1.

### Test Cases

| No. | Input               | Expected Output |
| --- | ------------------- | --------------- |
| 1   | `0 3`               | `0`             |
| 2   | `1 5 / 10`          | `1`             |
| 3   | `4 5 / 1 2 3 4`     | `4`             |
| 4   | `5 3 / 2 7 6 1 4`   | `4`             |
| 5   | `5 4 / 1 2 3 4 5`   | `3`             |
| 6   | `5 3 / -1 2 3 -3 1` | `4`             |
| 7   | `4 7 / 1 2 3 4`     | `2`             |
| 8   | `6 5 / 5 0 0 0 0 1` | `5`             |
| 9   | `5 1 / 1 -2 3 -4 5` | `5`             |
| 10  | `6 4 / 2 2 2 2 2 2` | `6`             |

### Complexity Analysis

- **Time Complexity:** O(N), for calculating prefix sums and checking remainders.
- **Space Complexity:** O(min(N, K)), for storing the first occurrence of each remainder.

---

## Problem 3: Subarrays with Exactly K Distinct Integers

**Difficulty:** Hard

**Topic:** Hashing

**Tags:** Hash Map, Sliding Window, Two Pointers

### Problem Statement

You are given an array of N integers and a positive integer K.

Count the number of continuous subarrays that contain exactly K distinct integers.

A subarray must contain one or more consecutive elements.

Two subarrays are considered different if they have different starting or ending positions.

### Input Format

- The first line contains two integers N and K.
- The second line contains N space-separated integers.

If N is 0, the second line is omitted.

### Output Format

Print a single integer representing the number of subarrays containing exactly K distinct integers.

### Constraints

- 0 ≤ N ≤ 10^5
- 1 ≤ K ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```text
5 2
1 2 1 2 3
```

### Sample Output

```text
7
```

### Explanation

The valid subarrays are:

1. `[1, 2]` at indices 0 to 1.
2. `[1, 2, 1]` at indices 0 to 2.
3. `[1, 2, 1, 2]` at indices 0 to 3.
4. `[2, 1]` at indices 1 to 2.
5. `[2, 1, 2]` at indices 1 to 3.
6. `[1, 2]` at indices 2 to 3.
7. `[2, 3]` at indices 3 to 4.

Therefore, the answer is 7.

### Hint

Use the relationship:

`Exactly K = At most K - At most (K - 1)`

Create a sliding-window function that counts subarrays containing at most K distinct integers.

Use a frequency hash map to maintain the current window.

### Test Cases

| No. | Input                  | Expected Output |
| --- | ---------------------- | --------------- |
| 1   | `0 1`                  | `0`             |
| 2   | `1 1 / 5`              | `1`             |
| 3   | `4 1 / 1 1 1 1`        | `10`            |
| 4   | `5 2 / 1 2 1 2 3`      | `7`             |
| 5   | `5 3 / 1 2 3 4 5`      | `3`             |
| 6   | `5 2 / 1 1 2 2 3`      | `6`             |
| 7   | `4 3 / 1 2 3 4`        | `2`             |
| 8   | `4 5 / 1 2 3 4`        | `0`             |
| 9   | `5 2 / -1 -2 -1 -2 -1` | `10`            |
| 10  | `6 2 / 1 2 1 3 2 2`    | `6`             |

### Complexity Analysis

- **Time Complexity:** O(N) average, because each sliding-window function processes every element at most twice.
- **Space Complexity:** O(N), for storing element frequencies.

---

## Problem 4: Minimum Window Substring

**Difficulty:** Hard

**Topic:** Hashing

**Tags:** Hash Map, Sliding Window, Strings, Two Pointers

### Problem Statement

You are given two strings S and T.

Find the smallest substring of S that contains every character of T with at least the same frequency as it appears in T.

The substring must contain all required characters, including repeated occurrences.

If multiple minimum-length windows exist, return the one with the smallest starting index.

If no valid window exists, print `-1`.

Character comparison is case-sensitive.

### Input Format

- The first line contains string S.
- The second line contains string T.

Both strings contain only English alphabet characters, `a-z` and `A-Z`.

### Output Format

Print the minimum-length valid substring.

Print `-1` if no valid substring exists.

### Constraints

- 1 ≤ |S| ≤ 10^5
- 1 ≤ |T| ≤ 10^5
- Both strings contain only English alphabet characters, `a-z` and `A-Z`.

### Sample Input

```text
ADOBECODEBANC
ABC
```

### Sample Output

```text
BANC
```

### Explanation

The substring `BANC` contains:

- B once
- A once
- N once
- C once

It contains all the required characters A, B, and C.

Its length is 4, and no shorter valid substring exists.

### Hint

Use a sliding window and two frequency maps:

- One map stores the required character frequencies.
- Another map stores the frequencies inside the current window.

Expand the right side of the window until all required characters are satisfied.

Then shrink the left side as much as possible while keeping the window valid.

### Test Cases

| No. | Input                     | Expected Output |
| --- | ------------------------- | --------------- |
| 1   | `a / a`                   | `a`             |
| 2   | `a / b`                   | `-1`            |
| 3   | `ADOBECODEBANC / ABC`     | `BANC`          |
| 4   | `aa / aa`                 | `aa`            |
| 5   | `aabdec / abc`            | `abdec`         |
| 6   | `ab / aab`                | `-1`            |
| 7   | `abac / c`                | `c`             |
| 8   | `AAABBC / AABC`           | `AABBC`         |
| 9   | `aAaBb / AB`              | `AaB`           |
| 10  | `cabwefgewcwaefgcf / cae` | `cwae`          |

### Complexity Analysis

Let N be the length of S and M be the length of T.

- **Time Complexity:** O(N + M), for building frequency counts and processing the sliding window.
- **Space Complexity:** O(K), where K is the number of possible characters.

---

## Problem 5: Count Pairs with XOR Equal to K

**Difficulty:** Hard

**Topic:** Hashing

**Tags:** Hash Map, Bit Manipulation, Arrays

### Problem Statement

You are given an array of N non-negative integers and an integer K.

Count the number of pairs of indices `(i, j)` satisfying:

- i is less than j.
- The bitwise XOR of A[i] and A[j] is equal to K.

Each pair of indices must be counted exactly once.

Duplicate values at different indices must be treated as separate elements.

### Input Format

- The first line contains two integers N and K.
- The second line contains N space-separated non-negative integers.

If N is 0, the second line is omitted.

### Output Format

Print a single integer representing the total number of valid pairs.

### Constraints

- 0 ≤ N ≤ 10^5
- 0 ≤ A[i] ≤ 10^9
- 0 ≤ K ≤ 10^9

### Sample Input

```text
5 5
1 4 2 7 6
```

### Sample Output

```text
2
```

### Explanation

The valid pairs are:

- `1 XOR 4 = 5`
- `2 XOR 7 = 5`

Therefore, the total number of valid pairs is 2.

### Hint

Use a hash map to store the frequency of previously visited numbers.

For every element x, calculate:

`required = x XOR K`

The number of previous occurrences of `required` gives the number of valid pairs ending at the current index.

After checking, insert the current element into the frequency map.

### Test Cases

| No. | Input                                                 | Expected Output |
| --- | ----------------------------------------------------- | --------------- |
| 1   | `0 5`                                                 | `0`             |
| 2   | `1 0 / 5`                                             | `0`             |
| 3   | `2 5 / 1 4`                                           | `1`             |
| 4   | `4 0 / 7 7 7 7`                                       | `6`             |
| 5   | `5 5 / 1 4 2 7 6`                                     | `2`             |
| 6   | `5 1 / 1 0 1 0 1`                                     | `6`             |
| 7   | `4 3 / 1 2 3 0`                                       | `2`             |
| 8   | `5 7 / 0 7 1 6 2`                                     | `2`             |
| 9   | `4 100 / 1 2 3 4`                                     | `0`             |
| 10  | `5 1073741823 / 0 1073741823 1 1073741822 1073741823` | `3`             |

### Complexity Analysis

- **Time Complexity:** O(N) average, using a hash map.
- **Space Complexity:** O(N), for storing frequencies of previously visited elements.

---

## Common Mistakes

- Forgetting to remove an outgoing element from the sliding-window frequency map.
- Keeping elements with zero frequency in the distinct-element count.
- Forgetting to normalize negative remainders in modular prefix sum problems.
- Confusing exactly K distinct elements with at most K distinct elements.
- Counting the same subarray more than once.
- Ignoring repeated characters in Minimum Window Substring.
- Updating the minimum window without checking the required tie-breaking rule.
- Counting XOR pairs before inserting the current element into the frequency map, which avoids pairing an index with itself.
- Using an integer type that cannot hold large subarray counts.
- Assuming all hashing operations are guaranteed O(1); expected average complexity is O(1).

## Next Level

After completing Hashing – Hard, proceed to [Trees – Easy](../11-trees/easy.md) to begin learning tree data structures and traversals.
