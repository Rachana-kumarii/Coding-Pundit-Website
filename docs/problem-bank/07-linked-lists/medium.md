# Linked Lists – Medium

## Overview

Medium-level linked list problems focus on modifying list connections, deleting nodes, reversing links, and finding nodes using efficient pointer techniques.

These problems help develop a deeper understanding of pointer manipulation and linked list traversal.

## Prerequisites

- Completed Easy Linked List problems
- Singly linked list implementation
- Node creation and traversal
- Insertion at the beginning
- Pointers and references
- Slow and fast pointer technique
- Basic time and space complexity

## Problem List

| No. | Problem Title                               | Tags                                | Time | Space | Status  |
| --- | ------------------------------------------- | ----------------------------------- | ---- | ----- | ------- |
| 1   | Delete a Node at a Given Position           | Linked List, Deletion               | O(N) | O(1)  | Pending |
| 2   | Reverse a Singly Linked List                | Linked List, Reversal               | O(N) | O(1)  | Pending |
| 3   | Find the Middle Node of a Linked List       | Linked List, Two Pointers           | O(N) | O(1)  | Pending |
| 4   | Remove Duplicates from a Sorted Linked List | Linked List, Two Pointers           | O(N) | O(1)  | Pending |
| 5   | Detect a Cycle in a Linked List             | Linked List, Fast and Slow Pointers | O(N) | O(1)  | Pending |

---

## Problem 1: Delete a Node at a Given Position

**Difficulty:** Medium

**Topic:** Linked Lists

**Tags:** Singly Linked List, Deletion, Pointers

### Problem Statement

You are given a singly linked list containing N integers and a zero-based position P.

Delete the node present at position P from the linked list.

After deletion, print the updated linked list.

If P is invalid, print `INVALID` and leave the linked list unchanged.

A position is invalid if P is less than 0 or greater than or equal to N.

If the list becomes empty after deletion, print `EMPTY`.

### Input Format

- The first line contains an integer N, representing the number of nodes.
- The second line contains N space-separated integers.
- The third line contains an integer P, representing the position to delete.

If N is 0, the second line is omitted and P is provided on the next line.

### Output Format

Print the updated linked list from head to tail.

- Print `EMPTY` if the list becomes empty.
- Print `INVALID` if the given position is invalid.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9
- -10^9 ≤ P ≤ 10^9

### Sample Input

```text
5
10 20 30 40 50
2
```

### Sample Output

```text
10 20 40 50
```

### Explanation

The original linked list is:

`10 → 20 → 30 → 40 → 50 → NULL`

The position to delete is 2.

Since indexing starts from 0, the node containing 30 is at position 2.

After deleting this node, the linked list becomes:

`10 → 20 → 40 → 50 → NULL`

### Hint

If P is 0, update the head to point to the second node.

Otherwise, traverse to the node at position P-1 and update its next pointer to skip the node being deleted.

Handle invalid positions before modifying the list.

### Test Cases

| No. | Input                    | Expected Output |
| --- | ------------------------ | --------------- |
| 1   | `0 / 0`                  | `INVALID`       |
| 2   | `1 / 10 / 0`             | `EMPTY`         |
| 3   | `1 / 10 / 1`             | `INVALID`       |
| 4   | `5 / 10 20 30 40 50 / 0` | `20 30 40 50`   |
| 5   | `5 / 10 20 30 40 50 / 4` | `10 20 30 40`   |
| 6   | `5 / 10 20 30 40 50 / 2` | `10 20 40 50`   |
| 7   | `4 / 5 5 5 5 / 1`        | `5 5 5`         |
| 8   | `3 / -1 -2 -3 / 2`       | `-1 -2`         |
| 9   | `3 / 1 2 3 / -1`         | `INVALID`       |
| 10  | `3 / 1 2 3 / 3`          | `INVALID`       |

### Complexity Analysis

- **Time Complexity:** O(N), because the list may need to be traversed to reach the required position.
- **Space Complexity:** O(1) auxiliary space.

---

## Problem 2: Reverse a Singly Linked List

**Difficulty:** Medium

**Topic:** Linked Lists

**Tags:** Singly Linked List, Reversal, Pointers

### Problem Statement

You are given a singly linked list containing N integers.

Reverse the linked list by changing the direction of its next pointers.

Print the reversed linked list from its new head to its tail.

You must reverse the links without creating another linked list or using an auxiliary array.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers.

If N is 0, the second line is omitted.

### Output Format

Print the reversed linked list from head to tail.

