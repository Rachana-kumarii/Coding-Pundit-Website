# Queues – Easy

## Overview

A queue is a linear data structure that follows the **FIFO (First In, First Out)** principle. The element inserted first is removed first.

Basic queue operations:

- **Enqueue:** Insert an element at the rear.
- **Dequeue:** Remove an element from the front.
- **Front:** View the first element without removing it.
- **Rear:** View the last element without removing it.
- **isEmpty:** Check whether the queue is empty.

## Prerequisites

- Arrays
- Loops and conditionals
- Basic data structures
- Understanding of FIFO
- Basic stack concepts

## Problem List

| No. | Problem Title                       | Tags               | Time | Space | Status  |
| --- | ----------------------------------- | ------------------ | ---- | ----- | ------- |
| 1   | Implement Queue Using Array         | Queue, Array       | O(1) | O(N)  | Pending |
| 2   | Implement Queue Using Linked List   | Queue, Linked List | O(1) | O(N)  | Pending |
| 3   | Find the Front and Rear Elements    | Queue              | O(1) | O(1)  | Pending |
| 4   | Generate Binary Numbers from 1 to N | Queue, String      | O(N) | O(N)  | Pending |

---

## Problem 1: Implement Queue Using Array

**Difficulty:** Easy

**Topic:** Queue

**Tags:** Queue, Array, Implementation

### Problem Statement

Implement a queue using an array with a fixed capacity of N.

Your queue should support the following operations:

- ENQUEUE X: Insert element X at the rear of the queue.
- DEQUEUE: Remove and print the front element. If the queue is empty, print `EMPTY`.
- FRONT: Print the front element without removing it. If the queue is empty, print `EMPTY`.

If an ENQUEUE operation is performed when the queue is full, print `OVERFLOW`.

### Input Format

- The first line contains two integers N and Q, representing the queue capacity and the number of operations.
- The next Q lines contain one operation each.

### Output Format

Print the result of every DEQUEUE and FRONT operation on a new line. Print `EMPTY` or `OVERFLOW` when applicable.

### Constraints

- 1 ≤ N ≤ 10^5
- 1 ≤ Q ≤ 10^5
- -10^9 ≤ X ≤ 10^9

### Sample Input

```text
3 6
ENQUEUE 10
ENQUEUE 20
FRONT
DEQUEUE
FRONT
DEQUEUE
```

### Sample Output

```text
10
10
20
20
```

### Explanation

- ENQUEUE 10 inserts 10.
- ENQUEUE 20 inserts 20.
- FRONT displays 10.
- DEQUEUE removes 10.
- FRONT now displays 20.
- DEQUEUE removes 20.

### Hint

Maintain front and rear indices to track the first and last elements. For this problem, use a simple linear queue and do not reuse positions freed by DEQUEUE.

### Test Cases

| No. | Input                                                                       | Expected Output        |
| --- | --------------------------------------------------------------------------- | ---------------------- |
| 1   | `2 3` followed by `ENQUEUE 5`, `FRONT`, `DEQUEUE`                           | `5`, `5`               |
| 2   | `2 2` followed by `DEQUEUE`, `FRONT`                                        | `EMPTY`, `EMPTY`       |
| 3   | `2 3` followed by `ENQUEUE 4`, `ENQUEUE 8`, `ENQUEUE 9`                     | `OVERFLOW`             |
| 4   | `3 4` followed by `ENQUEUE 1`, `ENQUEUE 2`, `DEQUEUE`, `FRONT`              | `1`, `2`               |
| 5   | `2 4` followed by `ENQUEUE -5`, `ENQUEUE 0`, `FRONT`, `DEQUEUE`             | `-5`, `-5`             |
| 6   | `3 5` followed by `ENQUEUE 10`, `DEQUEUE`, `DEQUEUE`, `FRONT`, `ENQUEUE 20` | `10`, `EMPTY`, `EMPTY` |
| 7   | `1 2` followed by `ENQUEUE 100`, `FRONT`                                    | `100`                  |
| 8   | `3 3` followed by `ENQUEUE 7`, `ENQUEUE 7`, `FRONT`                         | `7`                    |
| 9   | `2 3` followed by `ENQUEUE -1`, `ENQUEUE -2`, `DEQUEUE`                     | `-1`                   |
| 10  | `3 4` followed by `ENQUEUE 3`, `ENQUEUE 6`, `DEQUEUE`, `DEQUEUE`            | `3`, `6`               |

