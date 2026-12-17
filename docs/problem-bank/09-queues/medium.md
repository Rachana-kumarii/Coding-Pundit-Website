# Queues – Medium

## Overview

Medium-level queue problems focus on circular queues, queue transformations, and using queues to solve scheduling and ordering problems efficiently.

These problems help develop an understanding of FIFO operations and their applications.

## Prerequisites

- Basic queue operations
- Arrays and linked lists
- Strings
- Loops and conditionals
- Basic understanding of circular queues
- Time and space complexity

## Problem List

| No. | Problem Title                                   | Tags                  | Time | Space | Status  |
| --- | ----------------------------------------------- | --------------------- | ---- | ----- | ------- |
| 1   | Implement Circular Queue                        | Queue, Array          | O(1) | O(N)  | Pending |
| 2   | Reverse First K Elements of a Queue             | Queue, Stack          | O(N) | O(N)  | Pending |
| 3   | First Non-Repeating Character in a Stream       | Queue, String         | O(N) | O(1)  | Pending |
| 4   | Interleave the First and Second Half of a Queue | Queue, Array          | O(N) | O(N)  | Pending |
| 5   | First Negative Integer in Every Window          | Queue, Sliding Window | O(N) | O(N)  | Pending |

---

## Problem 1: Implement Circular Queue

**Difficulty:** Medium

**Topic:** Queue

**Tags:** Circular Queue, Array, Implementation

### Problem Statement

Implement a circular queue of fixed capacity N.

A circular queue connects the last position of the array back to the first position, allowing previously freed spaces to be reused.

Support the following operations:

- ENQUEUE X: Insert X into the queue. If the queue is full, print `OVERFLOW`.
- DEQUEUE: Remove and print the front element. If the queue is empty, print `EMPTY`.
- FRONT: Print the front element without removing it. If the queue is empty, print `EMPTY`.

### Input Format

- The first line contains two integers N and Q, representing the capacity and number of operations.
- The next Q lines contain one operation each.

### Output Format

Print the result of every DEQUEUE and FRONT operation. Print `EMPTY` or `OVERFLOW` when applicable.

### Constraints

- 1 ≤ N ≤ 10^5
- 1 ≤ Q ≤ 10^5
- -10^9 ≤ X ≤ 10^9

### Sample Input

```text
3 8
ENQUEUE 10
ENQUEUE 20
ENQUEUE 30
DEQUEUE
ENQUEUE 40
FRONT
DEQUEUE
FRONT
```

### Sample Output

```text
10
20
20
30
```

### Explanation

Initially, the queue contains 10, 20, 30.

- DEQUEUE removes 10.
- ENQUEUE 40 reuses the freed position.
- FRONT displays 20.
- DEQUEUE removes 20.
- FRONT now displays 30.

### Hint

Use the modulo operator to move indices circularly:

`nextIndex = (currentIndex + 1) % N`

Maintain a count of elements to distinguish an empty queue from a full queue.

### Test Cases

| No. | Input                                                                                                   | Expected Output           |
| --- | ------------------------------------------------------------------------------------------------------- | ------------------------- |
| 1   | `2 3` followed by `ENQUEUE 1`, `ENQUEUE 2`, `FRONT`                                                     | `1`                       |
| 2   | `2 3` followed by `ENQUEUE 1`, `ENQUEUE 2`, `ENQUEUE 3`                                                 | `OVERFLOW`                |
| 3   | `2 3` followed by `DEQUEUE`, `FRONT`, `DEQUEUE`                                                         | `EMPTY`, `EMPTY`, `EMPTY` |
| 4   | `3 5` followed by `ENQUEUE 5`, `ENQUEUE 6`, `DEQUEUE`, `ENQUEUE 7`, `FRONT`                             | `5`, `6`                  |
| 5   | `3 7` followed by `ENQUEUE 1`, `ENQUEUE 2`, `ENQUEUE 3`, `DEQUEUE`, `DEQUEUE`, `ENQUEUE 4`, `ENQUEUE 5` | `1`, `2`                  |
| 6   | `1 4` followed by `ENQUEUE 9`, `DEQUEUE`, `ENQUEUE 8`, `FRONT`                                          | `9`, `8`                  |
| 7   | `2 5` followed by `ENQUEUE -1`, `ENQUEUE -2`, `DEQUEUE`, `ENQUEUE -3`, `FRONT`                          | `-1`, `-2`                |
| 8   | `3 6` followed by `ENQUEUE 10`, `DEQUEUE`, `ENQUEUE 20`, `ENQUEUE 30`, `FRONT`, `DEQUEUE`               | `10`, `20`, `20`          |
| 9   | `2 6` followed by `ENQUEUE 4`, `DEQUEUE`, `ENQUEUE 5`, `ENQUEUE 6`, `FRONT`, `DEQUEUE`                  | `4`, `5`, `5`             |
| 10  | `2 4` followed by `ENQUEUE 100`, `ENQUEUE 200`, `DEQUEUE`, `ENQUEUE 300`                                | `100`                     |

