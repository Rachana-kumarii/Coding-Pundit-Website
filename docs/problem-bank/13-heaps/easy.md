# Heaps – Easy

## Overview

A Heap is a complete binary tree that follows a specific ordering property.

There are two main types of heaps:

- **Max Heap:** Every parent node is greater than or equal to its children.
- **Min Heap:** Every parent node is smaller than or equal to its children.

Heaps are commonly used in priority queues, heap sort, and efficient minimum and maximum element retrieval.

Easy-level heap problems introduce heap construction, insertion, deletion, and accessing the root element.

## Prerequisites

- Arrays
- Binary tree basics
- Complete binary tree
- Parent-child relationships
- Recursion
- Array indexing
- Time and space complexity

## Common Heap Convention

- All elements are distinct unless a problem explicitly states otherwise.
- The heap is represented using a zero-indexed array.
- For an element at index `i`:
  - Parent: `(i - 1) / 2`
  - Left child: `2 * i + 1`
  - Right child: `2 * i + 2`
- Integer division is used for the parent index.
- For empty heaps, follow the output rule of the individual problem.

## Problem List

| No. | Problem Title                      | Tags                     | Time     | Space          | Status  |
| --- | ---------------------------------- | ------------------------ | -------- | -------------- | ------- |
| 1   | Build a Max Heap                   | Max Heap, Heapify, Array | O(N)     | O(1)           | Pending |
| 2   | Build a Min Heap                   | Min Heap, Heapify, Array | O(N)     | O(1)           | Pending |
| 3   | Find Maximum Element in a Max Heap | Max Heap, Array          | O(1)     | O(1)           | Pending |
| 4   | Find Minimum Element in a Min Heap | Min Heap, Array          | O(1)     | O(1)           | Pending |
| 5   | Insert an Element into a Max Heap  | Max Heap, Insertion      | O(log N) | O(1) auxiliary | Pending |
| 6   | Insert an Element into a Min Heap  | Min Heap, Insertion      | O(log N) | O(1) auxiliary | Pending |

---

## Problem 1: Build a Max Heap

**Difficulty:** Easy

**Topic:** Heaps

**Tags:** Max Heap, Heapify, Array

### Problem Statement

You are given an array of N distinct integers.

Convert the array into a Max Heap using the bottom-up heap construction method.

A Max Heap is a complete binary tree in which every parent node is greater than its children.

Print the resulting heap in level-order array representation.

If N is 0, print `EMPTY`.

### Input Format

- The first line contains an integer N.
- The second line contains N distinct integers.

If N is 0, the second line is omitted.

### Output Format

Print the elements of the Max Heap in array order, separated by spaces.

Print `EMPTY` if N is 0.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Each element ≤ 10^9
- All elements are distinct.

### Sample Input

```text
6
3 9 2 1 4 5
```

### Sample Output

```text
9 4 5 1 3 2
```

### Explanation

The bottom-up heap construction method starts from the last non-leaf node and applies Max Heapify.

The resulting array represents a valid Max Heap:

- 9 is greater than 4 and 5.
- 4 is greater than 1 and 3.
- 5 is greater than 2.

### Hint

The last non-leaf node is at index:

`N / 2 - 1`

Apply Max Heapify from this index down to index 0.

At every node, compare its value with its children and move the largest value to the parent position.

### Test Cases

| No. | Input                       | Expected Output         |
| --- | --------------------------- | ----------------------- |
| 1   | `0`                         | `EMPTY`                 |
| 2   | `1 / 5`                     | `5`                     |
| 3   | `3 / 1 2 3`                 | `3 2 1`                 |
| 4   | `5 / 4 10 3 5 1`            | `10 5 3 4 1`            |
| 5   | `6 / 3 9 2 1 4 5`           | `9 4 5 1 3 2`           |
| 6   | `5 / 9 8 7 6 5`             | `9 8 7 6 5`             |
| 7   | `5 / 1 2 3 4 5`             | `5 4 3 1 2`             |
| 8   | `7 / 10 20 15 30 40 50 100` | `100 40 50 30 20 10 15` |
| 9   | `4 / -5 -2 -8 -1`           | `-1 -2 -8 -5`           |
| 10  | `6 / 12 7 6 10 8 20`        | `20 10 12 7 8 6`        |

