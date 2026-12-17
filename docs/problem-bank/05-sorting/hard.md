# Sorting – Hard

## Overview

Hard sorting problems introduce advanced techniques for handling large datasets and complex ordering conditions. You will practice merge sort, bucket-based sorting, cycle detection, and heap-based sorting.

These problems help learners understand how sorting techniques can be combined with other data structures to solve challenging problems efficiently.

## Prerequisites

- Completed the Easy [Sorting](./easy.md) problems
- Completed the Medium [Sorting](./medium.md) problems
- Arrays and basic data structures
- Understanding of merge sort and heap operations
- Knowledge of time and space complexity

## Problem List

| No. | Problem Title                  | Tags                           | Time       | Space | Status |
| --- | ------------------------------ | ------------------------------ | ---------- | ----- | ------ |
| 001 | Reverse Pairs                  | merge-sort, divide-and-conquer | O(N log N) | O(N)  | Draft  |
| 002 | Maximum Gap                    | bucket-sort, sorting           | O(N)       | O(N)  | Draft  |
| 003 | Minimum Swaps to Sort an Array | sorting, cycles, arrays        | O(N log N) | O(N)  | Draft  |
| 004 | Sort a Nearly Sorted Array     | heap, priority-queue, sorting  | O(N log K) | O(K)  | Draft  |

---

## Problem 1: Reverse Pairs

**Difficulty:** Hard  
**Topic:** Sorting  
**Tags:** merge-sort, divide-and-conquer, arrays

### Problem Statement

Given an integer array `nums`, count the number of reverse pairs in the array.

A reverse pair is a pair of indices `(i, j)` such that:

- `i < j`
- `nums[i] > 2 × nums[j]`

Return the total number of reverse pairs.

Your solution should be efficient enough to handle large arrays.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.

### Output Format

Print the total number of reverse pairs.

### Constraints

- 1 ≤ N ≤ 100000
- -10^9 ≤ nums[i] ≤ 10^9

### Sample Input

```text
5
1 3 2 3 1
```

### Sample Output

```text
2
```

### Explanation

The reverse pairs are:

- `(3, 1)` using indices `(1, 4)`.
- `(3, 1)` using indices `(3, 4)`.

Both pairs satisfy `i < j` and `nums[i] > 2 × nums[j]`.

Therefore, the total number of reverse pairs is 2.

### Hint

Use the Merge Sort technique.

Divide the array into two halves. Count the reverse pairs in each half and then count the pairs formed between the two halves before merging them.

Be careful when multiplying an element by 2, especially when using integer types.

### Test Cases

| #   | Type             | Input                                      | Expected Output |
| --- | ---------------- | ------------------------------------------ | --------------- |
| 1   | Sample           | `5` / `1 3 2 3 1`                          | `2`             |
| 2   | No reverse pairs | `4` / `1 2 3 4`                            | `0`             |
| 3   | All equal        | `4` / `2 2 2 2`                            | `0`             |
| 4   | Reverse sorted   | `4` / `8 4 2 1`                            | `3`             |
| 5   | Negative numbers | `3` / `-5 -5 -5`                           | `3`             |
| 6   | Single element   | `1` / `5`                                  | `0`             |
| 7   | Zero values      | `4` / `0 0 0 0`                            | `0`             |
| 8   | Mixed values     | `4` / `5 1 2 1`                            | `4`             |
| 9   | Large values     | `3` / `1000000000 -1000000000 -1000000000` | `3`             |
| 10  | Maximum count    | `4` / `8 4 2 1`                            | `3`             |

**Time Complexity:** O(N log N) – Merge Sort is used to count reverse pairs efficiently.  
**Space Complexity:** O(N) – Temporary storage is required during merging.

---

## Problem 2: Maximum Gap

**Difficulty:** Hard  
**Topic:** Sorting  
**Tags:** bucket-sort, sorting, arrays

### Problem Statement

Given an integer array `nums`, find the maximum difference between two successive elements after sorting the array in ascending order.

If the array contains fewer than two elements, return 0.

You must solve this problem in linear time, O(N), using a bucket-based approach instead of comparison-based sorting.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.

