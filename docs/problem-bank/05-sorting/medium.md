# Sorting – Medium

## Overview

Medium sorting problems introduce practical applications of sorting beyond arranging numbers in ascending order. You will learn how sorting helps combine overlapping intervals, arrange elements by frequency, manage scheduling problems, and create the largest possible number using custom comparison rules.

## Prerequisites

- Completed the Easy [Sorting](./easy.md) problems
- Arrays and strings
- Basic sorting algorithms
- Understanding of ascending and descending order
- Basic knowledge of comparison functions

## Problem List

| No. | Problem Title               | Tags                                | Time           | Space    | Status |
| --- | --------------------------- | ----------------------------------- | -------------- | -------- | ------ |
| 001 | Merge Overlapping Intervals | sorting, intervals                  | O(N log N)     | O(N)     | Draft  |
| 002 | Sort Elements by Frequency  | sorting, hashing, frequency         | O(N log N)     | O(N)     | Draft  |
| 003 | Minimum Number of Platforms | sorting, two-pointers, greedy       | O(N log N)     | O(N)     | Draft  |
| 004 | Largest Number              | sorting, custom-comparator, strings | O(N log N × L) | O(N × L) | Draft  |

---

## Problem 1: Merge Overlapping Intervals

**Difficulty:** Medium  
**Topic:** Sorting  
**Tags:** sorting, intervals, merging

### Problem Statement

You are given an array of N intervals, where each interval contains a starting point and an ending point.

Merge all overlapping intervals and return the resulting non-overlapping intervals.

Two intervals are considered overlapping if they share at least one point.

### Input Format

- The first line contains an integer N, the number of intervals.
- The next N lines each contain two integers L and R, representing the starting and ending points of an interval.

### Output Format

- Print the total number of merged intervals.
- Print each merged interval in a separate line, with its starting and ending points.

### Constraints

- 1 ≤ N ≤ 100000
- 0 ≤ L ≤ R ≤ 10^9
- Intervals may be given in any order.

### Sample Input

```text
4
1 3
2 6
8 10
15 18
```

### Sample Output

```text
3
1 6
8 10
15 18
```

### Explanation

The intervals `[1,3]` and `[2,6]` overlap because they share common points.

They are merged into `[1,6]`.

The remaining intervals do not overlap with each other.

Therefore, the final merged intervals are `[1,6]`, `[8,10]`, and `[15,18]`.

### Hint

First, sort all intervals according to their starting points.

Compare the current interval with the last merged interval:

- If they overlap, update the ending point to the maximum of both ending points.
- Otherwise, add the current interval as a new interval.

### Test Cases

| #   | Type                 | Input                                         | Expected Output                |
| --- | -------------------- | --------------------------------------------- | ------------------------------ |
| 1   | Sample               | `4` / `1 3` / `2 6` / `8 10` / `15 18`        | `3` / `1 6` / `8 10` / `15 18` |
| 2   | No overlap           | `3` / `1 2` / `4 5` / `7 8`                   | `3` / `1 2` / `4 5` / `7 8`    |
| 3   | All overlap          | `3` / `1 5` / `2 6` / `3 7`                   | `1` / `1 7`                    |
| 4   | Single interval      | `1` / `5 10`                                  | `1` / `5 10`                   |
| 5   | Same intervals       | `3` / `1 4` / `1 4` / `1 4`                   | `1` / `1 4`                    |
| 6   | Nested intervals     | `3` / `1 10` / `2 5` / `3 7`                  | `1` / `1 10`                   |
| 7   | Touching intervals   | `2` / `1 3` / `3 5`                           | `1` / `1 5`                    |
| 8   | Unsorted input       | `4` / `8 10` / `1 3` / `15 18` / `2 6`        | `3` / `1 6` / `8 10` / `15 18` |
| 9   | Zero-length interval | `3` / `1 1` / `1 3` / `5 5`                   | `2` / `1 3` / `5 5`            |
| 10  | Large boundaries     | `2` / `0 1000000000` / `500000000 1000000000` | `1` / `0 1000000000`           |

**Time Complexity:** O(N log N) – Sorting takes O(N log N), and merging takes O(N).  
**Space Complexity:** O(N) – The merged intervals may require additional storage.

---

## Problem 2: Sort Elements by Frequency

**Difficulty:** Medium  
**Topic:** Sorting  
**Tags:** sorting, hashing, frequency

### Problem Statement

You are given an array of N integers. Sort the elements according to their frequency in the array.

Follow these rules:

- Elements with higher frequency must appear first.
- If two elements have the same frequency, the smaller element must appear first.
- Every occurrence of an element must be included in the output.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.

### Output Format

Print the elements in the required sorted order, separated by spaces.

### Constraints

- 1 ≤ N ≤ 100000
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```text
8
4 5 6 5 4 3 5 4
```

### Sample Output

```text
4 4 4 5 5 5 3 6
```

### Explanation

The frequency of each element is:

- 4 appears 3 times.
- 5 appears 3 times.
- 3 appears 1 time.
- 6 appears 1 time.

Elements 4 and 5 have equal frequency, so the smaller element 4 comes first.

Similarly, 3 comes before 6 because both have the same frequency.

The final array is `[4, 4, 4, 5, 5, 5, 3, 6]`.

### Hint

Use a HashMap to count the frequency of each distinct element.

Then sort the distinct elements using a custom comparison rule:

1. Higher frequency first.
2. Smaller value first when frequencies are equal.

Finally, print each element according to its frequency.

### Test Cases

| #   | Type                       | Input                       | Expected Output       |
| --- | -------------------------- | --------------------------- | --------------------- |
| 1   | Sample                     | `8` / `4 5 6 5 4 3 5 4`     | `4 4 4 5 5 5 3 6`     |
| 2   | All equal                  | `5` / `2 2 2 2 2`           | `2 2 2 2 2`           |
| 3   | All unique                 | `4` / `4 1 3 2`             | `1 2 3 4`             |
| 4   | Same frequency             | `6` / `3 2 1 3 2 1`         | `1 1 2 2 3 3`         |
| 5   | Negative numbers           | `6` / `-1 -2 -1 -3 -2 -1`   | `-1 -1 -1 -2 -2 -3`   |
| 6   | One repeated element       | `5` / `7 2 7 3 4`           | `7 7 2 3 4`           |
| 7   | Multiple frequency groups  | `9` / `5 5 2 2 2 1 1 3 3`   | `2 2 2 1 1 3 3 5 5`   |
| 8   | Two elements               | `2` / `9 3`                 | `3 9`                 |
| 9   | Zero and negative values   | `6` / `0 -1 0 -1 2 2`       | `-1 -1 0 0 2 2`       |
| 10  | Large frequency difference | `8` / `10 10 10 10 2 2 3 4` | `10 10 10 10 2 2 3 4` |

**Time Complexity:** O(N + K log K), where K is the number of distinct elements.  
**Space Complexity:** O(N) – The frequency map and sorted element storage require additional space.

---

## Problem 3: Minimum Number of Platforms

**Difficulty:** Medium  
**Topic:** Sorting  
**Tags:** sorting, two-pointers, greedy, scheduling

### Problem Statement

A railway station has N trains. You are given two arrays:

- `arrival[]` represents the arrival time of each train.
- `departure[]` represents the departure time of each train.

Find the minimum number of platforms required so that no train has to wait.

A platform can be used by another train if the previous train has already departed at or before the new train's arrival time.

All arrival and departure times are given in 24-hour HHMM format.

### Input Format

- The first line contains an integer N, the number of trains.
- The second line contains N space-separated arrival times.
- The third line contains N space-separated departure times.

The arrival and departure times at the same index belong to the same train.

### Output Format

Print the minimum number of platforms required.

### Constraints

- 1 ≤ N ≤ 100000
- 0000 ≤ arrival[i], departure[i] ≤ 2359
- All times are valid 24-hour times.
- arrival[i] ≤ departure[i] for every train.

### Sample Input

```text
6
900 940 950 1100 1500 1800
910 1200 1120 1130 1900 2000
```

### Sample Output

```text
3
```

### Explanation

At certain times, three trains require platforms simultaneously.

Therefore, the railway station needs at least three platforms to ensure that no train waits for an available platform.

### Hint

Separate the arrival and departure times into two arrays and sort both arrays independently.

Use two pointers:

- If the next train arrives before the earliest departure, increase the platform count.
- Otherwise, a train has departed, so decrease the platform count and move to the next departure.

If arrival and departure times are equal, process the departure first because the platform can be reused.

### Test Cases

