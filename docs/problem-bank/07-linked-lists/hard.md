# Linked Lists – Hard

## Overview

Hard-level linked list problems focus on advanced pointer manipulation, efficient merging, sorting, and rearranging nodes.

These problems help develop strong problem-solving skills using linked lists without unnecessarily copying data into arrays or other data structures.

## Prerequisites

- Completed Easy and Medium Linked List problems
- Singly and doubly linked lists
- Pointer manipulation
- Slow and fast pointer techniques
- Linked list reversal
- Merge sort
- Recursion
- Time and space complexity analysis

## Problem List

| No. | Problem Title                 | Tags                                        | Time       | Space          | Status  |
| --- | ----------------------------- | ------------------------------------------- | ---------- | -------------- | ------- |
| 1   | Merge K Sorted Linked Lists   | Linked List, Heap, Divide and Conquer       | O(N log K) | O(K)           | Pending |
| 2   | Reverse Nodes in K-Group      | Linked List, Reversal, Recursion            | O(N)       | O(1) Iterative | Pending |
| 3   | Copy List with Random Pointer | Linked List, Hash Map, Deep Copy            | O(N)       | O(N)           | Pending |
| 4   | Sort a Linked List            | Linked List, Merge Sort, Divide and Conquer | O(N log N) | O(log N)       | Pending |
| 5   | Reorder List                  | Linked List, Two Pointers, Reversal         | O(N)       | O(1)           | Pending |

---

## Problem 1: Merge K Sorted Linked Lists

**Difficulty:** Hard

**Topic:** Linked Lists

**Tags:** Linked List, Heap, Divide and Conquer, Merging

### Problem Statement

You are given K singly linked lists. Each linked list is sorted in non-decreasing order.

Merge all K linked lists into one sorted linked list.

The resulting linked list must contain every element from all input lists exactly once.

If all input lists are empty, print `EMPTY`.

### Input Format

- The first line contains an integer K, representing the number of linked lists.
- Each of the next K lines contains:
  - An integer Ni, representing the number of nodes in that list.
  - Ni space-separated integers in non-decreasing order.

If a list is empty, its line contains only `0`.

### Output Format

Print all elements of the merged linked list in non-decreasing order, separated by spaces.

Print `EMPTY` if all K lists are empty.

### Constraints

- 1 ≤ K ≤ 10^4
- 0 ≤ Ni ≤ 10^4
- The sum of all Ni values is at most 10^5.
- -10^9 ≤ A[i] ≤ 10^9
- Every input linked list is sorted in non-decreasing order.

### Sample Input

```text
3
3 1 4 5
3 1 3 4
2 2 6
```

### Sample Output

```text
1 1 2 3 4 4 5 6
```

### Explanation

The three linked lists are:

- List 1: `1 → 4 → 5`
- List 2: `1 → 3 → 4`
- List 3: `2 → 6`

After merging all lists in sorted order:

`1 → 1 → 2 → 3 → 4 → 4 → 5 → 6 → NULL`

Every element is included exactly once for each occurrence in the input.

### Hint

Use a min-heap to store the smallest currently available node from each non-empty list.

Repeatedly remove the smallest node, append it to the result, and insert the next node from the same list into the heap.

### Test Cases

| No. | Input                                 | Expected Output     |
| --- | ------------------------------------- | ------------------- |
| 1   | `1 / 0`                               | `EMPTY`             |
| 2   | `1 / 1 10`                            | `10`                |
| 3   | `2 / 2 1 3 / 2 2 4`                   | `1 2 3 4`           |
| 4   | `3 / 3 1 4 5 / 3 1 3 4 / 2 2 6`       | `1 1 2 3 4 4 5 6`   |
| 5   | `3 / 0 / 0 / 0`                       | `EMPTY`             |
| 6   | `3 / 3 -5 0 5 / 2 -3 2 / 2 -4 4`      | `-5 -4 -3 0 2 4 5`  |
| 7   | `2 / 4 1 1 1 1 / 3 1 1 2`             | `1 1 1 1 1 1 2`     |
| 8   | `3 / 3 10 20 30 / 1 5 / 2 15 25`      | `5 10 15 20 25 30`  |
| 9   | `2 / 3 -10 -5 0 / 3 1 5 10`           | `-10 -5 0 1 5 10`   |
| 10  | `4 / 1 100 / 2 10 20 / 1 50 / 2 5 75` | `5 10 20 50 75 100` |