### Complexity Analysis

- **Time Complexity:** O(1) per operation.
- **Space Complexity:** O(N), for the array.

---

## Problem 2: Implement Queue Using Linked List

**Difficulty:** Easy

**Topic:** Queue

**Tags:** Queue, Linked List, Implementation

### Problem Statement

Implement a queue using a singly linked list.

Support the following operations:

- ENQUEUE X: Insert X at the rear of the queue.
- DEQUEUE: Remove and print the front element.
- FRONT: Print the front element without removing it.

If DEQUEUE or FRONT is performed on an empty queue, print `EMPTY`.

### Input Format

- The first line contains an integer Q, representing the number of operations.
- The next Q lines contain one operation each.

### Output Format

Print the result of each DEQUEUE and FRONT operation on a new line. Print `EMPTY` if the queue is empty.

### Constraints

- 1 ≤ Q ≤ 10^5
- -10^9 ≤ X ≤ 10^9

### Sample Input

```text
7
ENQUEUE 5
ENQUEUE 10
FRONT
DEQUEUE
FRONT
DEQUEUE
DEQUEUE
```

### Sample Output

```text
5
5
10
10
EMPTY
```

### Explanation

The first element inserted is 5, so it is removed first. After removing 5, the next front element becomes 10.

### Hint

Maintain two pointers: `front` and `rear`. Insert new nodes at the rear and remove nodes from the front.

### Test Cases

| No. | Input                                                                   | Expected Output       |
| --- | ----------------------------------------------------------------------- | --------------------- |
| 1   | `3` followed by `ENQUEUE 5`, `FRONT`, `DEQUEUE`                         | `5`, `5`              |
| 2   | `2` followed by `DEQUEUE`, `FRONT`                                      | `EMPTY`, `EMPTY`      |
| 3   | `4` followed by `ENQUEUE 1`, `ENQUEUE 2`, `ENQUEUE 3`, `FRONT`          | `1`                   |
| 4   | `4` followed by `ENQUEUE 7`, `DEQUEUE`, `FRONT`, `DEQUEUE`              | `7`, `EMPTY`, `EMPTY` |
| 5   | `5` followed by `ENQUEUE -1`, `ENQUEUE -2`, `FRONT`, `DEQUEUE`, `FRONT` | `-1`, `-1`, `-2`      |
| 6   | `4` followed by `ENQUEUE 10`, `ENQUEUE 20`, `DEQUEUE`, `DEQUEUE`        | `10`, `20`            |
| 7   | `3` followed by `ENQUEUE 0`, `FRONT`, `DEQUEUE`                         | `0`, `0`              |
| 8   | `5` followed by `ENQUEUE 4`, `ENQUEUE 4`, `FRONT`, `DEQUEUE`, `FRONT`   | `4`, `4`, `4`         |
| 9   | `4` followed by `ENQUEUE 100`, `ENQUEUE 200`, `FRONT`, `DEQUEUE`        | `100`, `100`          |
| 10  | `3` followed by `ENQUEUE -10`, `DEQUEUE`, `FRONT`                       | `-10`, `EMPTY`        |

### Complexity Analysis

- **Time Complexity:** O(1) per operation, using front and rear pointers.
- **Space Complexity:** O(N), where N is the number of elements.

---

## Problem 3: Find the Front and Rear Elements

**Difficulty:** Easy

