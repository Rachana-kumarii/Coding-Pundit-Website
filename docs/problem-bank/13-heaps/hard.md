# Heaps – Hard

## Overview

Hard-level heap problems focus on using heaps to solve complex problems efficiently.

These problems combine Min Heaps, Max Heaps, Priority Queues, and greedy algorithms to process large amounts of data.

You will practise maintaining two heaps simultaneously, selecting elements by frequency, merging multiple sorted arrays, finding the smallest range across sorted lists, and maximizing profit using priority queues.

## Prerequisites

- Completed Heaps – Easy and Medium problems
- Min Heap and Max Heap
- Priority Queues
- Heapify-up and Heapify-down
- Greedy algorithms
- Hash Maps
- Sorting and binary search basics
- Time and space complexity

## Problem List

| No. | Problem Title                                 | Tags                       | Time                   | Space          | Status  |
| --- | --------------------------------------------- | -------------------------- | ---------------------- | -------------- | ------- |
| 1   | Find Median from a Data Stream                | Two Heaps, Priority Queue  | O(log N) per insertion | O(N)           | Pending |
| 2   | Find Top K Frequent Elements                  | Hash Map, Min Heap         | O(N + M log K)         | O(M + K)       | Pending |
| 3   | Merge K Sorted Arrays                         | Min Heap, K-Way Merge      | O(T log K)             | O(K) auxiliary | Pending |
| 4   | Smallest Range Covering Elements from K Lists | Min Heap, K-Way Merge      | O(T log K)             | O(K) auxiliary | Pending |
| 5   | Maximize Capital by Selecting Projects        | Greedy, Max Heap, Min Heap | O(N log N + K log N)   | O(N)           | Pending |

Here, N is the number of input elements or projects, M is the number of distinct elements, K is the specified heap parameter, and T is the total number of elements across the sorted arrays or lists.

---

## Problem 1: Find Median from a Data Stream

**Difficulty:** Hard

**Topic:** Heaps

**Tags:** Two Heaps, Max Heap, Min Heap, Data Stream

### Problem Statement

You are given a stream of integers. Numbers arrive one at a time.

After each insertion, you may be asked to find the median of all numbers inserted so far.

Design a system that supports two operations:

- `ADD X`: Insert integer X into the data stream.
- `MEDIAN`: Print the median of all inserted elements.

Use two heaps:

- A Max Heap to store the smaller half of the numbers.
- A Min Heap to store the larger half of the numbers.

Maintain the following conditions:

1. The size of the Max Heap is either equal to the size of the Min Heap or exactly one greater.
2. Every element in the Max Heap is less than or equal to every element in the Min Heap.

The median is calculated as follows:

- If the number of elements is odd, the median is the root of the Max Heap.
- If the number of elements is even, the median is the average of the roots of both heaps.

A `MEDIAN` operation is guaranteed to occur only after at least one `ADD` operation.

### Input Format

- The first line contains an integer Q, representing the number of operations.
- The next Q lines contain one operation each:
  - `ADD X`
  - `MEDIAN`

### Output Format

For every `MEDIAN` operation, print the median on a separate line.

Print an integer without decimal places if the median is a whole number.

Otherwise, print exactly one digit after the decimal point.

### Constraints

- 1 ≤ Q ≤ 10^5
- -10^9 ≤ X ≤ 10^9
- At least one `ADD` operation occurs before every `MEDIAN` operation.
- At least one `MEDIAN` operation is present.

### Sample Input

```text
7
ADD 5
ADD 2
MEDIAN
ADD 10
MEDIAN
ADD 4
MEDIAN
```

### Sample Output

```text
3.5
5
4.5
```

### Explanation

After inserting 5 and 2:

Sorted elements: `2 5`

Median = (2 + 5) / 2 = 3.5

After inserting 10:

Sorted elements: `2 5 10`

Median = 5

After inserting 4:

Sorted elements: `2 4 5 10`

Median = (4 + 5) / 2 = 4.5

### Hint

Use two heaps to divide the numbers into smaller and larger halves.

- Insert a new number into the appropriate heap.
- Rebalance the heaps whenever their sizes differ by more than one or the Max Heap becomes smaller than the Min Heap.
- Calculate the median using the roots of the heaps.