### Complexity Analysis

- **Time Complexity:** O(N), because bottom-up heap construction takes linear time.
- **Space Complexity:** O(1) auxiliary space for in-place heap construction.

---

## Problem 2: Build a Min Heap

**Difficulty:** Easy

**Topic:** Heaps

**Tags:** Min Heap, Heapify, Array

### Problem Statement

You are given an array of N distinct integers.

Convert the array into a Min Heap using the bottom-up heap construction method.

A Min Heap is a complete binary tree in which every parent node is smaller than its children.

Print the resulting heap in level-order array representation.

If N is 0, print `EMPTY`.

### Input Format

- The first line contains an integer N.
- The second line contains N distinct integers.

If N is 0, the second line is omitted.

### Output Format

Print the elements of the Min Heap in array order, separated by spaces.

Print `EMPTY` if N is 0.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Each element ≤ 10^9
- All elements are distinct.

### Sample Input

```text
6
3 9 2 1 4 5
```

### Sample Output

```text
1 3 2 9 4 5
```

### Explanation

The bottom-up heap construction method creates a valid Min Heap.

- 1 is smaller than 3 and 2.
- 3 is smaller than 9 and 4.
- 2 is smaller than 5.

### Hint

The last non-leaf node is at index:

`N / 2 - 1`

Apply Min Heapify from this index down to index 0.

At every node, compare its value with its children and move the smallest value to the parent position.

### Test Cases

| No. | Input                       | Expected Output         |
| --- | --------------------------- | ----------------------- |
| 1   | `0`                         | `EMPTY`                 |
| 2   | `1 / 5`                     | `5`                     |
| 3   | `3 / 3 2 1`                 | `1 2 3`                 |
| 4   | `5 / 4 10 3 5 1`            | `1 4 3 5 10`            |
| 5   | `6 / 3 9 2 1 4 5`           | `1 3 2 9 4 5`           |
| 6   | `5 / 9 8 7 6 5`             | `5 6 7 9 8`             |
| 7   | `5 / 1 2 3 4 5`             | `1 2 3 4 5`             |
| 8   | `7 / 10 20 15 30 40 50 100` | `10 20 15 30 40 50 100` |
| 9   | `4 / -5 -2 -8 -1`           | `-8 -2 -5 -1`           |
| 10  | `6 / 12 7 6 10 8 20`        | `6 7 12 10 8 20`        |

### Complexity Analysis

- **Time Complexity:** O(N), because bottom-up heap construction takes linear time.
- **Space Complexity:** O(1) auxiliary space for in-place heap construction.

---

## Problem 3: Find Maximum Element in a Max Heap

**Difficulty:** Easy

**Topic:** Heaps

**Tags:** Max Heap, Array, Root Element

### Problem Statement

You are given an array representing a valid Max Heap.

Find the maximum element in the heap.

A Max Heap stores its maximum element at the root, which is the first element of the array.

If the heap is empty, print `EMPTY`.

### Input Format

- The first line contains an integer N.
- The second line contains N integers representing a valid Max Heap.

If N is 0, the second line is omitted.

### Output Format

Print the maximum element.

Print `EMPTY` if the heap is empty.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Each element ≤ 10^9
- All elements are distinct.
- The input array must represent a valid Max Heap.

### Sample Input

```text
6
9 4 5 1 3 2
```

### Sample Output

```text
9
```

### Explanation

In a Max Heap, the root element is always the largest element.

The first element is 9.

Therefore, the maximum element is 9.

### Hint

The maximum element of a non-empty Max Heap is stored at index 0.

No traversal is required.

### Test Cases

