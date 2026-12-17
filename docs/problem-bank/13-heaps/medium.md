# Heaps – Medium

## Overview

Medium-level heap problems focus on maintaining heap properties during deletion and extraction, sorting elements using heaps, and solving selection problems efficiently.

These problems introduce practical applications of Min Heaps, Max Heaps, and Priority Queues.

## Prerequisites

- Completed Heaps – Easy problems
- Min Heap and Max Heap
- Heapify-up and Heapify-down
- Array representation of binary heaps
- Sorting
- Basic understanding of priority queues
- Time and space complexity

## Problem List

| No. | Problem Title                   | Tags                     | Time           | Space | Status  |
| --- | ------------------------------- | ------------------------ | -------------- | ----- | ------- |
| 1   | Delete the Root from a Max Heap | Max Heap, Deletion       | O(log N)       | O(1)  | Pending |
| 2   | Delete the Root from a Min Heap | Min Heap, Deletion       | O(log N)       | O(1)  | Pending |
| 3   | Heap Sort in Ascending Order    | Heap Sort, Max Heap      | O(N log N)     | O(1)  | Pending |
| 4   | Find the Kth Largest Element    | Max Heap, Selection      | O(N + K log N) | O(N)  | Pending |
| 5   | Find the Kth Smallest Element   | Min Heap, Selection      | O(N + K log N) | O(N)  | Pending |
| 6   | Sort a Nearly Sorted Array      | Min Heap, Priority Queue | O(N log K)     | O(K)  | Pending |

---

## Problem 1: Delete the Root from a Max Heap

**Difficulty:** Medium

**Topic:** Heaps

**Tags:** Max Heap, Deletion, Heapify

### Problem Statement

You are given an array representing a valid Max Heap.

Delete the root element, which is the maximum element in the heap.

After deleting the root, restore the Max Heap property and print the resulting heap in level-order array representation.

If the heap contains only one element, deleting the root results in an empty heap.

### Input Format

- The first line contains an integer N.
- The second line contains N distinct integers representing a valid Max Heap.

If N is 0, the second line is omitted.

### Output Format

Print the resulting Max Heap as space-separated integers.

Print `EMPTY` if the heap becomes empty.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Each element ≤ 10^9
- All elements are distinct.
- The input array represents a valid Max Heap.

### Sample Input

```text
6
20 15 18 8 10 5
```

### Sample Output

```text
18 15 5 8 10
```

### Explanation

The root element 20 is removed.

Move the last element, 5, to the root position.

Compare 5 with its children 15 and 18.

Swap 5 with the larger child, 18.

The resulting heap is:

`18 15 5 8 10`

### Hint

1. Remove the root element.
2. Move the last element to index 0.
3. Reduce the heap size by one.
4. Apply Max Heapify-down from the root.

### Test Cases

| No. | Input                      | Expected Output     |
| --- | -------------------------- | ------------------- |
| 1   | `0`                        | `EMPTY`             |
| 2   | `1 / 5`                    | `EMPTY`             |
| 3   | `2 / 10 5`                 | `5`                 |
| 4   | `3 / 9 4 7`                | `7 4`               |
| 5   | `6 / 20 15 18 8 10 5`      | `18 15 5 8 10`      |
| 6   | `5 / 100 50 80 20 30`      | `80 50 30 20`       |
| 7   | `5 / 9 8 7 6 5`            | `8 6 7 5`           |
| 8   | `4 / -1 -2 -3 -4`          | `-2 -4 -3`          |
| 9   | `7 / 50 30 40 10 20 35 38` | `40 30 38 10 20 35` |
| 10  | `6 / 100 90 80 70 60 50`   | `90 70 80 50 60`    |

### Complexity Analysis

- **Time Complexity:** O(log N), because heapify-down takes at most the height of the heap.
- **Space Complexity:** O(1) auxiliary space.

---

## Problem 2: Delete the Root from a Min Heap

**Difficulty:** Medium

**Topic:** Heaps

**Tags:** Min Heap, Deletion, Heapify

### Problem Statement

You are given an array representing a valid Min Heap.

Delete the root element, which is the minimum element in the heap.

