# Stacks – Easy

## Overview

A stack is a linear data structure that follows the **LIFO (Last In, First Out)** principle. The element inserted last is removed first.

Basic stack operations:

- **Push:** Insert an element into the stack.
- **Pop:** Remove the top element.
- **Peek:** View the top element without removing it.
- **isEmpty:** Check whether the stack is empty.

## Prerequisites

- Arrays
- Loops and conditionals
- Basic data structures
- Understanding of LIFO

## Problem List

| No. | Problem Title                       | Tags            | Time | Space | Status  |
| --- | ----------------------------------- | --------------- | ---- | ----- | ------- |
| 1   | Implement Stack Using Array         | Implementation  | O(1) | O(N)  | Pending |
| 2   | Implement Stack Using Linked List   | Implementation  | O(1) | O(N)  | Pending |
| 3   | Find the Top Element of a Stack     | Stack           | O(1) | O(1)  | Pending |
| 4   | Reverse a Stack Using Another Stack | Stack, Reversal | O(N) | O(N)  | Pending |

---

## Problem 1: Implement Stack Using Array

**Difficulty:** Easy

**Topic:** Stack

**Tags:** Implementation, Array

### Problem Statement

Implement a stack using an array. Your stack should support the following operations:

- PUSH X: Insert element X into the stack.
- POP: Remove the top element. If the stack is empty, print `EMPTY`.
- PEEK: Print the top element without removing it. If the stack is empty, print `EMPTY`.

The stack has a maximum capacity of N.

### Input Format

- The first line contains two integers N and Q, representing the stack capacity and number of operations.
- The next Q lines contain an operation: PUSH X, POP, or PEEK.

### Output Format

Print the result of each POP and PEEK operation on a new line. For invalid POP or PEEK operations, print `EMPTY`. If PUSH is attempted on a full stack, print `OVERFLOW`.

### Constraints

- 1 ≤ N ≤ 10^5
- 1 ≤ Q ≤ 10^5
- -10^9 ≤ X ≤ 10^9

### Sample Input

```text
3 6
PUSH 10
PUSH 20
PEEK
POP
PEEK
POP
```

### Sample Output

```text
20
20
10
```

### Explanation

- PUSH 10 inserts 10.
- PUSH 20 inserts 20.
- PEEK displays 20.
- POP removes 20.
- PEEK displays 10.
- POP removes 10.

### Hint

Maintain a variable `top` to track the index of the top element. Initially, set it to -1.

### Test Cases

| No. | Input                                                        | Expected Output  |
| --- | ------------------------------------------------------------ | ---------------- |
| 1   | `2 3` followed by `PUSH 5`, `POP`, `POP`                     | `5`, `EMPTY`     |
| 2   | `2 3` followed by `PUSH 4`, `PUSH 8`, `PEEK`                 | `8`              |
| 3   | `1 3` followed by `PUSH 7`, `PUSH 9`, `PEEK`                 | `OVERFLOW`, `7`  |
| 4   | `3 2` followed by `PEEK`, `POP`                              | `EMPTY`, `EMPTY` |
| 5   | `3 4` followed by `PUSH -5`, `PUSH 0`, `POP`, `PEEK`         | `0`, `-5`        |
| 6   | `2 4` followed by `PUSH 1`, `PUSH 2`, `POP`, `POP`           | `2`, `1`         |
| 7   | `1 2` followed by `PUSH 100`, `PEEK`                         | `100`            |
| 8   | `2 3` followed by `PUSH 3`, `PUSH 6`, `PUSH 9`               | `OVERFLOW`       |
| 9   | `3 5` followed by `PUSH 2`, `POP`, `PUSH 4`, `PEEK`, `POP`   | `2`, `4`, `4`    |
| 10  | `2 5` followed by `PUSH -1`, `PUSH -2`, `POP`, `PEEK`, `POP` | `-2`, `-1`, `-1` |

### Complexity Analysis

- **Time Complexity:** O(1) per operation.
- **Space Complexity:** O(N) for the stack array.

---

## Problem 2: Implement Stack Using Linked List

**Difficulty:** Easy

**Topic:** Stack

**Tags:** Linked List, Implementation

### Problem Statement

Implement a stack using a singly linked list. Support PUSH X, POP, and PEEK operations.

The stack should follow the LIFO principle. If POP or PEEK is performed on an empty stack, print `EMPTY`.

### Input Format

- The first line contains Q, the number of operations.
- The next Q lines contain PUSH X, POP, or PEEK.

### Output Format

Print the result of each POP and PEEK operation. Print `EMPTY` when the stack is empty.

### Constraints

- 1 ≤ Q ≤ 10^5
- -10^9 ≤ X ≤ 10^9

### Sample Input

```text
7
PUSH 5
PUSH 10
PEEK
POP
PEEK
POP
POP
```

### Sample Output

```text
10
10
5
EMPTY
```

### Explanation

The linked list stores the top element at its head. Every PUSH inserts a new node at the beginning, while POP removes the head node.

### Hint

Maintain a pointer called `top` that points to the first node of the linked list.

### Test Cases

