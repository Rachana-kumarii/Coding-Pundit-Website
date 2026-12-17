# Hashing – Medium

## Overview

Medium-level hashing problems focus on using hash maps and hash sets to solve array and string problems efficiently.

These problems introduce prefix sums, pair searching, grouping, and frequency-based techniques.

## Prerequisites

- Completed Hashing – Easy problems
- Arrays and strings
- Hash Maps and Hash Sets
- Frequency counting
- Prefix sums
- Sorting
- Time and space complexity

## Problem List

| No. | Problem Title                        | Tags                 | Time         | Space    | Status  |
| --- | ------------------------------------ | -------------------- | ------------ | -------- | ------- |
| 1   | Two Sum                              | Hash Map, Arrays     | O(N)         | O(N)     | Pending |
| 2   | Subarray Sum Equals K                | Hash Map, Prefix Sum | O(N)         | O(N)     | Pending |
| 3   | Group Anagrams                       | Hash Map, Strings    | O(N × K)     | O(N × K) | Pending |
| 4   | Longest Consecutive Sequence         | Hash Set, Arrays     | O(N) Average | O(N)     | Pending |
| 5   | Count Subarrays with Equal 0s and 1s | Hash Map, Prefix Sum | O(N)         | O(N)     | Pending |

---

## Problem 1: Two Sum

**Difficulty:** Medium

**Topic:** Hashing

**Tags:** Hash Map, Arrays, Searching

### Problem Statement

You are given an array of N integers and an integer target.

Find two distinct elements whose sum is equal to the target.

Return their zero-based indices.

If multiple valid pairs exist, return the pair whose second index is smallest. If there is still a choice, return the pair whose first index is smallest.

The first index must always be smaller than the second index.

If no valid pair exists, print `-1`.

### Input Format

- The first line contains two integers N and target.
- The second line contains N space-separated integers.

If N is 0, the second line is omitted.

### Output Format

Print the two indices separated by a space.

Print `-1` if no valid pair exists.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9
- -2 × 10^9 ≤ target ≤ 2 × 10^9

### Sample Input

```text
6 9
2 7 11 15 3 6
```

### Sample Output

```text
0 1
```

### Explanation

The elements at indices 0 and 1 are 2 and 7.

Their sum is:

2 + 7 = 9

Therefore, the answer is `0 1`.

### Hint

Use a hash map to store previously visited values and their earliest indices.

For each element, calculate its complement:

`complement = target - currentElement`

Check whether the complement has already appeared.

To satisfy the tie-breaking rule, scan the second index from left to right and store the earliest index of each value.

### Test Cases

| No. | Input                                      | Expected Output |
| --- | ------------------------------------------ | --------------- |
| 1   | `0 5`                                      | `-1`            |
| 2   | `1 10 / 10`                                | `-1`            |
| 3   | `4 9 / 2 7 4 5`                            | `0 1`           |
| 4   | `5 6 / 3 3 2 4 2`                          | `0 1`           |
| 5   | `4 10 / 1 2 3 4`                           | `-1`            |
| 6   | `5 0 / -3 1 3 -1 5`                        | `0 2`           |
| 7   | `6 12 / 5 7 5 7 6 6`                       | `0 1`           |
| 8   | `4 8 / 4 4 4 4`                            | `0 1`           |
| 9   | `5 5 / 1 4 2 3 0`                          | `0 1`           |
| 10  | `4 2000000000 / 1000000000 1000000000 0 5` | `0 1`           |

### Complexity Analysis

- **Time Complexity:** O(N) average, using a hash map.
- **Space Complexity:** O(N), for storing previously visited values.

---

## Problem 2: Subarray Sum Equals K

**Difficulty:** Medium

**Topic:** Hashing

**Tags:** Hash Map, Prefix Sum, Arrays

### Problem Statement

You are given an array of N integers and an integer K.

Find the total number of continuous subarrays whose sum is exactly equal to K.

A subarray must contain one or more consecutive elements.

The array may contain positive, negative, and zero values.

### Input Format

- The first line contains two integers N and K.
- The second line contains N space-separated integers.

If N is 0, the second line is omitted.

### Output Format

Print a single integer representing the number of continuous subarrays whose sum is exactly K.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9
- -10^14 ≤ K ≤ 10^14

### Sample Input

```text
5 3
1 2 3 -2 2
```

### Sample Output

```text
4
```

### Explanation

The subarrays whose sum equals 3 are:

1. `[1, 2]`
2. `[3]`
3. `[3, -2, 2]`
4. `[2, 3, -2]`

