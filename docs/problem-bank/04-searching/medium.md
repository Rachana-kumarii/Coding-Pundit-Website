# Searching – Medium

## Overview

Medium searching problems focus on applying binary search to more complex situations. You will learn how to search in rotated arrays, find boundary positions, identify peak elements, search two-dimensional matrices, and solve problems where the answer itself must be searched.

## Prerequisites

- Completed the Easy Searching problems
- Understanding of binary search
- Knowledge of sorted arrays
- Understanding of arrays and index manipulation
- Basic knowledge of logarithmic time complexity

## Problem List

| No. | Problem Title                              | Tags                         | Time        | Space | Status |
| --- | ------------------------------------------ | ---------------------------- | ----------- | ----- | ------ |
| 001 | Search in Rotated Sorted Array             | binary-search, rotated-array | O(log N)    | O(1)  | Draft  |
| 002 | Find First and Last Position of an Element | binary-search, boundaries    | O(log N)    | O(1)  | Draft  |
| 003 | Find a Peak Element                        | binary-search, peak-element  | O(log N)    | O(1)  | Draft  |
| 004 | Search in a 2D Matrix                      | binary-search, matrix        | O(log(M×N)) | O(1)  | Draft  |
| 005 | Kth Missing Positive Number                | binary-search, answer-search | O(log N)    | O(1)  | Draft  |

---

## Problem 1: Search in Rotated Sorted Array

**Difficulty:** Medium  
**Topic:** Searching  
**Tags:** binary-search, rotated-array

### Problem Statement

You are given an array of distinct integers that was originally sorted in ascending order and then rotated at an unknown position.

Given the array `nums` and an integer `target`, find the index of the target. If the target is not present, return -1.

You must solve the problem in O(log N) time complexity.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.
- The third line contains the integer target.

### Output Format

Print the index of the target if it exists; otherwise, print -1.

### Constraints

- 1 ≤ N ≤ 10^5
- -10^4 ≤ nums[i] ≤ 10^4
- All elements are distinct.
- -10^4 ≤ target ≤ 10^4

### Sample Input

```
7
4 5 6 7 0 1 2
0
```

### Sample Output

```
4
```

### Explanation

The target 0 is present at index 4. Although the array is rotated, binary search can identify which half is sorted and continue searching in the correct half.

### Hint

At every step, check whether the left or right half is sorted. Determine whether the target belongs to that sorted half and eliminate the other half.

### Test Cases

| #   | Type                      | Input                                                                   | Expected Output |
| --- | ------------------------- | ----------------------------------------------------------------------- | --------------- |
| 1   | Sample                    | `[4,5,6,7,0,1,2]`, target = 0                                           | 4               |
| 2   | Target at beginning       | `[4,5,6,7,0,1,2]`, target = 4                                           | 0               |
| 3   | Target at end             | `[4,5,6,7,0,1,2]`, target = 2                                           | 6               |
| 4   | Not present               | `[4,5,6,7,0,1,2]`, target = 3                                           | -1              |
| 5   | Single element, found     | `[5]`, target = 5                                                       | 0               |
| 6   | Single element, not found | `[5]`, target = 1                                                       | -1              |
| 7   | Not rotated               | `[1,2,3,4,5]`, target = 3                                               | 2               |
| 8   | Two elements              | `[3,1]`, target = 1                                                     | 1               |
| 9   | Negative numbers          | `[-4,-3,-2,0,1,2]`, target = -3                                         | 1               |
| 10  | Large array               | Rotated sorted array of 100000 distinct elements, target at index 50000 | 50000           |

**Time Complexity:** O(log N)  
**Space Complexity:** O(1)

---

## Problem 2: Find First and Last Position of an Element

**Difficulty:** Medium  
**Topic:** Searching  
**Tags:** binary-search, first-occurrence, last-occurrence

### Problem Statement

Given a sorted array of integers that may contain duplicate elements and a target value, find the starting and ending positions of the target.

If the target is not present, return [-1, -1].

You must solve the problem in O(log N) time complexity.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers in non-decreasing order.
- The third line contains the target value.

### Output Format

Print two space-separated integers representing the first and last positions of the target.

If the target is not present, print -1 -1.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ nums[i] ≤ 10^9
- -10^9 ≤ target ≤ 10^9
- The array is sorted in non-decreasing order.

### Sample Input

```
6
5 7 7 8 8 10
8
```

### Sample Output

```
3 4
```

### Explanation