| No. | Input                                                       | Expected Output       |
| --- | ----------------------------------------------------------- | --------------------- |
| 1   | `3` followed by `PUSH 5`, `PEEK`, `POP`                     | `5`, `5`              |
| 2   | `2` followed by `POP`, `PEEK`                               | `EMPTY`, `EMPTY`      |
| 3   | `4` followed by `PUSH 1`, `PUSH 2`, `PUSH 3`, `PEEK`        | `3`                   |
| 4   | `4` followed by `PUSH 7`, `POP`, `POP`, `PEEK`              | `7`, `EMPTY`, `EMPTY` |
| 5   | `5` followed by `PUSH -1`, `PUSH -2`, `PEEK`, `POP`, `PEEK` | `-2`, `-2`, `-1`      |
| 6   | `4` followed by `PUSH 10`, `PUSH 20`, `POP`, `POP`          | `20`, `10`            |
| 7   | `3` followed by `PUSH 0`, `PEEK`, `POP`                     | `0`, `0`              |
| 8   | `5` followed by `PUSH 4`, `PUSH 4`, `PEEK`, `POP`, `PEEK`   | `4`, `4`, `4`         |
| 9   | `4` followed by `PUSH 100`, `PUSH 200`, `PEEK`, `POP`       | `200`, `200`          |
| 10  | `3` followed by `PUSH -10`, `POP`, `PEEK`                   | `-10`, `EMPTY`        |

### Complexity Analysis

- **Time Complexity:** O(1) per operation.
- **Space Complexity:** O(N), where N is the number of elements.

---

## Problem 3: Find the Top Element of a Stack

**Difficulty:** Easy

**Topic:** Stack

**Tags:** Stack, Peek

### Problem Statement

You are given a stack containing N integers, where the last element in the input represents the top of the stack.

Print the top element without removing it. If the stack is empty, print `EMPTY`.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers.

### Output Format

Print the top element of the stack or `EMPTY` if N is zero.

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
50
```

### Explanation

The last inserted element is 50, so it is the top element of the stack.

### Hint

Remember that a stack follows the Last In, First Out principle.

### Test Cases

| No. | Input                         | Expected Output |
| --- | ----------------------------- | --------------- |
| 1   | `1` followed by `5`           | `5`             |
| 2   | `3` followed by `1 2 3`       | `3`             |
| 3   | `4` followed by `10 20 30 40` | `40`            |
| 4   | `0`                           | `EMPTY`         |
| 5   | `2` followed by `-5 -10`      | `-10`           |
| 6   | `5` followed by `7 7 7 7 7`   | `7`             |
| 7   | `3` followed by `-1 0 1`      | `1`             |
| 8   | `1` followed by `1000000000`  | `1000000000`    |
| 9   | `4` followed by `9 8 7 6`     | `6`             |
| 10  | `2` followed by `0 -1`        | `-1`            |

### Complexity Analysis

- **Time Complexity:** O(1) if the stack is already constructed.
- **Space Complexity:** O(1) for the peek operation.

---

## Problem 4: Reverse a Stack Using Another Stack

**Difficulty:** Easy

**Topic:** Stack

**Tags:** Stack, Reversal

### Problem Statement

You are given a stack containing N integers, where the last element in the input represents the top of the stack.

Reverse the stack using another stack and print the elements from top to bottom after reversal.

### Input Format

- The first line contains N.
- The second line contains N space-separated integers from bottom to top.

### Output Format

Print the reversed stack from top to bottom.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```text
4
1 2 3 4
```

### Sample Output

```text
1 2 3 4
```

### Explanation

Initially, the stack from bottom to top is 1, 2, 3, 4. After reversing it, the new top-to-bottom order becomes 1, 2, 3, 4.

### Hint

Use an auxiliary stack to transfer all elements from the original stack. Transferring elements reverses their order.

### Test Cases

| No. | Input                         | Expected Output |
| --- | ----------------------------- | --------------- |
| 1   | `1` followed by `5`           | `5`             |
| 2   | `3` followed by `1 2 3`       | `1 2 3`         |
| 3   | `4` followed by `10 20 30 40` | `10 20 30 40`   |
| 4   | `0`                           | `EMPTY`         |
| 5   | `2` followed by `-1 -2`       | `-1 -2`         |
| 6   | `5` followed by `1 1 2 2 3`   | `1 1 2 2 3`     |
| 7   | `3` followed by `7 8 9`       | `7 8 9`         |
| 8   | `2` followed by `100 200`     | `100 200`       |
| 9   | `4` followed by `-5 0 5 10`   | `-5 0 5 10`     |
| 10  | `3` followed by `0 0 0`       | `0 0 0`         |

### Complexity Analysis

- **Time Complexity:** O(N), because each element is transferred.
- **Space Complexity:** O(N), for the auxiliary stack.

---

## Common Mistakes

- Removing an element instead of viewing it during PEEK.
- Forgetting to check whether the stack is empty before POP.
- Confusing the top element with the bottom element.
- Not handling stack overflow when using a fixed-size array.

## Next Level

Proceed to [Stacks – Medium](./medium.md) for problems involving expression evaluation, balanced parentheses, and stack-based algorithms.