After deleting the root, restore the Min Heap property and print the resulting heap in level-order array representation.

If the heap contains only one element, deleting the root results in an empty heap.

### Input Format

- The first line contains an integer N.
- The second line contains N distinct integers representing a valid Min Heap.

If N is 0, the second line is omitted.

### Output Format

Print the resulting Min Heap as space-separated integers.

Print `EMPTY` if the heap becomes empty.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Each element ≤ 10^9
- All elements are distinct.
- The input array represents a valid Min Heap.

### Sample Input

```text
6
5 10 8 20 15 12
```

### Sample Output

```text
8 10 12 20 15
```

### Explanation

The root element 5 is removed.

Move the last element, 12, to the root position.

Compare 12 with its children 10 and 8.

Swap 12 with the smaller child, 8.

The resulting Min Heap is:

`8 10 12 20 15`

### Hint

1. Remove the root element.
2. Move the last element to index 0.
3. Reduce the heap size by one.
4. Apply Min Heapify-down from the root.

### Test Cases

| No. | Input                   | Expected Output  |
| --- | ----------------------- | ---------------- |
| 1   | `0`                     | `EMPTY`          |
| 2   | `1 / 5`                 | `EMPTY`          |
| 3   | `2 / 2 5`               | `5`              |
| 4   | `3 / 1 3 2`             | `2 3`            |
| 5   | `6 / 5 10 8 20 15 12`   | `8 10 12 20 15`  |
| 6   | `5 / 1 4 3 8 6`         | `3 4 6 8`        |
| 7   | `5 / 5 6 7 8 9`         | `6 8 7 9`        |
| 8   | `4 / -8 -5 -3 -1`       | `-5 -1 -3`       |
| 9   | `7 / 2 5 3 10 8 6 4`    | `3 5 4 10 8 6`   |
| 10  | `6 / 10 20 15 30 25 18` | `15 20 18 30 25` |

### Complexity Analysis

- **Time Complexity:** O(log N), because heapify-down takes at most the height of the heap.
- **Space Complexity:** O(1) auxiliary space.

---

## Problem 3: Heap Sort in Ascending Order

**Difficulty:** Medium

**Topic:** Heaps

**Tags:** Heap Sort, Max Heap, Sorting

### Problem Statement

You are given an array of N integers.

Sort the array in ascending order using the Heap Sort algorithm.

You must use a Max Heap to perform the sorting.

Print the sorted array.

If N is 0, print `EMPTY`.

### Input Format

- The first line contains an integer N.
- The second line contains N integers.

If N is 0, the second line is omitted.

### Output Format

Print the elements in ascending order, separated by spaces.

Print `EMPTY` if N is 0.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Each element ≤ 10^9
- Duplicate elements are allowed.

### Sample Input

```text
6
4 10 3 5 1 8
```

### Sample Output

```text
1 3 4 5 8 10
```

### Explanation

First, build a Max Heap from the given array.

Repeatedly:

1. Swap the root with the last element in the active heap.
2. Reduce the active heap size.
3. Apply Max Heapify to restore the heap property.

The extracted maximum elements are placed at the end, resulting in ascending order.

### Hint

Build a Max Heap using bottom-up heap construction.

Then repeatedly move the largest element to the end of the array.

### Test Cases

| No. | Input                   | Expected Output     |
| --- | ----------------------- | ------------------- |
| 1   | `0`                     | `EMPTY`             |
| 2   | `1 / 7`                 | `7`                 |
| 3   | `2 / 9 3`               | `3 9`               |
| 4   | `5 / 5 4 3 2 1`         | `1 2 3 4 5`         |
| 5   | `6 / 4 10 3 5 1 8`      | `1 3 4 5 8 10`      |
| 6   | `5 / 2 2 2 2 2`         | `2 2 2 2 2`         |
| 7   | `6 / -5 3 -1 8 0 -2`    | `-5 -2 -1 0 3 8`    |
| 8   | `7 / 12 7 19 3 15 8 1`  | `1 3 7 8 12 15 19`  |
| 9   | `5 / 100 -100 50 0 -50` | `-100 -50 0 50 100` |
| 10  | `8 / 9 1 6 3 8 2 7 4`   | `1 2 3 4 6 7 8 9`   |