### Complexity Analysis

- **Time Complexity:** O(1) per operation.
- **Space Complexity:** O(N), for the circular array.

---

## Problem 2: Reverse First K Elements of a Queue

**Difficulty:** Medium

**Topic:** Queue

**Tags:** Queue, Stack, Reversal

### Problem Statement

You are given a queue containing N integers and an integer K.

Reverse the first K elements of the queue while keeping the remaining elements in their original order.

Print the resulting queue from front to rear.

If K is greater than N or less than 0, print `INVALID`.

### Input Format

- The first line contains two integers N and K.
- The second line contains N space-separated integers representing the queue from front to rear.

### Output Format

Print the resulting queue from front to rear. If K is invalid, print `INVALID`.

### Constraints

- 1 ≤ N ≤ 10^5
- 0 ≤ K ≤ N
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```text
5 3
1 2 3 4 5
```

### Sample Output

```text
3 2 1 4 5
```

### Explanation

The first three elements are 1, 2, 3.

After reversing them, the queue becomes 3, 2, 1, 4, 5.

### Hint

Remove the first K elements and push them onto a stack. Pop them back into the queue, then move the remaining N-K elements to the rear.

### Test Cases

| No. | Input                                 | Expected Output     |
| --- | ------------------------------------- | ------------------- |
| 1   | `5 3` followed by `1 2 3 4 5`         | `3 2 1 4 5`         |
| 2   | `4 1` followed by `10 20 30 40`       | `10 20 30 40`       |
| 3   | `4 4` followed by `1 2 3 4`           | `4 3 2 1`           |
| 4   | `3 2` followed by `5 6 7`             | `6 5 7`             |
| 5   | `5 0` followed by `1 2 3 4 5`         | `1 2 3 4 5`         |
| 6   | `6 3` followed by `10 20 30 40 50 60` | `30 20 10 40 50 60` |
| 7   | `4 2` followed by `-1 -2 -3 -4`       | `-2 -1 -3 -4`       |
| 8   | `3 3` followed by `7 7 7`             | `7 7 7`             |
| 9   | `3 4` followed by `1 2 3`             | `INVALID`           |
| 10  | `4 -1` followed by `1 2 3 4`          | `INVALID`           |

### Complexity Analysis

- **Time Complexity:** O(N), for reversing and rearranging the queue.
- **Space Complexity:** O(K), for the auxiliary stack.

---

## Problem 3: First Non-Repeating Character in a Stream

**Difficulty:** Medium

**Topic:** Queue

**Tags:** Queue, String, Frequency Counting

### Problem Statement

You are given a stream of N lowercase English letters, arriving one character at a time.

After receiving each character, find the first character that has appeared exactly once in the stream so far.

If no non-repeating character exists, print `#`.

Print the answer after processing every character.

### Input Format

- The first line contains an integer N.
- The second line contains a string S of length N.

### Output Format

Print a string of length N. The character at each position represents the first non-repeating character after processing that position of the stream, or `#` if no such character exists.

### Constraints

- 1 ≤ N ≤ 10^5
- S contains only lowercase English letters.

### Sample Input

```text
6
aabcbd
```

### Sample Output

```text
a#bbdd
```

### Explanation

- After `a`, the first non-repeating character is `a`.
- After `aa`, no non-repeating character exists.
- After `aab`, the answer is `b`.
- After `aabc`, the answer remains `b`.
- After `aabcb`, the answer remains `b`.
- After `aabcbd`, the first non-repeating character becomes `d`.

### Hint

Maintain a frequency array and a queue of characters. Remove characters from the front while their frequency is greater than one.

### Test Cases

| No. | Input                    | Expected Output |
| --- | ------------------------ | --------------- |
| 1   | `4` followed by `abcd`   | `aaaa`          |
| 2   | `4` followed by `aabb`   | `a#bb`          |
| 3   | `5` followed by `abcba`  | `aaaa#`         |
| 4   | `3` followed by `aaa`    | `a##`           |
| 5   | `5` followed by `aabcc`  | `a#bb#`         |
| 6   | `6` followed by `aabcbd` | `a#bbdd`        |
| 7   | `4` followed by `zzxy`   | `z#xx`          |
| 8   | `5` followed by `abcde`  | `aaaaa`         |
| 9   | `6` followed by `abacbd` | `aabbdd`        |
| 10  | `5` followed by `aabbc`  | `a#bbc`         |

### Complexity Analysis

- **Time Complexity:** O(N), because each character enters and leaves the queue at most once.
- **Space Complexity:** O(N), for the queue and frequency array.

---

## Problem 4: Interleave the First and Second Half of a Queue

**Difficulty:** Medium

**Topic:** Queue

**Tags:** Queue, Array, Rearrangement

### Problem Statement

You are given a queue containing an even number of N integers.