### Complexity Analysis

Let N be the total number of nodes and K be the number of linked lists.

- **Time Complexity:** O(N log K), using a min-heap.
- **Space Complexity:** O(K), for the min-heap, excluding the output list.

---

## Problem 2: Reverse Nodes in K-Group

**Difficulty:** Hard

**Topic:** Linked Lists

**Tags:** Linked List, Reversal, Pointers, Recursion

### Problem Statement

You are given a singly linked list containing N integers and an integer K.

Reverse the nodes of the linked list in groups of K.

Follow these rules:

- Reverse every complete group containing exactly K nodes.
- If the remaining number of nodes is less than K, leave those nodes in their original order.
- Change the links between nodes instead of changing their stored values.
- If K is 1, the linked list remains unchanged.

Print the resulting linked list.

### Input Format

- The first line contains two integers N and K.
- The second line contains N space-separated integers representing the linked list.

If N is 0, the second line is omitted.

### Output Format

Print the resulting linked list from head to tail.

Print `EMPTY` if the linked list contains no nodes.

### Constraints

- 0 ≤ N ≤ 10^5
- 1 ≤ K ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```text
8 3
1 2 3 4 5 6 7 8
```

### Sample Output

```text
3 2 1 6 5 4 7 8
```

### Explanation

The original linked list is:

`1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → NULL`

The first group is `1 → 2 → 3`.

After reversing:

`3 → 2 → 1`

The second group is `4 → 5 → 6`.

After reversing:

`6 → 5 → 4`

The remaining nodes `7 → 8` contain fewer than K nodes, so their order remains unchanged.

The final linked list is:

`3 → 2 → 1 → 6 → 5 → 4 → 7 → 8 → NULL`

### Hint

Before reversing a group, check whether it contains at least K nodes.

Use pointer manipulation to reverse the group and reconnect it with the previous and next groups.

Do not reverse an incomplete final group.

### Test Cases

| No. | Input                     | Expected Output     |
| --- | ------------------------- | ------------------- |
| 1   | `0 2`                     | `EMPTY`             |
| 2   | `1 1 / 10`                | `10`                |
| 3   | `5 1 / 1 2 3 4 5`         | `1 2 3 4 5`         |
| 4   | `4 2 / 1 2 3 4`           | `2 1 4 3`           |
| 5   | `5 2 / 1 2 3 4 5`         | `2 1 4 3 5`         |
| 6   | `6 3 / 1 2 3 4 5 6`       | `3 2 1 6 5 4`       |
| 7   | `7 3 / 1 2 3 4 5 6 7`     | `3 2 1 6 5 4 7`     |
| 8   | `4 5 / 1 2 3 4`           | `1 2 3 4`           |
| 9   | `6 6 / -1 -2 -3 -4 -5 -6` | `-6 -5 -4 -3 -2 -1` |
| 10  | `6 2 / 5 5 5 5 5 5`       | `5 5 5 5 5 5`       |

### Complexity Analysis

- **Time Complexity:** O(N), because every node is processed a constant number of times.
- **Space Complexity:** O(1) auxiliary space for an iterative solution. A recursive solution may require O(N/K) stack space.

---

## Problem 3: Copy List with Random Pointer

**Difficulty:** Hard

**Topic:** Linked Lists

**Tags:** Linked List, Hash Map, Random Pointer, Deep Copy

### Problem Statement

You are given a linked list containing N nodes.

Each node contains three components:

- `data`: An integer value.
- `next`: A pointer to the next node.
- `random`: A pointer to any node in the same linked list or NULL.

The random pointer may point to the current node, another node, or NULL.

Create a deep copy of the entire linked list.

The copied list must:

- Contain exactly N new nodes.
- Preserve the data values and next-pointer order.
- Preserve every random-pointer connection.
- Not share any node with the original linked list.

For this problem, nodes are identified by their zero-based positions in the original list.

### Input Format

- The first line contains an integer N.
- Each of the next N lines contains two integers:
  - `value`: The node's data.
  - `randomIndex`: The zero-based index of the node pointed to by its random pointer.