**Topic:** Queue

**Tags:** Queue, Array, Front, Rear

### Problem Statement

You are given a queue containing N integers, where the elements are provided from front to rear.

Find and print the front and rear elements of the queue.

If the queue is empty, print `EMPTY`.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers from front to rear.

### Output Format

If the queue is not empty, print two space-separated integers: the front element followed by the rear element.

If the queue is empty, print `EMPTY`.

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
10 50
```

### Explanation

The first element, 10, is at the front of the queue. The last element, 50, is at the rear.

### Hint

Since the elements are already given from front to rear, the first element represents the front and the last element represents the rear.

### Test Cases

| No. | Input                         | Expected Output         |
| --- | ----------------------------- | ----------------------- |
| 1   | `1` followed by `5`           | `5 5`                   |
| 2   | `3` followed by `1 2 3`       | `1 3`                   |
| 3   | `4` followed by `10 20 30 40` | `10 40`                 |
| 4   | `0`                           | `EMPTY`                 |
| 5   | `2` followed by `-5 -10`      | `-5 -10`                |
| 6   | `5` followed by `7 7 7 7 7`   | `7 7`                   |
| 7   | `3` followed by `-1 0 1`      | `-1 1`                  |
| 8   | `1` followed by `1000000000`  | `1000000000 1000000000` |
| 9   | `4` followed by `9 8 7 6`     | `9 6`                   |
| 10  | `2` followed by `0 -1`        | `0 -1`                  |

### Complexity Analysis

- **Time Complexity:** O(1) to access the front and rear if the queue is already constructed and both positions are maintained.
- **Space Complexity:** O(1) auxiliary space.

---

## Problem 4: Generate Binary Numbers from 1 to N

**Difficulty:** Easy

**Topic:** Queue

**Tags:** Queue, Binary Numbers, String

### Problem Statement

You are given a positive integer N.

Generate and print the binary representations of all integers from 1 to N in increasing order.

You must use a queue to generate the binary numbers.

### Input Format

A single integer N.

### Output Format

Print N binary numbers separated by spaces.

### Constraints

- 1 ≤ N ≤ 10^5

### Sample Input

```text
5
```

### Sample Output

```text
1 10 11 100 101
```

### Explanation

The binary representations of integers from 1 to 5 are:

- 1 → 1
- 2 → 10
- 3 → 11
- 4 → 100
- 5 → 101

A queue can generate the next binary numbers by appending 0 and 1 to the current binary string.

### Hint

Start by inserting `"1"` into the queue. Remove the front string, print it, and insert two new strings formed by appending `0` and `1`.

### Test Cases

| No. | Input | Expected Output                          |
| --- | ----- | ---------------------------------------- |
| 1   | `1`   | `1`                                      |
| 2   | `2`   | `1 10`                                   |
| 3   | `3`   | `1 10 11`                                |
| 4   | `4`   | `1 10 11 100`                            |
| 5   | `5`   | `1 10 11 100 101`                        |
| 6   | `6`   | `1 10 11 100 101 110`                    |
| 7   | `7`   | `1 10 11 100 101 110 111`                |
| 8   | `8`   | `1 10 11 100 101 110 111 1000`           |
| 9   | `9`   | `1 10 11 100 101 110 111 1000 1001`      |
| 10  | `10`  | `1 10 11 100 101 110 111 1000 1001 1010` |

### Complexity Analysis

- **Time Complexity:** O(N log N), because each generated binary number has at most O(log N) digits.
- **Space Complexity:** O(N log N), for storing the generated binary strings in the queue.

---

## Common Mistakes

- Removing elements from the rear instead of the front.
- Inserting new elements at the front instead of the rear.
- Forgetting to update both front and rear when the last element is removed.
- Performing DEQUEUE on an empty queue.
- Confusing FIFO with the LIFO principle of stacks.
- Not maintaining the correct order while generating binary numbers.