### Output Format

Print the maximum difference between two successive elements after sorting.

### Constraints

- 1 ≤ N ≤ 100000
- 0 ≤ nums[i] ≤ 10^9

### Sample Input

```text
4
3 6 9 1
```

### Sample Output

```text
3
```

### Explanation

After sorting, the array becomes `[1, 3, 6, 9]`.

The successive differences are:

- 3 - 1 = 2
- 6 - 3 = 3
- 9 - 6 = 3

The maximum difference is 3.

### Hint

Find the minimum and maximum values in the array.

Divide the range into buckets. Store the minimum and maximum value of each non-empty bucket.

The maximum gap will occur between the maximum value of one non-empty bucket and the minimum value of the next non-empty bucket.

### Test Cases

| #   | Type                  | Input                          | Expected Output |
| --- | --------------------- | ------------------------------ | --------------- |
| 1   | Sample                | `4` / `3 6 9 1`                | `3`             |
| 2   | Consecutive numbers   | `5` / `1 2 3 4 5`              | `1`             |
| 3   | Same elements         | `4` / `7 7 7 7`                | `0`             |
| 4   | Two elements          | `2` / `1 100`                  | `99`            |
| 5   | Unsorted array        | `5` / `10 3 6 1 15`            | `5`             |
| 6   | Large gap             | `4` / `1 100 101 102`          | `99`            |
| 7   | Minimum value is zero | `4` / `0 5 10 20`              | `10`            |
| 8   | Single element        | `1` / `9`                      | `0`             |
| 9   | Duplicate elements    | `6` / `2 2 10 10 20 20`        | `10`            |
| 10  | Large values          | `3` / `0 500000000 1000000000` | `500000000`     |

**Time Complexity:** O(N) – Bucket creation and scanning take linear time.  
**Space Complexity:** O(N) – Buckets require additional storage.

---

## Problem 3: Minimum Swaps to Sort an Array

**Difficulty:** Hard  
**Topic:** Sorting  
**Tags:** sorting, cycles, arrays

### Problem Statement

You are given an array of N distinct integers in any order.

Find the minimum number of swaps required to sort the array in ascending order.

In one operation, you can swap any two elements, even if they are not adjacent.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated distinct integers.

### Output Format

Print the minimum number of swaps required to sort the array.

### Constraints

- 1 ≤ N ≤ 100000
- -10^9 ≤ A[i] ≤ 10^9
- All array elements are distinct.

### Sample Input

```text
4
4 3 2 1
```

### Sample Output

```text
2
```

### Explanation

The original array is `[4, 3, 2, 1]`.

First swap 4 and 1:

`[1, 3, 2, 4]`

Then swap 3 and 2:

`[1, 2, 3, 4]`

The array is now sorted using 2 swaps.

Therefore, the minimum number of swaps is 2.

### Hint

Create a copy of the array and sort it.

Compare the original array with the sorted array to determine the correct position of each element.

The resulting position mapping forms cycles. A cycle of length L requires exactly L - 1 swaps.

### Test Cases

| #   | Type                  | Input                            | Expected Output |
| --- | --------------------- | -------------------------------- | --------------- |
| 1   | Sample                | `4` / `4 3 2 1`                  | `2`             |
| 2   | Already sorted        | `5` / `1 2 3 4 5`                | `0`             |
| 3   | Reverse sorted        | `5` / `5 4 3 2 1`                | `2`             |
| 4   | Two elements          | `2` / `2 1`                      | `1`             |
| 5   | Single element        | `1` / `10`                       | `0`             |
| 6   | One misplaced element | `4` / `1 2 4 3`                  | `1`             |
| 7   | Negative values       | `4` / `-1 -3 -2 0`               | `2`             |
| 8   | Multiple cycles       | `6` / `4 3 2 1 6 5`              | `3`             |
| 9   | Mixed values          | `5` / `10 50 30 20 40`           | `2`             |
| 10  | Large values          | `3` / `1000000000 -1000000000 0` | `1`             |

**Time Complexity:** O(N log N) – Sorting the copied array takes O(N log N), and cycle detection takes O(N).  
**Space Complexity:** O(N) – A sorted copy and visited information are required.