The target 8 appears at indices 3 and 4. Therefore, the first position is 3 and the last position is 4.

### Hint

Perform binary search twice. In the first search, find the first occurrence of the target. In the second search, find its last occurrence.

### Test Cases

| #   | Type              | Input                                       | Expected Output |
| --- | ----------------- | ------------------------------------------- | --------------- |
| 1   | Sample            | `[5,7,7,8,8,10]`, target = 8                | `3 4`           |
| 2   | Single occurrence | `[1,2,3,4,5]`, target = 3                   | `2 2`           |
| 3   | All identical     | `[2,2,2,2]`, target = 2                     | `0 3`           |
| 4   | Not present       | `[1,2,3,4,5]`, target = 6                   | `-1 -1`         |
| 5   | First element     | `[2,2,3,4,5]`, target = 2                   | `0 1`           |
| 6   | Last element      | `[1,2,3,5,5]`, target = 5                   | `3 4`           |
| 7   | Empty array       | `[]`, target = 5                            | `-1 -1`         |
| 8   | Negative numbers  | `[-5,-3,-3,-1]`, target = -3                | `1 2`           |
| 9   | Two elements      | `[4,4]`, target = 4                         | `0 1`           |
| 10  | Large array       | 100000 elements, all equal to 7; target = 7 | `0 99999`       |

**Time Complexity:** O(log N)  
**Space Complexity:** O(1)

---

## Problem 3: Find a Peak Element

**Difficulty:** Medium  
**Topic:** Searching  
**Tags:** binary-search, peak-element

### Problem Statement

A peak element is an element that is strictly greater than its neighbouring elements.

Given an integer array `nums`, find the index of any peak element.

For boundary elements, consider the missing neighbour to be negative infinity.

You may assume that adjacent elements are never equal. Your solution must run in O(log N) time complexity.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.

### Output Format

Print the index of any peak element.

### Constraints

- 1 ≤ N ≤ 10^5
- -2^31 ≤ nums[i] ≤ 2^31 - 1
- nums[i] != nums[i+1] for every valid adjacent pair.

### Sample Input

```
4
1 2 3 1
```

### Sample Output

```
2
```

### Explanation

The element 3 at index 2 is greater than both its neighbours, 2 and 1. Therefore, index 2 is a peak.

### Hint

Compare the middle element with the element immediately to its right. If the right element is greater, a peak must exist on the right side. Otherwise, a peak exists on the left side or at the middle position.

### Test Cases

| #   | Type                   | Input              | Valid Expected Output |
| --- | ---------------------- | ------------------ | --------------------- |
| 1   | Sample                 | `[1,2,3,1]`        | 2                     |
| 2   | Single element         | `[5]`              | 0                     |
| 3   | Increasing array       | `[1,2,3,4,5]`      | 4                     |
| 4   | Decreasing array       | `[5,4,3,2,1]`      | 0                     |
| 5   | Middle peak            | `[1,3,2]`          | 1                     |
| 6   | Multiple peaks         | `[1,3,2,4,1]`      | 1 or 3                |
| 7   | Negative numbers       | `[-5,-2,-4]`       | 1                     |
| 8   | Two elements           | `[2,1]`            | 0                     |
| 9   | Two elements           | `[1,2]`            | 1                     |
| 10  | Large increasing array | `[1,2,...,100000]` | 99999                 |

**Time Complexity:** O(log N)  
**Space Complexity:** O(1)

---

## Problem 4: Search in a 2D Matrix

**Difficulty:** Medium  
**Topic:** Searching  
**Tags:** binary-search, matrix, two-dimensional-array

### Problem Statement

You are given an M × N matrix with the following properties:

- Integers in each row are sorted in ascending order.
- The first integer of each row is greater than the last integer of the previous row.

Given an integer target, determine whether it exists in the matrix.

Your solution must run in O(log(M × N)) time complexity.

### Input Format

- The first line contains two integers M and N, representing the number of rows and columns.
- The next M lines contain N space-separated integers each.
- The last line contains the target value.

### Output Format

Print `true` if the target exists in the matrix; otherwise, print `false`.

### Constraints

- 1 ≤ M, N ≤ 1000
- 1 ≤ M × N ≤ 10^5
- -10^4 ≤ matrix[i][j], target ≤ 10^4
- The matrix follows the given sorted-order properties.

### Sample Input

```
3 4
1 3 5 7
10 11 16 20
23 30 34 60
3
```

### Sample Output

```
true
```

### Explanation

The target 3 is present in the first row at column index 1. Therefore, the output is true.