| No. | Input                              | Expected Output |
| --- | ---------------------------------- | --------------- |
| 1   | `0`                                | `EMPTY`         |
| 2   | `1 / 5`                            | `5`             |
| 3   | `3 / 3 2 1`                        | `3`             |
| 4   | `5 / 10 8 7 6 5`                   | `10`            |
| 5   | `6 / 20 10 15 5 8 12`              | `20`            |
| 6   | `4 / -1 -2 -3 -4`                  | `-1`            |
| 7   | `5 / 100 50 80 20 30`              | `100`           |
| 8   | `3 / 9 4 7`                        | `9`             |
| 9   | `6 / 50 30 40 10 20 35`            | `50`            |
| 10  | `7 / 1000 500 900 200 300 700 800` | `1000`          |

### Complexity Analysis

- **Time Complexity:** O(1), because the maximum element is at index 0.
- **Space Complexity:** O(1).

---

## Problem 4: Find Minimum Element in a Min Heap

**Difficulty:** Easy

**Topic:** Heaps

**Tags:** Min Heap, Array, Root Element

### Problem Statement

You are given an array representing a valid Min Heap.

Find the minimum element in the heap.

A Min Heap stores its minimum element at the root, which is the first element of the array.

If the heap is empty, print `EMPTY`.

### Input Format

- The first line contains an integer N.
- The second line contains N integers representing a valid Min Heap.

If N is 0, the second line is omitted.

### Output Format

Print the minimum element.

Print `EMPTY` if the heap is empty.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Each element ≤ 10^9
- All elements are distinct.
- The input array must represent a valid Min Heap.

### Sample Input

```text
6
1 3 2 9 4 5
```

### Sample Output

```text
1
```

### Explanation

In a Min Heap, the root element is always the smallest element.

The first element is 1.

Therefore, the minimum element is 1.

### Hint

The minimum element of a non-empty Min Heap is stored at index 0.

No traversal is required.

### Test Cases

| No. | Input                              | Expected Output |
| --- | ---------------------------------- | --------------- |
| 1   | `0`                                | `EMPTY`         |
| 2   | `1 / 5`                            | `5`             |
| 3   | `3 / 1 2 3`                        | `1`             |
| 4   | `5 / 1 4 3 10 5`                   | `1`             |
| 5   | `6 / 2 4 3 9 5 8`                  | `2`             |
| 6   | `4 / -8 -5 -3 -1`                  | `-8`            |
| 7   | `5 / 10 20 15 30 40`               | `10`            |
| 8   | `3 / 4 9 7`                        | `4`             |
| 9   | `6 / 5 10 8 20 15 12`              | `5`             |
| 10  | `7 / -100 -50 -90 -20 -30 -70 -80` | `-100`          |

### Complexity Analysis

- **Time Complexity:** O(1), because the minimum element is at index 0.
- **Space Complexity:** O(1).

---

## Problem 5: Insert an Element into a Max Heap

**Difficulty:** Easy

**Topic:** Heaps

**Tags:** Max Heap, Insertion, Heapify

### Problem Statement

You are given an array representing a valid Max Heap.

Insert a new integer X into the heap while maintaining the Max Heap property.

Print the resulting heap in level-order array representation.

### Input Format

- The first line contains an integer N.
- The second line contains N distinct integers representing a valid Max Heap.
- The third line contains an integer X to insert.

If N is 0, the second line is omitted.

### Output Format

Print the resulting Max Heap as a space-separated array.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Each element, X ≤ 10^9
- All existing elements are distinct.
- X is not already present in the heap.
- The input array represents a valid Max Heap.

### Sample Input

```text
5
10 8 7 6 5
15
```

### Sample Output

```text
15 8 10 6 5 7
```

### Explanation

Insert 15 at the next available position.

The new element is compared with its parent.

Since 15 is greater than its parent, swap them.

Continue moving upward until the Max Heap property is restored.

The resulting heap is:

`15 8 10 6 5 7`

### Hint

1. Insert X at the end of the array.
2. Compare X with its parent.
3. If X is greater than its parent, swap them.
4. Repeat until the parent is greater than X or X reaches the root.

This operation is also called sift-up or heapify-up.

### Test Cases