Use a sufficiently wide numeric type when adding the two middle values.

### Test Cases

| No. | Input                                                                                       | Expected Output                |
| --- | ------------------------------------------------------------------------------------------- | ------------------------------ |
| 1   | `3 / ADD 10 / MEDIAN / ADD 20`                                                              | `10`                           |
| 2   | `5 / ADD 1 / ADD 2 / MEDIAN / ADD 3 / MEDIAN`                                               | `1.5` then `2`                 |
| 3   | `7 / ADD 5 / ADD 15 / ADD 1 / MEDIAN / ADD 3 / MEDIAN / ADD 8`                              | `5` then `4`                   |
| 4   | `5 / ADD -5 / ADD -1 / MEDIAN / ADD -3 / MEDIAN`                                            | `-3` then `-3`                 |
| 5   | `7 / ADD 100 / ADD 200 / ADD 300 / ADD 400 / MEDIAN / ADD 500 / MEDIAN`                     | `250` then `300`               |
| 6   | `7 / ADD 7 / ADD 7 / ADD 7 / MEDIAN / ADD 7 / MEDIAN / ADD 7`                               | `7` then `7`                   |
| 7   | `7 / ADD 10 / ADD 2 / ADD 8 / ADD 4 / MEDIAN / ADD 6 / MEDIAN`                              | `6` then `6`                   |
| 8   | `5 / ADD 1000000000 / ADD 999999999 / MEDIAN / ADD -1000000000 / MEDIAN`                    | `999999999.5` then `999999999` |
| 9   | `7 / ADD 9 / ADD 1 / ADD 5 / ADD 3 / MEDIAN / ADD 7 / MEDIAN`                               | `4` then `5`                   |
| 10  | `9 / ADD -10 / ADD -20 / ADD -30 / ADD -40 / MEDIAN / ADD -50 / ADD -60 / MEDIAN / ADD -70` | `-25` then `-35`               |

### Complexity Analysis

- **Time Complexity:** O(log N) per `ADD` operation because insertion and rebalancing take logarithmic time. A `MEDIAN` operation takes O(1).
- **Space Complexity:** O(N) for storing all inserted elements across the two heaps.

---

## Problem 2: Find Top K Frequent Elements

**Difficulty:** Hard

**Topic:** Heaps

**Tags:** Hash Map, Min Heap, Frequency Counting, Priority Queue

### Problem Statement

You are given an array of N integers and an integer K.

Find the K elements that occur most frequently in the array.

If two elements have the same frequency, the smaller element must appear first.

The final output must be ordered according to:

1. Higher frequency first.
2. Smaller value first when frequencies are equal.

You must use a Hash Map to calculate frequencies and a Min Heap to maintain the K most frequent elements.

If K is invalid, print `INVALID`.

### Input Format

- The first line contains two integers N and K.
- The second line contains N integers.

### Output Format

Print the K most frequent elements in the required order, separated by spaces.

Print `INVALID` if K is less than 1 or greater than the number of distinct elements.

### Constraints

- 1 ≤ N ≤ 10^5
- -10^9 ≤ Each element ≤ 10^9
- 1 ≤ K ≤ 10^5
- Duplicate elements are allowed.

### Sample Input

```text
8 3
1 1 1 2 2 3 3 3
```

### Sample Output

```text
1 3 2
```

### Explanation

The frequencies are:

- 1 occurs 3 times.
- 2 occurs 2 times.
- 3 occurs 3 times.

Elements 1 and 3 have the same frequency.

Since 1 is smaller than 3, it appears first.

The three most frequent elements are:

`1 3 2`

### Hint

1. Count the frequency of each distinct element using a Hash Map.
2. Maintain a Min Heap containing at most K elements.
3. Remove the least desirable element whenever the heap size exceeds K.
4. Arrange the selected elements by decreasing frequency and increasing value for ties.

For the heap ordering, an element is less desirable when it has a lower frequency, or when its frequency is equal and its value is larger.

### Test Cases