Divide the queue into two equal halves.

Interleave the two halves by taking one element from the first half followed by one element from the second half.

Print the resulting queue from front to rear.

### Input Format

- The first line contains an even integer N.
- The second line contains N space-separated integers representing the queue from front to rear.

### Output Format

Print the interleaved queue from front to rear.

### Constraints

- 2 ≤ N ≤ 10^5
- N is even.
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```text
6
1 2 3 4 5 6
```

### Sample Output

```text
1 4 2 5 3 6
```

### Explanation

The first half is 1, 2, 3.

The second half is 4, 5, 6.

Taking one element alternately from each half produces 1, 4, 2, 5, 3, 6.

### Hint

Store the first half in an auxiliary queue. Then alternately insert one element from the auxiliary queue and one from the remaining half.

### Test Cases

| No. | Input                                     | Expected Output           |
| --- | ----------------------------------------- | ------------------------- |
| 1   | `2` followed by `1 2`                     | `1 2`                     |
| 2   | `4` followed by `1 2 3 4`                 | `1 3 2 4`                 |
| 3   | `6` followed by `1 2 3 4 5 6`             | `1 4 2 5 3 6`             |
| 4   | `8` followed by `10 20 30 40 50 60 70 80` | `10 50 20 60 30 70 40 80` |
| 5   | `4` followed by `5 5 5 5`                 | `5 5 5 5`                 |
| 6   | `6` followed by `-1 -2 -3 -4 -5 -6`       | `-1 -4 -2 -5 -3 -6`       |
| 7   | `4` followed by `0 1 2 3`                 | `0 2 1 3`                 |
| 8   | `10` followed by `1 2 3 4 5 6 7 8 9 10`   | `1 6 2 7 3 8 4 9 5 10`    |
| 9   | `2` followed by `100 200`                 | `100 200`                 |
| 10  | `6` followed by `7 8 9 10 11 12`          | `7 10 8 11 9 12`          |

### Complexity Analysis

- **Time Complexity:** O(N), because every element is processed a constant number of times.
- **Space Complexity:** O(N), for the auxiliary queue.

---

## Problem 5: First Negative Integer in Every Window

**Difficulty:** Medium

**Topic:** Queue

**Tags:** Queue, Sliding Window, Array

### Problem Statement

You are given an array of N integers and an integer K.

Consider every contiguous subarray of size K.

For each window, find the first negative integer from left to right.

If a window does not contain any negative integer, print 0 for that window.

### Input Format

- The first line contains two integers N and K.
- The second line contains N space-separated integers.

### Output Format

Print N-K+1 space-separated integers representing the first negative integer in each window.

### Constraints

- 1 ≤ K ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```text
8 3
12 -1 -7 8 -15 30 16 28
```

### Sample Output

```text
-1 -1 -7 -15 -15 0
```

### Explanation

The windows and their first negative elements are:

- [12, -1, -7] → -1
- [-1, -7, 8] → -1
- [-7, 8, -15] → -7
- [8, -15, 30] → -15
- [-15, 30, 16] → -15
- [30, 16, 28] → 0

### Hint

Maintain a queue of indices of negative elements. Before answering each window, remove indices that are outside its boundaries.

### Test Cases

| No. | Input                                       | Expected Output      |
| --- | ------------------------------------------- | -------------------- |
| 1   | `3 1` followed by `-1 2 -3`                 | `-1 0 -3`            |
| 2   | `5 2` followed by `1 2 3 4 5`               | `0 0 0 0`            |
| 3   | `5 3` followed by `-1 -2 -3 -4 -5`          | `-1 -2 -3`           |
| 4   | `5 2` followed by `2 -1 3 -4 5`             | `-1 -1 -4 -4`        |
| 5   | `8 3` followed by `12 -1 -7 8 -15 30 16 28` | `-1 -1 -7 -15 -15 0` |
| 6   | `4 4` followed by `1 -2 3 4`                | `-2`                 |
| 7   | `6 3` followed by `0 0 -5 0 2 -1`           | `-5 -5 -5 -1`        |
| 8   | `5 1` followed by `-5 0 4 -2 3`             | `-5 0 0 -2 0`        |
| 9   | `6 4` followed by `5 6 7 -1 2 -3`           | `-1 -1 -1`           |
| 10  | `4 2` followed by `-10 5 -20 6`             | `-10 -20 -20`        |

### Complexity Analysis

- **Time Complexity:** O(N), because each index is inserted and removed from the queue at most once.
- **Space Complexity:** O(N), for the queue of negative element indices.

---

## Common Mistakes

- Confusing circular queue operations with normal queue operations.
- Forgetting to update the front index after DEQUEUE.
- Reversing the entire queue instead of only the first K elements.
- Not updating character frequencies in the stream problem.
- Incorrectly dividing the queue into two halves.
- Forgetting to remove expired indices in sliding window problems.
- Ignoring windows that do not contain negative elements.