Therefore, the total count is 4.

### Hint

Use prefix sums and a hash map.

If the current prefix sum is P, then a previous prefix sum equal to `P - K` indicates a subarray whose sum is K.

Store the frequency of each prefix sum.

Initially, store prefix sum 0 with frequency 1.

### Test Cases

| No. | Input                 | Expected Output |
| --- | --------------------- | --------------- |
| 1   | `0 5`                 | `0`             |
| 2   | `1 5 / 5`             | `1`             |
| 3   | `5 3 / 1 2 3 -2 2`    | `4`             |
| 4   | `5 0 / 0 0 0 0 0`     | `15`            |
| 5   | `4 3 / 1 1 1 1`       | `2`             |
| 6   | `5 0 / 1 -1 1 -1 1`   | `6`             |
| 7   | `4 5 / 1 2 3 4`       | `1`             |
| 8   | `4 2 / 3 -1 2 -2`     | `3`             |
| 9   | `3 -1 / -1 -1 -1`     | `3`             |
| 10  | `6 7 / 2 5 -1 3 2 -4` | `3`             |

### Complexity Analysis

- **Time Complexity:** O(N) average, using prefix sums and a hash map.
- **Space Complexity:** O(N), for storing prefix sum frequencies.

---

## Problem 3: Group Anagrams

**Difficulty:** Medium

**Topic:** Hashing

**Tags:** Hash Map, Strings, Frequency Counting

### Problem Statement

You are given N strings consisting only of lowercase English letters.

Group all anagrams together.

Two strings are anagrams if they contain exactly the same characters with the same frequencies, regardless of their order.

Print the groups in the order in which their first member appears in the input.

Within each group, print the strings in their original input order.

Each input string must appear in exactly one group.

### Input Format

- The first line contains an integer N.
- Each of the next N lines contains one string.

If N is 0, there are no additional lines.

### Output Format

For each group, print all its strings on one line, separated by spaces.

Print groups in the order of their first appearance.

Print `EMPTY` if N is 0.

### Constraints

- 0 ≤ N ≤ 10^4
- 1 ≤ length of each string ≤ 100
- Each string contains only lowercase English letters.

### Sample Input

```text
6
eat
tea
tan
ate
nat
bat
```

### Sample Output

```text
eat tea ate
tan nat
bat
```

### Explanation

- `eat`, `tea`, and `ate` contain the same characters, so they form the first group.
- `tan` and `nat` form the second group.
- `bat` forms the third group.

The groups are printed according to the first appearance of their members.

### Hint

Use a hash map to group strings by a common key.

One possible key is the frequency of all 26 lowercase English letters.

Strings with identical frequency keys belong to the same group.

Maintain the order of first appearance of each group.

### Test Cases

| No. | Input                             | Expected Output                 |
| --- | --------------------------------- | ------------------------------- |
| 1   | `0`                               | `EMPTY`                         |
| 2   | `1 / abc`                         | `abc`                           |
| 3   | `4 / ab / ba / cd / dc`           | `ab ba` then `cd dc`            |
| 4   | `5 / eat / tea / tan / ate / nat` | `eat tea ate` then `tan nat`    |
| 5   | `4 / a / b / a / b`               | `a a` then `b b`                |
| 6   | `3 / listen / silent / enlist`    | `listen silent enlist`          |
| 7   | `4 / abc / bca / cab / xyz`       | `abc bca cab` then `xyz`        |
| 8   | `5 / ab / ba / abc / cba / bac`   | `ab ba` then `abc cba bac`      |
| 9   | `3 / aab / aba / baa`             | `aab aba baa`                   |
| 10  | `4 / abc / def / ghi / cba`       | `abc cba` then `def` then `ghi` |

### Complexity Analysis

Let N be the number of strings and L be the maximum length of a string.

- **Time Complexity:** O(N × L), using a 26-character frequency key for each string.
- **Space Complexity:** O(N × L), for storing the groups and their strings.

---

## Problem 4: Longest Consecutive Sequence

**Difficulty:** Medium

**Topic:** Hashing

**Tags:** Hash Set, Arrays, Sequence

### Problem Statement

You are given an unsorted array of N integers.

Find the length of the longest sequence of consecutive integers.

The elements in the sequence must differ by exactly 1.

The sequence does not need to appear in consecutive positions in the original array.

Duplicate values must not increase the sequence length.

If the array is empty, print 0.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers.

If N is 0, the second line is omitted.

### Output Format