### Hint

Treat the matrix as a single sorted one-dimensional array. Convert a one-dimensional index into matrix coordinates using division and remainder.

- Row = mid / N
- Column = mid % N

### Test Cases

| #   | Type                      | Input                                                    | Expected Output |
| --- | ------------------------- | -------------------------------------------------------- | --------------- |
| 1   | Sample                    | `[[1,3,5,7],[10,11,16,20],[23,30,34,60]]`, target = 3    | true            |
| 2   | First element             | `[[1,3],[5,7]]`, target = 1                              | true            |
| 3   | Last element              | `[[1,3],[5,7]]`, target = 7                              | true            |
| 4   | Not present               | `[[1,3],[5,7]]`, target = 4                              | false           |
| 5   | Single element, found     | `[[5]]`, target = 5                                      | true            |
| 6   | Single element, not found | `[[5]]`, target = 3                                      | false           |
| 7   | One row                   | `[[1,2,3,4,5]]`, target = 4                              | true            |
| 8   | One column                | `[[1],[3],[5]]`, target = 3                              | true            |
| 9   | Negative values           | `[[-10,-5],[-2,0],[3,8]]`, target = -5                   | true            |
| 10  | Large matrix              | Sorted matrix containing 100000 elements, target = 99999 | true            |

**Time Complexity:** O(log(M × N))  
**Space Complexity:** O(1)

---

## Problem 5: Kth Missing Positive Number

**Difficulty:** Medium  
**Topic:** Searching  
**Tags:** binary-search, answer-search, sorted-array

### Problem Statement

Given a strictly increasing array of positive integers `arr` and an integer K, find the Kth positive integer that is missing from the array.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated positive integers in strictly increasing order.
- The third line contains an integer K.

### Output Format

Print the Kth missing positive integer.

### Constraints

- 1 ≤ N ≤ 10^5
- 1 ≤ arr[i] ≤ 10^9
- 1 ≤ K ≤ 10^9
- All elements are distinct and sorted in strictly increasing order.

### Sample Input

```
5
2 3 4 7 11
5
```

### Sample Output

```
9
```

### Explanation

The positive integers missing from the array are 1, 5, 6, 8, 9, 10, ...

The fifth missing positive integer is 9.

### Hint

For an element at index i, the number of missing positive integers before it is:

`arr[i] - (i + 1)`

Use binary search to find the first index where the number of missing positive integers is at least K. Then calculate the required missing number.

### Test Cases

| #   | Type                        | Input                     | Expected Output |
| --- | --------------------------- | ------------------------- | --------------- |
| 1   | Sample                      | `[2,3,4,7,11]`, K = 5     | 9               |
| 2   | First missing               | `[2,3,4,7,11]`, K = 1     | 1               |
| 3   | No missing before array end | `[1,2,3,4]`, K = 2        | 6               |
| 4   | Missing after last element  | `[5,6,7]`, K = 1          | 1               |
| 5   | Single element              | `[2]`, K = 1              | 1               |
| 6   | Single element              | `[2]`, K = 5              | 6               |
| 7   | Consecutive elements        | `[1,2,3,4,5]`, K = 3      | 8               |
| 8   | Large gap                   | `[1,1000000000]`, K = 2   | 3               |
| 9   | Missing between elements    | `[2,5,8]`, K = 4          | 6               |
| 10  | Large K                     | `[1,2,3]`, K = 1000000000 | 1000000003      |

**Time Complexity:** O(log N)  
**Space Complexity:** O(1)

---

## Common Mistakes

- Rotated array: assuming the entire array is sorted.
- Rotated array: forgetting to identify which half is sorted.
- First and last position: stopping after finding just one occurrence.
- First and last position: using incorrect boundary updates in binary search.
- Peak element: checking only the middle element without considering its neighbours.
- Peak element: assuming there can only be one peak.
- 2D matrix: incorrectly converting matrix indices into one-dimensional positions.
- 2D matrix: forgetting that the entire matrix follows sorted order, not just individual rows.
- Kth missing positive: counting missing elements incorrectly using the original array index.
- Kth missing positive: forgetting that missing positive integers start from 1.

## Learning Outcomes

After completing these problems, students should be able to:

- Apply binary search to rotated sorted arrays.
- Find the first and last occurrence of duplicate elements.
- Identify peak elements efficiently.
- Perform binary search on two-dimensional matrices.
- Use binary search to find answers in a number range.

## Next Level

Continue to [Hard](./hard.md).