---

## Problem 4: Sort a Nearly Sorted Array

**Difficulty:** Hard  
**Topic:** Sorting  
**Tags:** heap, priority-queue, sorting

### Problem Statement

You are given an array of N integers in which every element is at most K positions away from its correct position in the fully sorted array.

Such an array is called a nearly sorted or K-sorted array.

Sort the array in ascending order using a Min Heap.

### Input Format

- The first line contains two integers N and K.
- The second line contains N space-separated integers.

### Output Format

Print the sorted array in ascending order.

### Constraints

- 1 ≤ N ≤ 100000
- 0 ≤ K < N
- -10^9 ≤ A[i] ≤ 10^9
- Every element is at most K positions away from its correct sorted position.

### Sample Input

```text
7 3
6 5 3 2 8 10 9
```

### Sample Output

```text
2 3 5 6 8 9 10
```

### Explanation

The given array is nearly sorted because every element is at most 3 positions away from its correct position.

A Min Heap is used to repeatedly extract the smallest available element.

The final sorted array is `[2, 3, 5, 6, 8, 9, 10]`.

### Hint

Create a Min Heap and insert the first K + 1 elements.

Then repeat the following steps:

- Remove the smallest element from the heap and place it in the next output position.
- Insert the next element from the array into the heap.

After processing all input elements, remove the remaining elements from the heap.

### Test Cases

| #   | Type                  | Input                                | Expected Output              |
| --- | --------------------- | ------------------------------------ | ---------------------------- |
| 1   | Sample                | `7 3` / `6 5 3 2 8 10 9`             | `2 3 5 6 8 9 10`             |
| 2   | Already sorted        | `5 2` / `1 2 3 4 5`                  | `1 2 3 4 5`                  |
| 3   | Reverse sorted, K = 4 | `5 4` / `5 4 3 2 1`                  | `1 2 3 4 5`                  |
| 4   | K = 0                 | `4 0` / `1 2 3 4`                    | `1 2 3 4`                    |
| 5   | Single element        | `1 0` / `7`                          | `7`                          |
| 6   | Duplicate elements    | `6 2` / `3 2 2 1 4 3`                | `1 2 2 3 3 4`                |
| 7   | Negative numbers      | `5 2` / `0 -2 -1 2 1`                | `-2 -1 0 1 2`                |
| 8   | Two elements          | `2 1` / `9 3`                        | `3 9`                        |
| 9   | Mixed values          | `6 3` / `8 5 6 4 7 9`                | `4 5 6 7 8 9`                |
| 10  | Large values          | `4 2` / `1000000000 -1000000000 5 0` | `-1000000000 0 5 1000000000` |

**Time Complexity:** O(N log K) – Each element is inserted into and removed from a Min Heap of size at most K + 1.  
**Space Complexity:** O(K) – The Min Heap stores at most K + 1 elements.

---

## Common Mistakes

- Reverse Pairs: checking only whether the left element is greater than the right element instead of twice the right element.
- Reverse Pairs: counting pairs incorrectly during the merge step.
- Reverse Pairs: using an integer type that overflows during multiplication or counting.
- Maximum Gap: sorting the array directly instead of using the required linear-time bucket approach.
- Maximum Gap: ignoring empty buckets when calculating differences.
- Minimum Swaps: counting every misplaced element as one swap instead of identifying cycles.
- Minimum Swaps: forgetting that all elements are distinct in this problem.
- Nearly Sorted Array: inserting only K elements instead of K + 1 elements initially.
- Nearly Sorted Array: forgetting to process the remaining elements in the heap.
- Ignoring negative values, duplicates, and boundary cases.

## Learning Outcomes

After completing these problems, learners should understand:

- Using Merge Sort for advanced counting problems.
- Applying bucket-based techniques to achieve linear-time sorting.
- Finding minimum swaps using cycle decomposition.
- Using Min Heaps to sort nearly sorted arrays.
- Choosing an appropriate sorting technique based on the problem constraints.

## Next Level

Continue to advanced problems involving sorting, divide-and-conquer, heaps, and optimization techniques.