| No. | Input                              | Expected Output |
| --- | ---------------------------------- | --------------- |
| 1   | `6 1 / 1 1 2 2 2 3`                | `2`             |
| 2   | `6 2 / 1 1 2 2 3 3`                | `1 2`           |
| 3   | `8 3 / 1 1 1 2 2 3 3 3`            | `1 3 2`         |
| 4   | `7 2 / 5 5 5 4 4 3 3`              | `5 3`           |
| 5   | `8 3 / -1 -1 -2 -2 -2 0 0 0`       | `-2 0 -1`       |
| 6   | `5 5 / 4 3 2 1 5`                  | `1 2 3 4 5`     |
| 7   | `9 2 / 10 10 10 20 20 30 30 30 40` | `10 30`         |
| 8   | `6 4 / 7 7 8 8 9 9`                | `INVALID`       |
| 9   | `5 4 / 1 1 2 2 3`                  | `INVALID`       |
| 10  | `7 0 / 1 1 2 2 3 3 4`              | `INVALID`       |

### Complexity Analysis

Let M be the number of distinct elements.

- **Time Complexity:** O(N + M log K), because frequency counting takes O(N) and maintaining the heap takes O(M log K).
- **Space Complexity:** O(M + K) for the Hash Map and Min Heap.

---

## Problem 3: Merge K Sorted Arrays

**Difficulty:** Hard

**Topic:** Heaps

**Tags:** Min Heap, Priority Queue, K-Way Merge

### Problem Statement

You are given K arrays. Each array is sorted in non-decreasing order.

Merge all K arrays into one sorted array.

You must use a Min Heap to efficiently select the smallest available element from the arrays.

Duplicate elements must be preserved.

### Input Format

- The first line contains an integer K, representing the number of arrays.
- For each array:
  - The first line contains an integer N, representing its size.
  - The next line contains N sorted integers.

An empty array has N = 0, and its element line is omitted.

### Output Format

Print all elements from the K arrays in sorted non-decreasing order, separated by spaces.

If all arrays are empty, print `EMPTY`.

### Constraints

- 1 ≤ K ≤ 10^4
- 0 ≤ Size of each array ≤ 10^4
- Total number of elements across all arrays ≤ 10^5
- -10^9 ≤ Each element ≤ 10^9
- Every input array is sorted in non-decreasing order.

### Sample Input

```text
3
3
1 4 7
3
2 5 8
3
3 6 9
```

### Sample Output

```text
1 2 3 4 5 6 7 8 9
```

### Explanation

Initially, insert the first element of every non-empty array into the Min Heap.

The heap contains:

`1 2 3`

Extract the smallest element and insert the next element from the same array.

Continue until all elements have been processed.

The final merged array is:

`1 2 3 4 5 6 7 8 9`

### Hint

Each heap entry should store:

- The element value.
- The index of its source array.
- The index of the element inside that array.

Whenever an element is removed from the heap, insert the next element from its source array if one exists.

### Test Cases

| No. | Input                                                | Expected Output                  |
| --- | ---------------------------------------------------- | -------------------------------- |
| 1   | `1 / 3 / 1 2 3`                                      | `1 2 3`                          |
| 2   | `2 / 2 / 1 5 / 2 / 2 6`                              | `1 2 5 6`                        |
| 3   | `3 / 3 / 1 4 7 / 3 / 2 5 8 / 3 / 3 6 9`              | `1 2 3 4 5 6 7 8 9`              |
| 4   | `2 / 3 / 1 1 3 / 3 / 1 2 2`                          | `1 1 1 2 2 3`                    |
| 5   | `3 / 2 / -5 -1 / 3 / -4 0 3 / 2 / -2 2`              | `-5 -4 -2 -1 0 2 3`              |
| 6   | `3 / 0 / 2 / 1 4 / 0`                                | `1 4`                            |
| 7   | `4 / 2 / 10 20 / 2 / 5 15 / 2 / 1 30 / 2 / 8 25`     | `1 5 8 10 15 20 25 30`           |
| 8   | `2 / 4 / 1 3 5 7 / 4 / 2 4 6 8`                      | `1 2 3 4 5 6 7 8`                |
| 9   | `3 / 3 / 100 200 300 / 2 / 50 250 / 3 / 150 175 275` | `50 100 150 175 200 250 275 300` |
| 10  | `3 / 2 / -10 -10 / 3 / -10 0 0 / 2 / -5 5`           | `-10 -10 -10 -5 0 0 5`           |