### Complexity Analysis

- **Time Complexity:** O(N log N), because building the heap takes O(N) and extracting all elements takes O(N log N).
- **Space Complexity:** O(1) auxiliary space when Heap Sort is implemented in-place.

---

## Problem 4: Find the Kth Largest Element

**Difficulty:** Medium

**Topic:** Heaps

**Tags:** Max Heap, Priority Queue, Kth Largest

### Problem Statement

You are given an array of N integers and an integer K.

Find the Kth largest element in the array.

The largest element is considered the 1st largest element.

Duplicate values are counted separately according to their occurrences.

You must solve this problem using a Max Heap.

If K is invalid, print `INVALID`.

### Input Format

- The first line contains two integers N and K.
- The second line contains N integers.

### Output Format

Print the Kth largest element.

Print `INVALID` if K is less than 1 or greater than N.

### Constraints

- 1 ≤ N ≤ 10^5
- 1 ≤ K ≤ 10^5
- -10^9 ≤ Each element ≤ 10^9
- Duplicate elements are allowed.

### Sample Input

```text
6 3
7 10 4 3 20 15
```

### Sample Output

```text
10
```

### Explanation

Arrange the elements in descending order:

`20 15 10 7 4 3`

The third largest element is 10.

### Hint

1. Build a Max Heap from the array.
2. Extract the maximum element K times.
3. The element extracted on the Kth operation is the answer.

### Test Cases

| No. | Input                      | Expected Output |
| --- | -------------------------- | --------------- |
| 1   | `5 1 / 3 1 5 2 4`          | `5`             |
| 2   | `5 5 / 3 1 5 2 4`          | `1`             |
| 3   | `6 3 / 7 10 4 3 20 15`     | `10`            |
| 4   | `4 2 / 8 8 5 3`            | `8`             |
| 5   | `5 3 / -1 -5 -2 -8 -3`     | `-3`            |
| 6   | `7 4 / 12 7 19 3 15 8 1`   | `8`             |
| 7   | `6 2 / 100 50 90 80 70 60` | `90`            |
| 8   | `4 1 / -10 -20 -30 -40`    | `-10`           |
| 9   | `3 4 / 10 20 30`           | `INVALID`       |
| 10  | `5 0 / 10 20 30 40 50`     | `INVALID`       |

### Complexity Analysis

- **Time Complexity:** O(N + K log N), because heap construction takes O(N) and K extractions take O(K log N).
- **Space Complexity:** O(N) for storing the heap.

---

## Problem 5: Find the Kth Smallest Element

**Difficulty:** Medium

**Topic:** Heaps

**Tags:** Min Heap, Priority Queue, Kth Smallest

### Problem Statement

You are given an array of N integers and an integer K.

Find the Kth smallest element in the array.

The smallest element is considered the 1st smallest element.

Duplicate values are counted separately according to their occurrences.

You must solve this problem using a Min Heap.

If K is invalid, print `INVALID`.

### Input Format

- The first line contains two integers N and K.
- The second line contains N integers.

### Output Format

Print the Kth smallest element.

Print `INVALID` if K is less than 1 or greater than N.

### Constraints

- 1 ≤ N ≤ 10^5
- 1 ≤ K ≤ 10^5
- -10^9 ≤ Each element ≤ 10^9
- Duplicate elements are allowed.

### Sample Input

```text
6 3
7 10 4 3 20 15
```

### Sample Output

```text
7
```

### Explanation

Arrange the elements in ascending order:

`3 4 7 10 15 20`

The third smallest element is 7.

### Hint

1. Build a Min Heap from the array.
2. Extract the minimum element K times.
3. The element extracted on the Kth operation is the answer.

### Test Cases

