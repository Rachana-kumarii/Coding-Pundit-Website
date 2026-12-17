# Searching – Hard

## Overview

This section contains advanced searching problems based on Binary Search, Binary Search on Answer, and optimization techniques.

**Difficulty:** Hard  
**Total Problems:** 4

## Prerequisites

- Linear Search and Binary Search
- Binary Search in sorted arrays
- Time and Space Complexity
- Basic problem-solving and greedy techniques

## Problem List

| No. | Problem Title                    | Tags                            | Time Complexity  | Space Complexity | Status  |
| --- | -------------------------------- | ------------------------------- | ---------------- | ---------------- | ------- |
| 1   | Kth Element of Two Sorted Arrays | Binary Search, Arrays           | O(log(min(n,m))) | O(1)             | Pending |
| 2   | Allocate Minimum Number of Pages | Binary Search on Answer, Greedy | O(n log(sum))    | O(1)             | Pending |
| 3   | Aggressive Cows                  | Binary Search on Answer, Greedy | O(n log(range))  | O(1)             | Pending |
| 4   | Minimum Days to Make M Bouquets  | Binary Search on Answer         | O(n log(range))  | O(1)             | Pending |

---

## Problem 1: Kth Element of Two Sorted Arrays

**Difficulty:** Hard

**Tags:** Binary Search, Arrays, Partition

### Problem Statement

You are given two sorted arrays `arr1` and `arr2` of sizes `n` and `m`. Find the kth element in the combined sorted array without actually merging the arrays.

The value of `k` is 1-indexed.

### Input

- First line contains two integers `n` and `m`.
- Second line contains `n` sorted integers.
- Third line contains `m` sorted integers.
- Fourth line contains integer `k`.

### Output

Print the kth smallest element in the combined sorted array.

### Constraints

- 1 ≤ n, m ≤ 10⁵
- 1 ≤ k ≤ n + m
- -10⁹ ≤ arr[i] ≤ 10⁹
- Both arrays are sorted in non-decreasing order.

### Sample Input

```text
5 4
2 3 6 7 9
1 4 8 10
5
```

### Sample Output

```text
6
```

### Explanation

The combined sorted array is `[1, 2, 3, 4, 6, 7, 8, 9, 10]`.

The 5th element is `6`.

### Hint

Use binary search to find a correct partition between the two arrays. Make sure all elements on the left side are smaller than or equal to the elements on the right side.

### Test Cases

| No. | Input (Arrays; k)             | Expected Output |
| --- | ----------------------------- | --------------- |
| 1   | [2,3,6,7,9], [1,4,8,10]; k=5  | 6               |
| 2   | [1,3,5], [2,4,6]; k=1         | 1               |
| 3   | [1,3,5], [2,4,6]; k=6         | 6               |
| 4   | [1,2], [3,4,5]; k=3           | 3               |
| 5   | [2,3,4], [1,5,6]; k=4         | 4               |
| 6   | [1,1,1], [1,1,1]; k=4         | 1               |
| 7   | [10,20,30], [5,15,25,35]; k=5 | 25              |
| 8   | [-5,-3,0], [-4,-2,1]; k=3     | -3              |
| 9   | [1], [2,3,4,5]; k=2           | 2               |
| 10  | [3,6,9], [1,2,4,5]; k=5       | 5               |

### Complexity Analysis

- **Time Complexity:** O(log(min(n, m))) – Binary search is performed on the smaller array.
- **Space Complexity:** O(1) – Only a constant number of extra variables are used.

---

## Problem 2: Allocate Minimum Number of Pages

**Difficulty:** Hard

**Tags:** Binary Search on Answer, Greedy, Arrays

### Problem Statement

You are given an array `pages[]`, where each element represents the number of pages in a book.

You are also given `m` students. Each student must receive at least one book, and books must be allocated in contiguous order.

Find the minimum possible value of the maximum number of pages assigned to any student.

If it is impossible to allocate books to all students, return `-1`.

### Input

- First line contains two integers `n` and `m`.
- Second line contains `n` integers representing the number of pages in each book.

### Output

Print the minimum possible maximum number of pages assigned to a student.

### Constraints

- 1 ≤ n ≤ 10⁵
- 1 ≤ m ≤ 10⁵
- 1 ≤ pages[i] ≤ 10⁹
- Each book must be allocated to exactly one student.
- Every student must receive at least one book.

### Sample Input

```text
4 2
12 34 67 90
```

### Sample Output

```text
113
```

### Explanation

The books can be allocated as:

- Student 1: 12 + 34 + 67 = 113 pages
- Student 2: 90 pages

The maximum pages assigned to a student is 113.

This is the minimum possible maximum allocation.

### Hint

Search for the answer between the largest single book and the sum of all pages. For each possible answer, check whether the books can be allocated to at most `m` students.

### Test Cases

| No. | Input (Pages; m)       | Expected Output |
| --- | ---------------------- | --------------- |
| 1   | [12,34,67,90]; m=2     | 113             |
| 2   | [10,20,30,40]; m=2     | 60              |
| 3   | [10,20,30,40]; m=4     | 40              |
| 4   | [10,20,30,40]; m=1     | 100             |
| 5   | [5,5,5,5]; m=2         | 10              |
| 6   | [7,2,5,10,8]; m=2      | 18              |
| 7   | [1,2,3,4,5]; m=3       | 6               |
| 8   | [10,20]; m=3           | -1              |
| 9   | [15]; m=1              | 15              |
| 10  | [100,200,300,400]; m=3 | 400             |

### Complexity Analysis