### Complexity Analysis

Let T be the total number of elements across all arrays.

- **Time Complexity:** O(K + T log K), including initialization of the heap and processing all elements.
- **Space Complexity:** O(K) auxiliary space for the Min Heap, excluding the output array.

---

## Problem 4: Smallest Range Covering Elements from K Lists

**Difficulty:** Hard

**Topic:** Heaps

**Tags:** Min Heap, Priority Queue, K-Way Merge, Sliding Range

### Problem Statement

You are given K sorted lists of integers.

Find the smallest range [L, R] such that the range contains at least one element from every list.

The size of a range is calculated as:

`R - L`

If multiple ranges have the same size, choose the range with the smaller L.

You must use a Min Heap to solve this problem efficiently.

### Input Format

- The first line contains an integer K.
- For each list:
  - The first line contains an integer N, representing the number of elements.
  - The next line contains N sorted integers.

Every list is guaranteed to contain at least one element.

### Output Format

Print two integers L and R representing the smallest range.

### Constraints

- 1 ≤ K ≤ 10^4
- 1 ≤ Size of each list ≤ 10^4
- Total number of elements across all lists ≤ 10^5
- -10^9 ≤ Each element ≤ 10^9
- Every list is sorted in non-decreasing order.

### Sample Input

```text
3
5
4 10 15 24 26
4
0 9 12 20
5
5 18 22 30 35
```

### Sample Output

```text
20 24
```

### Explanation

We need a range containing at least one element from each list.

The range [20, 24] contains:

- 24 from the first list.
- 20 from the second list.
- 22 from the third list.

Its size is:

`24 - 20 = 4`

No smaller valid range exists.

### Hint

1. Insert the first element of each list into a Min Heap.
2. Maintain the maximum value among the currently selected elements.
3. Extract the minimum element from the heap.
4. Calculate the current range using the minimum and maximum values.
5. Update the answer if the range is smaller, or if it has the same size and a smaller starting value.
6. Insert the next element from the list that supplied the extracted element.
7. Stop when any list is exhausted.

### Test Cases

| No. | Input                                               | Expected Output |
| --- | --------------------------------------------------- | --------------- |
| 1   | `1 / 3 / 1 5 10`                                    | `1 1`           |
| 2   | `2 / 3 / 1 5 8 / 3 / 2 6 9`                         | `1 2`           |
| 3   | `3 / 3 / 1 10 20 / 3 / 2 11 21 / 3 / 3 12 22`       | `1 3`           |
| 4   | `3 / 3 / 4 10 15 / 3 / 0 9 12 / 3 / 5 18 22`        | `0 5`           |
| 5   | `3 / 4 / 1 4 8 15 / 4 / 2 5 9 16 / 4 / 3 6 10 17`   | `1 3`           |
| 6   | `2 / 3 / -10 -5 0 / 3 / -8 -4 1`                    | `-5 -4`         |
| 7   | `3 / 3 / 1 2 3 / 3 / 1 2 3 / 3 / 1 2 3`             | `1 1`           |
| 8   | `3 / 3 / 1 5 10 / 3 / 2 6 11 / 3 / 3 7 12`          | `1 3`           |
| 9   | `3 / 3 / 4 10 15 / 3 / 0 9 12 / 3 / 5 18 22`        | `0 5`           |
| 10  | `3 / 4 / 1 5 10 20 / 4 / 2 6 11 21 / 4 / 3 7 12 22` | `1 3`           |

### Complexity Analysis

Let T be the total number of elements across all lists.

- **Time Complexity:** O(K + T log K), because the heap contains at most one current element from each list.
- **Space Complexity:** O(K) auxiliary space for the Min Heap.

---

## Problem 5: Maximize Capital by Selecting Projects

**Difficulty:** Hard

**Topic:** Heaps

**Tags:** Greedy Algorithm, Max Heap, Min Heap, Priority Queue

### Problem Statement

You are given N projects.

Each project has:

- A capital requirement.
- A profit that you earn after completing the project.

You are also given:

- W: Your initial capital.
- K: The maximum number of projects you can complete.

You can start a project only if your current capital is greater than or equal to its capital requirement.

After completing a project, its profit is added to your current capital.

You can complete at most one project at a time, and each project can be selected only once.

Choose projects in an order that maximizes your final capital.

If multiple affordable projects have the same profit, choose the project with the smaller original index.

Projects with zero or negative profit should not be selected.

### Input Format

- The first line contains three integers N, K, and W.
- The second line contains N integers representing the capital requirements.
- The third line contains N integers representing the profits.

The project at index i uses the capital requirement and profit at index i.

### Output Format

Print the maximum capital that can be obtained after completing at most K projects.

### Constraints

- 1 ≤ N ≤ 10^5
- 0 ≤ K ≤ N
- 0 ≤ W ≤ 10^9
- 0 ≤ Capital requirement of each project ≤ 10^9
- -10^9 ≤ Profit of each project ≤ 10^9
- Final capital fits within a signed 64-bit integer.

### Sample Input

```text
4 2 0
0 1 1 2
1 2 3 5
```

### Sample Output

```text
4
```

### Explanation

Initial capital = 0.

Only the first project is affordable because its capital requirement is 0.

Complete the first project:

Capital = 0 + 1 = 1

Now the second and third projects are affordable.

Choose the third project because its profit is 3.

Final capital = 1 + 3 = 4.

Two projects have been completed, so the maximum capital is 4.

### Hint

Use two heaps:

- A Min Heap ordered by capital requirement.
- A Max Heap ordered by profit.

Steps:

1. Sort or insert all projects into a Min Heap according to their capital requirement.
2. Move every currently affordable project into the Max Heap.
3. Select the affordable project with the highest positive profit.
4. Add its profit to the current capital.
5. Repeat until K projects are completed or no profitable project is affordable.

For equal profits, select the project with the smaller original index.

### Test Cases

| No. | Input                              | Expected Output |
| --- | ---------------------------------- | --------------- |
| 1   | `3 2 0 / 0 1 1 / 1 2 3`            | `4`             |
| 2   | `3 2 1 / 0 1 2 / 1 2 3`            | `6`             |
| 3   | `4 3 0 / 1 2 3 4 / 5 6 7 8`        | `0`             |
| 4   | `4 2 10 / 0 5 10 15 / 1 2 3 4`     | `15`            |
| 5   | `5 3 0 / 0 0 1 2 3 / 1 2 5 6 10`   | `18`            |
| 6   | `3 3 5 / 0 1 2 / 0 -2 -5`          | `5`             |
| 7   | `4 2 2 / 0 2 3 4 / 1 10 20 30`     | `42`            |
| 8   | `4 4 0 / 0 0 0 0 / 5 5 5 5`        | `20`            |
| 9   | `3 2 0 / 0 0 1 / 2 2 100`          | `102`           |
| 10  | `5 3 3 / 2 3 4 5 6 / 1 4 10 20 30` | `57`            |

### Complexity Analysis

- **Time Complexity:** O(N log N + K log N), because projects are organized by capital requirement and each selected project is processed using a heap.
- **Space Complexity:** O(N) for storing the projects and the two heaps.

---

## Common Mistakes

- Forgetting to rebalance the two heaps while calculating the running median.
- Using the wrong heap to store the smaller or larger half of the data.
- Ignoring the tie-breaking rule when selecting frequent elements.
- Removing the wrong element from the heap during top K selection.
- Losing duplicate elements while merging sorted arrays.
- Forgetting to insert the next element from the same source array during K-way merging.
- Updating the smallest range before maintaining the current maximum value.
- Continuing the smallest-range algorithm after one list is exhausted.
- Selecting a project before checking whether its capital requirement is affordable.
- Choosing a project with zero or negative profit.
- Forgetting that a selected project cannot be selected again.
- Using an integer type that overflows when calculating the median or final capital.

## Next Level

After completing Heaps – Hard, revise all three difficulty levels and practise implementing heap-based solutions independently. Then move to [Graphs – Easy](../14-graphs/easy.md).