Print a single integer representing the length of the longest consecutive sequence.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```text
9
100 4 200 1 3 2 2 5 6
```

### Sample Output

```text
6
```

### Explanation

The longest consecutive sequence is:

`1, 2, 3, 4, 5, 6`

Its length is 6.

The duplicate value 2 is counted only once.

### Hint

Insert all array elements into a hash set.

For each element, check whether its predecessor exists.

If the predecessor does not exist, that element is the beginning of a consecutive sequence.

Count consecutive elements from that starting value and maintain the maximum length.

### Test Cases

| No. | Input                                          | Expected Output |
| --- | ---------------------------------------------- | --------------- |
| 1   | `0`                                            | `0`             |
| 2   | `1 / 5`                                        | `1`             |
| 3   | `5 / 1 2 3 4 5`                                | `5`             |
| 4   | `6 / 100 4 200 1 3 2`                          | `4`             |
| 5   | `5 / 10 10 10 10 10`                           | `1`             |
| 6   | `6 / -3 -2 -1 0 1 2`                           | `6`             |
| 7   | `7 / 1 9 3 10 4 20 2`                          | `4`             |
| 8   | `5 / 0 -1 1 2 -2`                              | `5`             |
| 9   | `6 / 5 4 3 2 1 0`                              | `6`             |
| 10  | `8 / 1000000000 999999999 999999998 5 6 7 8 9` | `5`             |

### Complexity Analysis

- **Time Complexity:** O(N) average, using a hash set.
- **Space Complexity:** O(N), for storing distinct elements.

---

## Problem 5: Count Subarrays with Equal 0s and 1s

**Difficulty:** Medium

**Topic:** Hashing

**Tags:** Hash Map, Prefix Sum, Arrays

### Problem Statement

You are given a binary array containing only 0s and 1s.

Find the total number of continuous subarrays that contain an equal number of 0s and 1s.

A subarray must contain one or more consecutive elements.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated binary integers.

If N is 0, the second line is omitted.

### Output Format

Print a single integer representing the total number of subarrays containing equal numbers of 0s and 1s.

### Constraints

- 0 ≤ N ≤ 10^5
- A[i] is either 0 or 1.

### Sample Input

```text
5
0 1 0 1 1
```

### Sample Output

```text
4
```

### Explanation

The valid subarrays are:

1. `[0, 1]` at indices 0 to 1.
2. `[0, 1]` at indices 1 to 2.
3. `[0, 1]` at indices 2 to 3.
4. `[0, 1, 0, 1]` at indices 0 to 3.

Each valid subarray contains an equal number of 0s and 1s.

Therefore, the answer is 4.

### Hint

Convert each 0 into -1 and keep each 1 as +1.

Now the problem becomes counting subarrays whose sum is zero.

Use a prefix sum and a hash map to count how many times each prefix sum has appeared.

Initially, store prefix sum 0 with frequency 1.

### Test Cases

| No. | Input                 | Expected Output |
| --- | --------------------- | --------------- |
| 1   | `0`                   | `0`             |
| 2   | `1 / 0`               | `0`             |
| 3   | `2 / 0 1`             | `1`             |
| 4   | `2 / 1 1`             | `0`             |
| 5   | `4 / 0 1 0 1`         | `4`             |
| 6   | `5 / 0 1 0 1 1`       | `4`             |
| 7   | `6 / 0 0 1 1 0 1`     | `6`             |
| 8   | `4 / 1 0 0 1`         | `3`             |
| 9   | `6 / 1 1 1 0 0 0`     | `3`             |
| 10  | `8 / 0 1 0 1 0 1 0 1` | `16`            |

### Complexity Analysis

- **Time Complexity:** O(N) average, using prefix sums and a hash map.
- **Space Complexity:** O(N), for storing prefix sum frequencies.

---

## Common Mistakes

- Using a hash map without understanding what its keys and values represent.
- Forgetting to handle duplicate elements.
- Confusing a subarray with a subsequence.
- Forgetting to initialize prefix sum frequency with 0 occurring once.
- Ignoring negative numbers in prefix sum problems.
- Returning the first valid pair instead of following the required tie-breaking rule in Two Sum.
- Sorting strings or groups in Group Anagrams when the required output order is the original input order.
- Counting duplicate values more than once in Longest Consecutive Sequence.
- Using an integer type that may overflow when counting a large number of subarrays.

## Next Level

After completing Hashing – Medium, proceed to [Hashing – Hard](./hard.md) to practise advanced hash-based algorithms and problem-solving techniques.