- **Time Complexity:** O(n log(sum of pages)) – Each binary search step checks the allocation using a linear scan.
- **Space Complexity:** O(1) – No additional data structure is required.

---

## Problem 3: Aggressive Cows

**Difficulty:** Hard

**Tags:** Binary Search on Answer, Greedy, Sorting

### Problem Statement

You are given `n` stalls located at different positions on a straight line and `c` cows.

Place all cows in the stalls such that the minimum distance between any two cows is as large as possible.

Return the largest possible minimum distance.

### Input

- First line contains two integers `n` and `c`.
- Second line contains `n` integers representing stall positions.

### Output

Print the maximum possible minimum distance between any two cows.

### Constraints

- 2 ≤ n ≤ 10⁵
- 2 ≤ c ≤ n
- 0 ≤ position[i] ≤ 10⁹
- All stall positions are distinct.

### Sample Input

```text
5 3
1 2 4 8 9
```

### Sample Output

```text
3
```

### Explanation

One possible placement is:

- Cow 1 at position 1
- Cow 2 at position 4
- Cow 3 at position 8

The distances are 3 and 4.

The minimum distance is 3, which is the maximum possible minimum distance.

### Hint

Sort the stall positions first. Then use binary search to find the largest distance for which all cows can be placed successfully.

### Test Cases

| No. | Input (Positions; c)     | Expected Output |
| --- | ------------------------ | --------------- |
| 1   | [1,2,4,8,9]; c=3         | 3               |
| 2   | [1,2,3,4,5]; c=2         | 4               |
| 3   | [1,2,3,4,5]; c=5         | 1               |
| 4   | [1,10,20,30,40]; c=3     | 19              |
| 5   | [4,2,1,3,6]; c=2         | 5               |
| 6   | [10,20,30,40]; c=2       | 30              |
| 7   | [1,100,200,300,400]; c=3 | 199             |
| 8   | [5,10,15,20,25]; c=3     | 10              |
| 9   | [0,5,10,15]; c=3         | 5               |
| 10  | [2,5,11,17,23,29]; c=4   | 6               |

### Complexity Analysis

- **Time Complexity:** O(n log n + n log(range)) – Sorting takes O(n log n), followed by binary search with a linear feasibility check.
- **Space Complexity:** O(1) auxiliary space if sorting is performed in place.

---

## Problem 4: Minimum Days to Make M Bouquets

**Difficulty:** Hard

**Tags:** Binary Search on Answer, Arrays, Greedy

### Problem Statement

You are given an array `bloomDay[]`, where `bloomDay[i]` represents the day on which the ith flower blooms.

You need to make `m` bouquets. Each bouquet requires exactly `k` adjacent flowers.

Find the minimum number of days required to make all `m` bouquets.

A flower can be used in only one bouquet.

If it is impossible to make the required number of bouquets, return `-1`.

### Input

- First line contains three integers `n`, `m`, and `k`.
- Second line contains `n` integers representing the blooming days of flowers.

### Output

Print the minimum number of days required to make all bouquets, or `-1` if it is impossible.

### Constraints

- 1 ≤ n ≤ 10⁵
- 1 ≤ m ≤ 10⁵
- 1 ≤ k ≤ 10⁵
- 1 ≤ bloomDay[i] ≤ 10⁹
- A flower can be used in only one bouquet.

### Sample Input

```text
5 3 1
1 10 3 10 2
```

### Sample Output

```text
3
```

### Explanation

Each bouquet requires one flower.

By day 3, the flowers at positions 1, 3, and 5 have bloomed.

Therefore, three bouquets can be made in 3 days.

### Hint

Search between the minimum and maximum blooming days. For a selected day, count consecutive bloomed flowers and determine how many bouquets can be made.

### Test Cases

| No. | Input (Bloom Days; m; k)   | Expected Output |
| --- | -------------------------- | --------------- |
| 1   | [1,10,3,10,2]; m=3, k=1    | 3               |
| 2   | [1,10,3,10,2]; m=3, k=2    | -1              |
| 3   | [7,7,7,7,12,7,7]; m=2, k=3 | 12              |
| 4   | [1,2,3,4,5]; m=1, k=3      | 3               |
| 5   | [5,5,5,5]; m=2, k=2        | 5               |
| 6   | [1,2,3,4]; m=2, k=2        | 4               |
| 7   | [10,10,10,10,10]; m=1, k=5 | 10              |
| 8   | [1,2,3]; m=2, k=2          | -1              |
| 9   | [1,100,1,100,1]; m=3, k=1  | 1               |
| 10  | [2,3,4,5,6,7]; m=2, k=2    | 5               |

### Complexity Analysis

- **Time Complexity:** O(n log(range)) – Binary search is performed over the possible days, with a linear scan to check bouquet formation.
- **Space Complexity:** O(1) – Only a constant number of variables are used.

---

## Common Mistakes

- Forgetting to sort the array before applying binary search in Aggressive Cows.
- Using an incorrect search range for binary search on answer.
- Not checking whether a proposed answer is feasible.
- Forgetting that book allocation requires contiguous books.
- Allowing one flower to be used in multiple bouquets.
- Not handling impossible cases.
- Using integer types that may overflow when calculating sums or products.

## Learning Outcomes

After completing these problems, learners should understand:

- Binary search on answer.
- Feasibility checking.
- Partition-based binary search.
- Greedy strategies combined with binary search.
- Optimization problems using searching techniques.

## Next Level

After completing these problems, move to advanced problems involving binary search on answer and optimization in arrays and dynamic programming.