If randomIndex is -1, the random pointer is NULL.

If N is 0, there are no additional lines.

### Output Format

Print N lines representing the copied linked list.

Each line must contain:

`value randomIndex`

The randomIndex in the output represents the position of the corresponding copied node.

Print `EMPTY` if the original list contains no nodes.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ value ≤ 10^9
- -1 ≤ randomIndex < N

### Sample Input

```text
4
7 2
13 0
11 3
10 -1
```

### Sample Output

```text
7 2
13 0
11 3
10 -1
```

### Explanation

The original list contains four nodes.

- Node 0 has value 7 and points randomly to node 2.
- Node 1 has value 13 and points randomly to node 0.
- Node 2 has value 11 and points randomly to node 3.
- Node 3 has value 10 and has a NULL random pointer.

The copied list must preserve these exact connections while creating entirely new nodes.

The output describes the structure of the copied list. It does not mean that the original nodes can be reused.

### Hint

One approach is to use a hash map that maps every original node to its corresponding copied node.

Use two passes:

1. Create a copy of every node and store the original-to-copy mapping.
2. Assign the next and random pointers using the mapping.

### Test Cases

| No. | Input                                  | Expected Output                                        |
| --- | -------------------------------------- | ------------------------------------------------------ |
| 1   | `0`                                    | `EMPTY`                                                |
| 2   | `1 / 10 -1`                            | `10 -1`                                                |
| 3   | `2 / 10 1 / 20 0`                      | `10 1` then `20 0`                                     |
| 4   | `3 / 1 -1 / 2 -1 / 3 -1`               | `1 -1` then `2 -1` then `3 -1`                         |
| 5   | `3 / 5 0 / 5 1 / 5 2`                  | `5 0` then `5 1` then `5 2`                            |
| 6   | `4 / 7 2 / 13 0 / 11 3 / 10 -1`        | `7 2` then `13 0` then `11 3` then `10 -1`             |
| 7   | `3 / 1 2 / 2 2 / 3 0`                  | `1 2` then `2 2` then `3 0`                            |
| 8   | `4 / -1 3 / -2 0 / 0 1 / 5 2`          | `-1 3` then `-2 0` then `0 1` then `5 2`               |
| 9   | `2 / 100 0 / 200 -1`                   | `100 0` then `200 -1`                                  |
| 10  | `5 / 10 4 / 20 3 / 30 2 / 40 1 / 50 0` | `10 4` then `20 3` then `30 2` then `40 1` then `50 0` |

### Complexity Analysis

- **Time Complexity:** O(N), because each node is processed a constant number of times.
- **Space Complexity:** O(N), for the hash map and copied nodes.

---

## Problem 4: Sort a Linked List

**Difficulty:** Hard

**Topic:** Linked Lists

**Tags:** Linked List, Merge Sort, Divide and Conquer, Sorting

### Problem Statement

You are given a singly linked list containing N integers in an arbitrary order.

Sort the linked list in non-decreasing order.

You must rearrange the existing nodes by changing their next pointers.

Do not copy the node values into an array and sort the array.

If two or more nodes contain the same value, all occurrences must be preserved.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers.

If N is 0, the second line is omitted.

### Output Format

Print the sorted linked list from head to tail.

Print `EMPTY` if the linked list contains no nodes.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```text
6
4 2 1 3 6 5
```

### Sample Output

```text
1 2 3 4 5 6
```

### Explanation

The original linked list is:

`4 → 2 → 1 → 3 → 6 → 5 → NULL`

The list is divided into smaller parts, sorted, and merged.

The resulting sorted linked list is:

`1 → 2 → 3 → 4 → 5 → 6 → NULL`

All original nodes are retained.

### Hint

Use merge sort:

1. Find the middle node using slow and fast pointers.
2. Divide the linked list into two smaller lists.
3. Recursively sort both lists.
4. Merge the two sorted lists.

### Test Cases

