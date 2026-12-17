# Linked Lists – Easy

## Overview

Easy-level linked list problems introduce the basic structure and operations of a singly linked list.

These problems help you understand how nodes are connected using pointers and how to traverse, search, count, and insert elements in a linked list.

## Prerequisites

- Basic programming fundamentals
- Variables, loops, and conditionals
- Arrays
- Structures or classes
- Pointers or references
- Basic understanding of dynamic memory allocation

## Problem List

| No. | Problem Title                           | Tags                   | Time | Space          | Status  |
| --- | --------------------------------------- | ---------------------- | ---- | -------------- | ------- |
| 1   | Create and Display a Singly Linked List | Linked List, Traversal | O(N) | O(N)           | Pending |
| 2   | Count the Number of Nodes               | Linked List, Traversal | O(N) | O(1)           | Pending |
| 3   | Search an Element in a Linked List      | Linked List, Searching | O(N) | O(1)           | Pending |
| 4   | Insert a Node at the Beginning          | Linked List, Insertion | O(1) | O(1) Auxiliary | Pending |

---

## Problem 1: Create and Display a Singly Linked List

**Difficulty:** Easy

**Topic:** Linked Lists

**Tags:** Singly Linked List, Node Creation, Traversal

### Problem Statement

Create a singly linked list containing N integers.

Each node consists of:

- Data: Stores an integer value.
- Next: Stores a reference or pointer to the next node.

Insert the given elements at the end of the linked list in the same order as they appear in the input.

Finally, traverse the linked list and print all elements from the first node to the last node.

If N is 0, print `EMPTY`.

### Input Format

- The first line contains an integer N, representing the number of nodes.
- The second line contains N space-separated integers.

If N is 0, the second line is omitted.

### Output Format

Print the elements of the linked list from head to tail, separated by spaces.

If the list is empty, print `EMPTY`.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```text
5
10 20 30 40 50
```

### Sample Output

```text
10 20 30 40 50
```

### Explanation

Five nodes are created and connected in the same order as the input.

The linked list becomes:

`10 → 20 → 30 → 40 → 50 → NULL`

Traversing from the head prints all five elements.

### Hint

Create a new node for every input value.

Maintain two pointers:

- `head`: Points to the first node.
- `tail`: Points to the last node.

Connect each new node to the tail and update the tail pointer.

### Test Cases

| No. | Input                | Expected Output  |
| --- | -------------------- | ---------------- |
| 1   | `0`                  | `EMPTY`          |
| 2   | `1 / 10`             | `10`             |
| 3   | `2 / 10 20`          | `10 20`          |
| 4   | `5 / 1 2 3 4 5`      | `1 2 3 4 5`      |
| 5   | `4 / 5 5 5 5`        | `5 5 5 5`        |
| 6   | `4 / -1 -2 -3 -4`    | `-1 -2 -3 -4`    |
| 7   | `3 / 0 10 0`         | `0 10 0`         |
| 8   | `5 / 100 50 25 10 5` | `100 50 25 10 5` |
| 9   | `3 / -10 0 10`       | `-10 0 10`       |
| 10  | `6 / 9 8 7 6 5 4`    | `9 8 7 6 5 4`    |

### Complexity Analysis

- **Time Complexity:** O(N), for creating and traversing the linked list.
- **Space Complexity:** O(N), for storing N nodes.

---

## Problem 2: Count the Number of Nodes

**Difficulty:** Easy

**Topic:** Linked Lists

**Tags:** Singly Linked List, Traversal, Counting

### Problem Statement

You are given a singly linked list containing N integers.

Find the total number of nodes present in the linked list.

A node is counted once, regardless of the value it stores.

If the linked list is empty, return 0.

### Input Format

- The first line contains an integer N, representing the number of nodes.
- The second line contains N space-separated integers representing the node values.

If N is 0, the second line is omitted.

### Output Format

Print a single integer representing the total number of nodes.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```text
5
10 20 30 40 50
```

### Sample Output

```text
5
```

### Explanation

The linked list contains five nodes:

`10 → 20 → 30 → 40 → 50 → NULL`

Starting from the head, visit every node and increase the counter by one.

The final count is 5.

### Hint

Initialize a counter to 0.

Start from the head and traverse the list until the current node becomes NULL.

Increase the counter for every visited node.

### Test Cases

| No. | Input                         | Expected Output |
| --- | ----------------------------- | --------------- |
| 1   | `0`                           | `0`             |
| 2   | `1 / 100`                     | `1`             |
| 3   | `2 / 10 20`                   | `2`             |
| 4   | `5 / 1 2 3 4 5`               | `5`             |
| 5   | `4 / 7 7 7 7`                 | `4`             |
| 6   | `6 / -1 -2 -3 -4 -5 -6`       | `6`             |
| 7   | `3 / 0 0 0`                   | `3`             |
| 8   | `8 / 10 20 30 40 50 60 70 80` | `8`             |
| 9   | `5 / 100 -100 0 50 -50`       | `5`             |
| 10  | `10 / 1 2 3 4 5 6 7 8 9 10`   | `10`            |

### Complexity Analysis

- **Time Complexity:** O(N), because every node is visited exactly once.
- **Space Complexity:** O(1) auxiliary space, because only a counter and a traversal pointer are used.

---

## Problem 3: Search an Element in a Linked List

**Difficulty:** Easy