| No. | Input                        | Expected Output        |
| --- | ---------------------------- | ---------------------- |
| 1   | `0 / 10`                     | `10`                   |
| 2   | `1 / 5 / 8`                  | `8 5`                  |
| 3   | `1 / 5 / 2`                  | `5 2`                  |
| 4   | `3 / 9 4 7 / 10`             | `10 9 7 4`             |
| 5   | `5 / 10 8 7 6 5 / 15`        | `15 8 10 6 5 7`        |
| 6   | `5 / 10 8 7 6 5 / 4`         | `10 8 7 6 5 4`         |
| 7   | `4 / 20 15 10 5 / 25`        | `25 20 10 5 15`        |
| 8   | `3 / -1 -3 -5 / 0`           | `0 -1 -5 -3`           |
| 9   | `6 / 50 30 40 10 20 35 / 45` | `50 30 45 10 20 35 40` |
| 10  | `5 / 100 80 90 60 70 / 110`  | `110 80 100 60 70 90`  |

### Complexity Analysis

- **Time Complexity:** O(log N), because the inserted element can move up at most the height of the heap.
- **Space Complexity:** O(1) auxiliary space.

---

## Problem 6: Insert an Element into a Min Heap

**Difficulty:** Easy

**Topic:** Heaps

**Tags:** Min Heap, Insertion, Heapify

### Problem Statement

You are given an array representing a valid Min Heap.

Insert a new integer X into the heap while maintaining the Min Heap property.

Print the resulting heap in level-order array representation.

### Input Format

- The first line contains an integer N.
- The second line contains N distinct integers representing a valid Min Heap.
- The third line contains an integer X to insert.

If N is 0, the second line is omitted.

### Output Format

Print the resulting Min Heap as a space-separated array.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ Each element, X ≤ 10^9
- All existing elements are distinct.
- X is not already present in the heap.
- The input array represents a valid Min Heap.

### Sample Input

```text
5
5 8 7 10 9
2
```

### Sample Output

```text
2 5 7 10 9 8
```

### Explanation

Insert 2 at the next available position.

Compare it with its parent.

Since 2 is smaller than its parent, swap them.

Continue moving upward until the Min Heap property is restored.

The resulting heap is:

`2 5 7 10 9 8`

### Hint

1. Insert X at the end of the array.
2. Compare X with its parent.
3. If X is smaller than its parent, swap them.
4. Repeat until the parent is smaller than X or X reaches the root.

This operation is also called sift-up or heapify-up.

### Test Cases

| No. | Input                     | Expected Output     |
| --- | ------------------------- | ------------------- |
| 1   | `0 / 10`                  | `10`                |
| 2   | `1 / 5 / 2`               | `2 5`               |
| 3   | `1 / 5 / 8`               | `5 8`               |
| 4   | `3 / 2 4 3 / 1`           | `1 2 3 4`           |
| 5   | `5 / 5 8 7 10 9 / 2`      | `2 5 7 10 9 8`      |
| 6   | `5 / 5 8 7 10 9 / 12`     | `5 8 7 10 9 12`     |
| 7   | `4 / 10 15 12 20 / 5`     | `5 10 12 20 15`     |
| 8   | `3 / -1 2 3 / -5`         | `-5 -1 3 2`         |
| 9   | `6 / 4 8 6 12 10 9 / 3`   | `3 4 6 8 10 9 12`   |
| 10  | `5 / 20 30 25 40 35 / 10` | `10 20 25 40 35 30` |

### Complexity Analysis

- **Time Complexity:** O(log N), because the inserted element can move up at most the height of the heap.
- **Space Complexity:** O(1) auxiliary space.

---

## Common Mistakes

- Confusing Max Heap with Min Heap.
- Assuming a heap is a fully sorted array.
- Applying heapify from the root instead of the last non-leaf node during bottom-up construction.
- Forgetting that heap indexing starts from zero.
- Using an incorrect parent or child index.
- Forgetting to restore the heap property after insertion.
- Assuming the maximum element in a Min Heap is at the root.
- Assuming the minimum element in a Max Heap is at the root.
- Confusing bottom-up heap construction with repeated insertion.
- Ignoring negative values.
- Assuming heap operations always take O(1) time.

## Next Level

After completing Heaps – Easy, proceed to [Heaps – Medium](./medium.md) to practise deletion, heap sort, Kth largest and smallest elements, and priority queue operations.