| No. | Input                       | Expected Output         |
| --- | --------------------------- | ----------------------- |
| 1   | `0`                         | `EMPTY`                 |
| 2   | `1 / 10`                    | `10`                    |
| 3   | `5 / 5 4 3 2 1`             | `1 2 3 4 5`             |
| 4   | `5 / 1 2 3 4 5`             | `1 2 3 4 5`             |
| 5   | `6 / 4 2 1 3 6 5`           | `1 2 3 4 5 6`           |
| 6   | `5 / 7 7 7 7 7`             | `7 7 7 7 7`             |
| 7   | `6 / -5 3 -2 0 -10 4`       | `-10 -5 -2 0 3 4`       |
| 8   | `5 / 0 -1 0 1 -1`           | `-1 -1 0 0 1`           |
| 9   | `7 / 100 50 25 75 10 90 60` | `10 25 50 60 75 90 100` |
| 10  | `6 / -1 -3 -2 -5 -4 -6`     | `-6 -5 -4 -3 -2 -1`     |

### Complexity Analysis

- **Time Complexity:** O(N log N), because merge sort divides the list into logarithmic levels and processes all nodes at each level.
- **Space Complexity:** O(log N) auxiliary space for the recursive call stack.

---

## Problem 5: Reorder List

**Difficulty:** Hard

**Topic:** Linked Lists

**Tags:** Linked List, Two Pointers, Reversal, Rearrangement

### Problem Statement

You are given a singly linked list containing N integers.

Reorder the list so that its nodes appear in the following sequence:

`L0 → Ln → L1 → Ln-1 → L2 → Ln-2 → ...`

Here:

- L0 represents the first node.
- L1 represents the second node.
- Ln represents the last node.

The original relative order of nodes from the beginning and end must follow this alternating pattern.

You must rearrange the existing nodes by changing their next pointers.

Do not create a new linked list or change the stored values.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers.

If N is 0, the second line is omitted.

### Output Format

Print the reordered linked list from head to tail.

Print `EMPTY` if the linked list contains no nodes.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```text
5
1 2 3 4 5
```

### Sample Output

```text
1 5 2 4 3
```

### Explanation

The original linked list is:

`1 → 2 → 3 → 4 → 5 → NULL`

The first node is 1.

The last node is 5.

The second node is 2.

The second-last node is 4.

The remaining middle node is 3.

The reordered linked list becomes:

`1 → 5 → 2 → 4 → 3 → NULL`

### Hint

Use three main steps:

1. Find the middle of the linked list using slow and fast pointers.
2. Reverse the second half of the linked list.
3. Merge the first and reversed second halves alternately.

Be careful to reconnect the middle and avoid creating a cycle.

### Test Cases

| No. | Input                      | Expected Output        |
| --- | -------------------------- | ---------------------- |
| 1   | `0`                        | `EMPTY`                |
| 2   | `1 / 10`                   | `10`                   |
| 3   | `2 / 1 2`                  | `1 2`                  |
| 4   | `3 / 1 2 3`                | `1 3 2`                |
| 5   | `4 / 1 2 3 4`              | `1 4 2 3`              |
| 6   | `5 / 1 2 3 4 5`            | `1 5 2 4 3`            |
| 7   | `6 / 1 2 3 4 5 6`          | `1 6 2 5 3 4`          |
| 8   | `5 / 5 4 3 2 1`            | `5 1 4 2 3`            |
| 9   | `4 / -1 -2 -3 -4`          | `-1 -4 -2 -3`          |
| 10  | `7 / 10 20 30 40 50 60 70` | `10 70 20 60 30 50 40` |

### Complexity Analysis

- **Time Complexity:** O(N), because finding the middle, reversing the second half, and merging both halves each take linear time.
- **Space Complexity:** O(1) auxiliary space, because only a constant number of pointers are used.

---

## Common Mistakes

- Forgetting to preserve the next node before changing a pointer.
- Losing the head pointer while merging linked lists.
- Failing to handle empty input lists while merging K lists.
- Reversing an incomplete group in the K-group reversal problem.
- Copying original nodes instead of creating independent nodes in the random pointer problem.
- Forgetting to preserve random-pointer connections in a copied list.
- Using an array to sort node values instead of rearranging the existing nodes.
- Creating an accidental cycle while merging or reordering nodes.
- Forgetting to handle duplicate and negative values.
- Not checking single-node and empty-list cases.

## Next Level

After completing Linked Lists – Hard, proceed to [Stacks – Easy](../08-stacks/easy.md) to learn stack implementation and applications.