| #   | Type                        | Input                                                               | Expected Output |
| --- | --------------------------- | ------------------------------------------------------------------- | --------------- |
| 1   | Sample                      | `6` / `900 940 950 1100 1500 1800` / `910 1200 1120 1130 1900 2000` | `3`             |
| 2   | One train                   | `1` / `900` / `1000`                                                | `1`             |
| 3   | No overlap                  | `3` / `900 1100 1300` / `1000 1200 1400`                            | `1`             |
| 4   | All overlap                 | `3` / `900 910 920` / `1100 1200 1300`                              | `3`             |
| 5   | Same arrival time           | `3` / `900 900 900` / `1000 1100 1200`                              | `3`             |
| 6   | Same departure time         | `3` / `900 910 920` / `1000 1000 1000`                              | `3`             |
| 7   | Platform reuse at same time | `2` / `900 1000` / `1000 1100`                                      | `1`             |
| 8   | Two overlapping trains      | `2` / `900 930` / `1000 1030`                                       | `2`             |
| 9   | Multiple overlaps           | `4` / `900 920 940 1100` / `1000 1050 1200 1130`                    | `3`             |
| 10  | Large separation            | `3` / `600 1200 1800` / `700 1300 1900`                             | `1`             |

**Time Complexity:** O(N log N) – Sorting arrival and departure arrays takes O(N log N), followed by a linear scan.  
**Space Complexity:** O(N) – Separate sorted arrays are used for arrival and departure times.

---

## Problem 4: Largest Number

**Difficulty:** Medium  
**Topic:** Sorting  
**Tags:** sorting, custom-comparator, strings

### Problem Statement

You are given an array of non-negative integers. Arrange them in such a way that they form the largest possible number when concatenated together.

Return the result as a string because the resulting number may be too large to fit in a standard integer type.

If all the numbers are zero, return `"0"`.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated non-negative integers.

### Output Format

Print a string representing the largest possible number.

### Constraints

- 1 ≤ N ≤ 100000
- 0 ≤ A[i] ≤ 10^9

### Sample Input

```text
5
3 30 34 5 9
```

### Sample Output

```text
9534330
```

### Explanation

Different arrangements can produce different numbers.

For example:

- Arranging the numbers as `9, 5, 34, 3, 30` produces `9534330`.
- This is larger than other possible arrangements.

Therefore, the largest possible number is `9534330`.

### Hint

Convert the numbers into strings.

For every pair of strings `a` and `b`, compare the concatenations:

- `a + b`
- `b + a`

Place `a` before `b` if `a + b` is lexicographically larger than `b + a`.

After sorting, concatenate all strings. If the first character is `0`, return `"0"`.

### Test Cases

| #   | Type                      | Input                        | Expected Output       |
| --- | ------------------------- | ---------------------------- | --------------------- |
| 1   | Sample                    | `5` / `3 30 34 5 9`          | `9534330`             |
| 2   | Two elements              | `2` / `10 2`                 | `210`                 |
| 3   | All zeros                 | `3` / `0 0 0`                | `0`                   |
| 4   | Single element            | `1` / `25`                   | `25`                  |
| 5   | Same digits               | `3` / `12 12 12`             | `121212`              |
| 6   | Different lengths         | `3` / `54 546 548`           | `54854654`            |
| 7   | Large values              | `3` / `999 99 9`             | `999999`              |
| 8   | Prefix relationship       | `3` / `121 12 1212`          | `121212121`           |
| 9   | Zero with positive values | `3` / `0 10 2`               | `2100`                |
| 10  | Maximum allowed values    | `2` / `1000000000 999999999` | `9999999991000000000` |

**Time Complexity:** O(N log N × L), where L is the maximum number of digits in an element.  
**Space Complexity:** O(N × L) – String conversion and storage require additional space.

---

## Common Mistakes

- Merge Intervals: forgetting to sort intervals by their starting points.
- Merge Intervals: failing to merge intervals that share an endpoint.
- Frequency Sorting: sorting only by frequency and forgetting the smaller-element tie-breaking rule.
- Frequency Sorting: printing each distinct element only once instead of repeating it according to its frequency.
- Minimum Platforms: not sorting arrival and departure times independently.
- Minimum Platforms: processing an arrival before a departure when both occur at the same time.
- Largest Number: sorting numbers as ordinary integers instead of comparing concatenated strings.
- Largest Number: returning multiple zeros instead of a single `"0"` when all elements are zero.
- Ignoring edge cases such as duplicate elements and single-element arrays.

## Learning Outcomes

After completing these problems, learners should understand:

- Sorting intervals and merging overlapping ranges.
- Using frequency maps with custom sorting.
- Applying sorting and two-pointer techniques to scheduling problems.
- Creating custom comparison rules.
- Using sorting to solve practical optimization problems.

## Next Level

Continue to [Hard](./hard.md).