**Topic:** Linked Lists

**Tags:** Singly Linked List, Searching, Traversal

### Problem Statement

You are given a singly linked list containing N integers and an integer X.

Find the first occurrence of X in the linked list.

Return the zero-based index of the first occurrence.

If X is not present in the linked list, return -1.

If the element occurs multiple times, return the index of its first occurrence.

### Input Format

- The first line contains an integer N, representing the number of nodes.
- The second line contains N space-separated integers.
- The third line contains an integer X, representing the target element.

If N is 0, the second line is omitted and the target is provided on the next line.

### Output Format

Print the zero-based index of the first occurrence of X.

If X is not found, print -1.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i], X ≤ 10^9

### Sample Input

```text
5
10 20 30 40 50
30
```

### Sample Output

```text
2
```

### Explanation

The linked list is:

`10 → 20 → 30 → 40 → 50 → NULL`

The target element is 30.

Using zero-based indexing:

- 10 is at index 0.
- 20 is at index 1.
- 30 is at index 2.

Therefore, the answer is 2.

### Hint

Start traversing the linked list from the head.

Maintain an index variable starting from 0.

Compare the current node's data with X. If they are equal, return the current index.

If the traversal reaches NULL without finding X, return -1.

### Test Cases

| No. | Input                               | Expected Output |
| --- | ----------------------------------- | --------------- |
| 1   | `0 / 10`                            | `-1`            |
| 2   | `1 / 5 / 5`                         | `0`             |
| 3   | `5 / 10 20 30 40 50 / 30`           | `2`             |
| 4   | `4 / 1 2 3 4 / 4`                   | `3`             |
| 5   | `4 / 1 2 3 4 / 5`                   | `-1`            |
| 6   | `5 / 7 7 7 7 7 / 7`                 | `0`             |
| 7   | `5 / -5 -3 -1 0 2 / -1`             | `2`             |
| 8   | `5 / 10 20 30 20 40 / 20`           | `1`             |
| 9   | `3 / 0 -1 0 / 0`                    | `0`             |
| 10  | `6 / 100 200 300 400 500 600 / 600` | `5`             |

### Complexity Analysis

- **Time Complexity:** O(N), because in the worst case every node must be checked.
- **Space Complexity:** O(1) auxiliary space, because only an index and a traversal pointer are required.

---

## Problem 4: Insert a Node at the Beginning

**Difficulty:** Easy

**Topic:** Linked Lists

**Tags:** Singly Linked List, Insertion, Pointers

### Problem Statement

You are given a singly linked list containing N integers and an integer X.

Insert a new node containing X at the beginning of the linked list.

The newly inserted node must become the head of the linked list.

Print the updated linked list from head to tail.

If the original linked list is empty, the new node becomes the only node.

### Input Format

- The first line contains an integer N, representing the number of existing nodes.
- The second line contains N space-separated integers.
- The third line contains an integer X, representing the value to insert.

If N is 0, the second line is omitted and X is provided on the next line.

### Output Format

Print the updated linked list from head to tail, separated by spaces.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i], X ≤ 10^9

### Sample Input

```text
4
10 20 30 40
5
```

### Sample Output

```text
5 10 20 30 40
```

### Explanation

The original linked list is:

`10 → 20 → 30 → 40 → NULL`

A new node containing 5 is created.

Its next pointer is connected to the original head.

The head is updated to point to the new node.

The resulting linked list is:

`5 → 10 → 20 → 30 → 40 → NULL`

### Hint

Create a new node containing X.

Set its next pointer to the current head.

Update head to point to the newly created node.

### Test Cases

| No. | Input                      | Expected Output      |
| --- | -------------------------- | -------------------- |
| 1   | `0 / 10`                   | `10`                 |
| 2   | `1 / 5 / 10`               | `10 5`               |
| 3   | `3 / 1 2 3 / 0`            | `0 1 2 3`            |
| 4   | `4 / 10 20 30 40 / 5`      | `5 10 20 30 40`      |
| 5   | `3 / 7 7 7 / 7`            | `7 7 7 7`            |
| 6   | `4 / -1 -2 -3 -4 / -5`     | `-5 -1 -2 -3 -4`     |
| 7   | `2 / 100 200 / 300`        | `300 100 200`        |
| 8   | `5 / 1 3 5 7 9 / 2`        | `2 1 3 5 7 9`        |
| 9   | `3 / 0 0 0 / -1`           | `-1 0 0 0`           |
| 10  | `5 / 50 40 30 20 10 / 100` | `100 50 40 30 20 10` |

### Complexity Analysis

- **Time Complexity:** O(1), because insertion at the beginning requires only a constant number of pointer updates.
- **Space Complexity:** O(1) auxiliary space, excluding the newly created node.

---

## Common Mistakes

- Forgetting to initialize the head pointer to NULL.
- Not connecting the new node to the existing list.
- Updating the head pointer incorrectly during insertion.
- Forgetting to stop traversal when the current node becomes NULL.
- Confusing node values with node positions.
- Using one-based indexing instead of zero-based indexing in searching.
- Not handling an empty linked list.
- Forgetting to consider duplicate values while searching.
- Losing the reference to the remaining linked list while updating pointers.

## Next Level

Proceed to [Linked Lists – Medium](./medium.md) to practice deletion, reversal, middle-node operations, and more advanced linked list techniques.