| No. | Input                      | Expected Output |
| --- | -------------------------- | --------------- |
| 1   | `5 1 / 3 1 5 2 4`          | `1`             |
| 2   | `5 5 / 3 1 5 2 4`          | `5`             |
| 3   | `6 3 / 7 10 4 3 20 15`     | `7`             |
| 4   | `4 2 / 8 8 5 3`            | `5`             |
| 5   | `5 3 / -1 -5 -2 -8 -3`     | `-3`            |
| 6   | `7 4 / 12 7 19 3 15 8 1`   | `8`             |
| 7   | `6 2 / 100 50 90 80 70 60` | `60`            |
| 8   | `4 1 / -10 -20 -30 -40`    | `-40`           |
| 9   | `3 4 / 10 20 30`           | `INVALID`       |
| 10  | `5 0 / 10 20 30 40 50`     | `INVALID`       |

### Complexity Analysis

- **Time Complexity:** O(N + K log N), because heap construction takes O(N) and K extractions take O(K log N).
- **Space Complexity:** O(N) for storing the heap.

---

## Problem 6: Sort a Nearly Sorted Array

**Difficulty:** Medium

**Topic:** Heaps

**Tags:** Min Heap, Priority Queue, K-Sorted Array

### Problem Statement

You are given an array of N integers that is nearly sorted.

An array is called K-sorted if every element is at most K positions away from its correct position in the fully sorted array.

Sort the array in ascending order using a Min Heap.

Print the sorted array.

### Input Format

- The first line contains two integers N and K.
- The second line contains N integers.

If N is 0, the second line is omitted.

### Output Format

Print the sorted array as space-separated integers.

Print `EMPTY` if N is 0.

### Constraints

- 0 ≤ N ≤ 10^5
- 0 ≤ K ≤ N
- -10^9 ≤ Each element ≤ 10^9
- Duplicate elements are allowed.
- The input array is guaranteed to be K-sorted.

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

The array is 3-sorted.

Insert the first K+1 elements into a Min Heap.

Repeatedly extract the minimum element and insert the next available element.

After processing all elements, extract the remaining heap elements.

The resulting array is:

`2 3 5 6 8 9 10`

### Hint

1. Insert the first `min(N, K + 1)` elements into a Min Heap.
2. Extract the minimum element and place it in the next output position.
3. Insert the next array element into the heap if one remains.
4. Continue until all elements are processed.
5. Extract all remaining heap elements.

### Test Cases

| No. | Input                  | Expected Output  |
| --- | ---------------------- | ---------------- |
| 1   | `0 0`                  | `EMPTY`          |
| 2   | `1 0 / 5`              | `5`              |
| 3   | `5 0 / 1 2 3 4 5`      | `1 2 3 4 5`      |
| 4   | `5 4 / 5 4 3 2 1`      | `1 2 3 4 5`      |
| 5   | `7 3 / 6 5 3 2 8 10 9` | `2 3 5 6 8 9 10` |
| 6   | `6 2 / 3 1 2 6 4 5`    | `1 2 3 4 5 6`    |
| 7   | `6 2 / 2 1 3 4 6 5`    | `1 2 3 4 5 6`    |
| 8   | `5 4 / 9 7 5 3 1`      | `1 3 5 7 9`      |
| 9   | `6 2 / -1 -3 -2 0 2 1` | `-3 -2 -1 0 1 2` |
| 10  | `7 3 / 4 4 2 2 3 3 1`  | `1 2 2 3 3 4 4`  |

### Complexity Analysis

- **Time Complexity:** O(N log(K + 1)), because each element is inserted into and removed from a Min Heap containing at most K+1 elements.
- **Space Complexity:** O(K + 1) for the Min Heap.

---

## Common Mistakes

- Deleting the root without moving the last element to the root.
- Forgetting to reduce the heap size after deletion.
- Applying heapify-up instead of heapify-down after root deletion.
- Using a Min Heap when a Max Heap is required, or vice versa.
- Confusing Kth largest with Kth smallest.
- Ignoring duplicate values while finding Kth elements.
- Forgetting to validate K.
- Assuming Heap Sort produces descending order when using a Max Heap in the standard in-place method.
- Forgetting to insert the next element while sorting a nearly sorted array.
- Using an unnecessarily large heap for a K-sorted array.

## Next Level

After completing Heaps – Medium, proceed to [Heaps – Hard](./hard.md) to practise advanced priority queue applications, merging multiple sorted lists, and complex heap-based optimization problems.