Print `EMPTY` if the list contains no nodes.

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
5 4 3 2 1
```

### Explanation

The original linked list is:

`1 → 2 → 3 → 4 → 5 → NULL`

After reversing the links, the new linked list becomes:

`5 → 4 → 3 → 2 → 1 → NULL`

The new head is the node containing 5.

### Hint

Use three pointers:

- `prev` to store the previous node.
- `current` to store the current node.
- `nextNode` to temporarily store the next node.

Reverse one link at a time and move forward until the entire list is reversed.

### Test Cases

| No. | Input                  | Expected Output    |
| --- | ---------------------- | ------------------ |
| 1   | `0`                    | `EMPTY`            |
| 2   | `1 / 10`               | `10`               |
| 3   | `2 / 1 2`              | `2 1`              |
| 4   | `5 / 1 2 3 4 5`        | `5 4 3 2 1`        |
| 5   | `4 / 7 7 7 7`          | `7 7 7 7`          |
| 6   | `4 / -1 -2 -3 -4`      | `-4 -3 -2 -1`      |
| 7   | `5 / 10 20 30 40 50`   | `50 40 30 20 10`   |
| 8   | `3 / 0 5 0`            | `0 5 0`            |
| 9   | `6 / 100 50 25 10 5 1` | `1 5 10 25 50 100` |
| 10  | `5 / -5 0 5 10 15`     | `15 10 5 0 -5`     |

### Complexity Analysis

- **Time Complexity:** O(N), because every node is visited once.
- **Space Complexity:** O(1) auxiliary space, because only three pointers are used.

---

## Problem 3: Find the Middle Node of a Linked List

**Difficulty:** Medium

**Topic:** Linked Lists

**Tags:** Singly Linked List, Two Pointers, Slow and Fast Pointers

### Problem Statement

You are given a singly linked list containing N integers.

Find and print the value of the middle node.

If the linked list contains an odd number of nodes, print the single middle node.

If the linked list contains an even number of nodes, print the second middle node.

If the list is empty, print `EMPTY`.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers.

If N is 0, the second line is omitted.

### Output Format

Print the value of the middle node.

Print `EMPTY` if the list contains no nodes.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```text
6
10 20 30 40 50 60
```

### Sample Output

```text
40
```

### Explanation

The linked list is:

`10 → 20 → 30 → 40 → 50 → 60 → NULL`

There are six nodes.

The two middle nodes are 30 and 40.

According to the problem definition, the second middle node is selected.

Therefore, the answer is 40.

### Hint

Use two pointers:

- Move the slow pointer one node at a time.
- Move the fast pointer two nodes at a time.

When the fast pointer reaches the end, the slow pointer will point to the required middle node.

### Test Cases

| No. | Input                   | Expected Output |
| --- | ----------------------- | --------------- |
| 1   | `0`                     | `EMPTY`         |
| 2   | `1 / 10`                | `10`            |
| 3   | `2 / 10 20`             | `20`            |
| 4   | `3 / 1 2 3`             | `2`             |
| 5   | `4 / 10 20 30 40`       | `30`            |
| 6   | `5 / 5 10 15 20 25`     | `15`            |
| 7   | `6 / -6 -5 -4 -3 -2 -1` | `-3`            |
| 8   | `7 / 2 4 6 8 10 12 14`  | `8`             |
| 9   | `8 / 1 2 3 4 5 6 7 8`   | `5`             |
| 10  | `5 / 9 9 9 9 9`         | `9`             |

### Complexity Analysis

- **Time Complexity:** O(N), because the fast pointer traverses the list at most once.
- **Space Complexity:** O(1), because only two pointers are used.

---

## Problem 4: Remove Duplicates from a Sorted Linked List

**Difficulty:** Medium

**Topic:** Linked Lists

**Tags:** Singly Linked List, Two Pointers, Duplicate Removal

### Problem Statement

You are given a sorted singly linked list containing N integers.

Remove all duplicate occurrences so that each distinct value appears exactly once.

The relative order of the remaining elements must be maintained.

The linked list is sorted in non-decreasing order, so duplicate values always appear next to each other.

Print the updated linked list.

If the list is empty, print `EMPTY`.

### Input Format

- The first line contains an integer N.
- The second line contains N integers in non-decreasing order.

If N is 0, the second line is omitted.

### Output Format

Print the linked list after removing duplicates.

Print `EMPTY` if the list contains no nodes.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9
- A[i] ≤ A[i+1] for every valid i.

### Sample Input

```text
7
1 1 2 2 2 3 4
```

### Sample Output

```text
1 2 3 4
```

### Explanation

The original linked list is:

`1 → 1 → 2 → 2 → 2 → 3 → 4 → NULL`

The repeated occurrences of 1 and 2 are removed.

The resulting linked list is:

`1 → 2 → 3 → 4 → NULL`

Each distinct value appears exactly once.

### Hint

Traverse the linked list using a current pointer.

If the current node and the next node contain the same value, skip the next node by updating the current node's next pointer.

Otherwise, move the current pointer forward.

### Test Cases

| No. | Input                     | Expected Output |
| --- | ------------------------- | --------------- |
| 1   | `0`                       | `EMPTY`         |
| 2   | `1 / 5`                   | `5`             |
| 3   | `5 / 1 1 1 1 1`           | `1`             |
| 4   | `5 / 1 2 3 4 5`           | `1 2 3 4 5`     |
| 5   | `7 / 1 1 2 2 2 3 4`       | `1 2 3 4`       |
| 6   | `6 / -3 -3 -2 -2 -1 -1`   | `-3 -2 -1`      |
| 7   | `8 / 0 0 0 1 1 2 2 3`     | `0 1 2 3`       |
| 8   | `6 / 5 5 5 7 7 9`         | `5 7 9`         |
| 9   | `7 / -5 -5 0 0 0 10 10`   | `-5 0 10`       |
| 10  | `5 / 100 100 200 200 300` | `100 200 300`   |

### Complexity Analysis

- **Time Complexity:** O(N), because each node is visited at most once.
- **Space Complexity:** O(1) auxiliary space, because duplicates are removed by changing pointers.

---

## Problem 5: Detect a Cycle in a Linked List

**Difficulty:** Medium

**Topic:** Linked Lists

**Tags:** Singly Linked List, Cycle Detection, Fast and Slow Pointers

### Problem Statement

You are given a singly linked list containing N nodes.

The list may contain a cycle.

A cycle exists if following the next pointers eventually leads back to a previously visited node instead of reaching NULL.

You are also given an integer POS representing the zero-based index of the node where the last node connects.

- If POS = -1, the last node points to NULL and the list does not contain a cycle.
- Otherwise, the last node points to the node at index POS.

Determine whether the linked list contains a cycle.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers.
- The third line contains an integer POS.

If N is 0, the second line is omitted.

### Output Format

Print `YES` if the linked list contains a cycle.

Otherwise, print `NO`.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9
- -1 ≤ POS < N
- POS = -1 when N = 0.

### Sample Input

```text
5
3 2 0 -4 5
1
```

### Sample Output

```text
YES
```

### Explanation

The linked list is initially connected as:

`3 → 2 → 0 → -4 → 5`

The last node, containing 5, connects back to the node at index 1, containing 2.

Therefore, the linked list contains a cycle.

### Hint

Use Floyd's Cycle Detection Algorithm.

Maintain two pointers:

- Slow pointer moves one node at a time.
- Fast pointer moves two nodes at a time.

If both pointers meet, a cycle exists.

If the fast pointer reaches NULL, no cycle exists.

### Test Cases

| No. | Input                        | Expected Output |
| --- | ---------------------------- | --------------- |
| 1   | `0 / -1`                     | `NO`            |
| 2   | `1 / 10 / -1`                | `NO`            |
| 3   | `1 / 10 / 0`                 | `YES`           |
| 4   | `2 / 1 2 / -1`               | `NO`            |
| 5   | `2 / 1 2 / 0`                | `YES`           |
| 6   | `5 / 1 2 3 4 5 / 2`          | `YES`           |
| 7   | `5 / 1 2 3 4 5 / -1`         | `NO`            |
| 8   | `4 / 7 7 7 7 / 3`            | `YES`           |
| 9   | `6 / -1 -2 -3 -4 -5 -6 / 4`  | `YES`           |
| 10  | `6 / 10 20 30 40 50 60 / -1` | `NO`            |

### Complexity Analysis

- **Time Complexity:** O(N), because the fast and slow pointers traverse the linked list in linear time.
- **Space Complexity:** O(1), because only two pointers are used.

---

## Common Mistakes

- Forgetting to update the head when deleting the first node.
- Losing the next node while reversing links.
- Selecting the first middle node instead of the second middle node for an even-sized list.
- Removing all occurrences of a value instead of keeping one occurrence when removing duplicates.
- Assuming every linked list ends with NULL.
- Using a visited array or hash set when constant auxiliary space is expected for cycle detection.
- Forgetting to handle empty and single-node linked lists.
- Incorrectly updating pointers after deleting a node.

## Next Level

Proceed to [Linked Lists – Hard](./hard.md) to practice advanced linked list techniques such as merging, rearranging, and complex pointer manipulation.
