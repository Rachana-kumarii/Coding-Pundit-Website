# Queues – Hard

## Overview

Hard-level queue problems focus on advanced queue operations, efficient simulations, and monotonic deque techniques.

These problems require choosing the correct data structure, maintaining element order, and optimizing operations to achieve efficient time and space complexity.

## Prerequisites

- Completed Easy and Medium Queue problems
- Basic queue and deque operations
- Circular queue implementation
- Arrays and strings
- Sorting and simulation
- Prefix sums
- Monotonic deque
- Time and space complexity analysis

## Problem List

| No. | Problem Title                         | Tags                        | Time           | Space | Status  |
| --- | ------------------------------------- | --------------------------- | -------------- | ----- | ------- |
| 1   | Design a Hit Counter                  | Queue, Design, Data Stream  | O(1) Amortized | O(N)  | Pending |
| 2   | Design Front Middle Back Queue        | Queue, Deque, Design        | O(1)           | O(N)  | Pending |
| 3   | Reveal Cards in Increasing Order      | Queue, Sorting, Simulation  | O(N log N)     | O(N)  | Pending |
| 4   | Dota2 Senate                          | Queue, Simulation, Greedy   | O(N)           | O(N)  | Pending |
| 5   | Shortest Subarray with Sum at Least K | Monotonic Deque, Prefix Sum | O(N)           | O(N)  | Pending |

---

## Problem 1: Design a Hit Counter

**Difficulty:** Hard

**Topic:** Queue

**Tags:** Queue, Design, Data Stream

### Problem Statement

Design a hit counter that counts the number of requests received during the past 300 seconds.

Implement the following operations:

- `hit(timestamp)`: Record a hit at the given timestamp.
- `getHits(timestamp)`: Return the number of hits received during the interval `(timestamp - 300, timestamp]`.

A hit exactly 300 seconds old is not counted.

Multiple hits can occur at the same timestamp.

The timestamps of all operations are guaranteed to be non-decreasing.

### Input Format

- The first line contains an integer Q, representing the number of operations.
- The next Q lines contain an operation and its timestamp.

### Output Format

For every `getHits` operation, print the number of valid hits.

### Constraints

- 1 ≤ Q ≤ 10^5
- 1 ≤ timestamp ≤ 10^9
- Timestamps are given in non-decreasing order.

### Sample Input

```text
6
hit 1
hit 2
hit 3
getHits 4
hit 300
getHits 301
```

### Sample Output

```text
3
4
```

### Explanation

At timestamp 4, the hits at timestamps 1, 2, and 3 are valid.

At timestamp 301, the valid interval is `(1, 301]`. The hit at timestamp 1 is excluded, while the hits at 2, 3, and 300 are included.

Therefore, the answers are 3 and 3.

**Correction:** The second sample output must be `3`, not `4`.

### Hint

Use a queue to store hit timestamps.

Before answering a `getHits` operation, remove all timestamps that are less than or equal to `timestamp - 300`.

The remaining queue size represents the number of valid hits.

### Test Cases

| No. | Input                                                               | Expected Output |
| --- | ------------------------------------------------------------------- | --------------- |
| 1   | `2 / hit 10 / getHits 10`                                           | `1`             |
| 2   | `3 / hit 1 / hit 2 / getHits 3`                                     | `2`             |
| 3   | `4 / hit 10 / hit 20 / hit 30 / getHits 40`                         | `3`             |
| 4   | `4 / hit 1 / hit 2 / hit 3 / getHits 301`                           | `2`             |
| 5   | `5 / hit 1 / hit 100 / hit 200 / hit 300 / getHits 301`             | `3`             |
| 6   | `5 / hit 1 / hit 2 / hit 3 / hit 4 / getHits 304`                   | `3`             |
| 7   | `6 / hit 10 / hit 10 / hit 10 / getHits 10 / hit 11 / getHits 11`   | `3, 4`          |
| 8   | `5 / hit 50 / hit 150 / hit 250 / hit 350 / getHits 350`            | `3`             |
| 9   | `6 / hit 100 / hit 200 / hit 300 / hit 400 / hit 401 / getHits 401` | `4`             |
| 10  | `4 / hit 1000 / hit 1100 / hit 1200 / getHits 1301`                 | `2`             |

### Complexity Analysis

- **Time Complexity:** O(1) amortized per operation. Each timestamp is inserted and removed at most once.
- **Space Complexity:** O(N), where N is the maximum number of stored hits.

---

## Problem 2: Design Front Middle Back Queue

**Difficulty:** Hard

**Topic:** Queue

**Tags:** Queue, Deque, Design

### Problem Statement

Design a queue that supports insertion and deletion at the front, middle, and back.

Implement the following operations:

- `pushFront(val)`: Insert an element at the front.
- `pushMiddle(val)`: Insert an element at the middle.
- `pushBack(val)`: Insert an element at the back.
- `popFront()`: Remove and return the front element.
- `popMiddle()`: Remove and return the middle element.
- `popBack()`: Remove and return the last element.

For this problem, define the middle position as index `floor(N/2)` using zero-based indexing.

For an even-sized queue, this means the right-middle element.

If a pop operation is performed on an empty queue, return -1.

Every operation must run in O(1) time.

### Input Format

- The first line contains an integer Q, representing the number of operations.
- The next Q lines contain an operation and an optional integer value.

### Output Format

For every pop operation, print the removed element.

### Constraints

- 1 ≤ Q ≤ 10^5
- -10^9 ≤ val ≤ 10^9

### Sample Input

```text
8
pushFront 1
pushBack 2
pushMiddle 3
pushMiddle 4
popMiddle
popFront
popBack
popFront
```

### Sample Output

```text
3
1
2
4
```

### Explanation

The queue changes as follows:

- `pushFront(1)` → [1]
- `pushBack(2)` → [1, 2]
- `pushMiddle(3)` → [1, 3, 2]
- `pushMiddle(4)` → [1, 4, 3, 2]
- `popMiddle()` removes 3.
- `popFront()` removes 1.
- `popBack()` removes 2.
- `popFront()` removes 4.

### Hint

Use two deques to represent the left and right portions of the queue.

Maintain their sizes so that insertion and deletion at the middle can be performed in constant time.

### Test Cases

| No. | Input                                                                                | Expected Output |
| --- | ------------------------------------------------------------------------------------ | --------------- |
| 1   | `2 / popFront / popBack`                                                             | `-1, -1`        |
| 2   | `4 / pushFront 5 / popFront / popFront / popBack`                                    | `5, -1, -1`     |
| 3   | `4 / pushBack 10 / pushBack 20 / popMiddle / popBack`                                | `20, 10`        |
| 4   | `5 / pushFront 1 / pushMiddle 2 / pushBack 3 / popMiddle / popFront`                 | `2, 1`          |
| 5   | `6 / pushBack 1 / pushBack 2 / pushBack 3 / pushBack 4 / popMiddle / popMiddle`      | `3, 2`          |
| 6   | `6 / pushMiddle 10 / pushMiddle 20 / pushMiddle 30 / popFront / popBack / popMiddle` | `20, 10, 30`    |
| 7   | `5 / pushFront 7 / pushBack 8 / pushMiddle 9 / popFront / popMiddle`                 | `7, 8`          |
| 8   | `4 / pushBack -5 / pushFront -10 / popBack / popFront`                               | `-5, -10`       |
| 9   | `5 / pushMiddle 100 / pushMiddle 200 / pushMiddle 300 / popMiddle / popMiddle`       | `300, 100`      |
| 10  | `6 / pushFront 1 / pushBack 2 / pushMiddle 3 / pushMiddle 4 / popFront / popBack`    | `1, 2`          |

### Complexity Analysis

- **Time Complexity:** O(1) per operation.
- **Space Complexity:** O(N), where N is the number of elements stored.

---

## Problem 3: Reveal Cards in Increasing Order

**Difficulty:** Hard

**Topic:** Queue

**Tags:** Queue, Sorting, Simulation

### Problem Statement

You are given an array of N distinct integers representing cards.

Arrange the cards so that when the following process is repeated, the revealed cards appear in increasing order:

1. Reveal the top card.
2. Move the next top card to the bottom of the deck.
3. Repeat these steps until all cards are revealed.

Find the initial arrangement of cards that produces the increasing reveal order.

### Input Format

- The first line contains an integer N.
- The second line contains N distinct integers representing the cards.

### Output Format

Print the required initial arrangement of cards from top to bottom.

### Constraints

- 1 ≤ N ≤ 10^5
- 1 ≤ cards[i] ≤ 10^9
- All card values are distinct.

### Sample Input

```text
7
17 13 11 2 3 5 7
```

### Sample Output

```text
2 13 3 11 5 17 7
```

### Explanation

Starting with the arrangement:

`2 13 3 11 5 17 7`

The reveal process works as follows:

- Reveal 2.
- Move 13 to the bottom.
- Reveal 3.
- Move 11 to the bottom.
- Reveal 5.
- Move 17 to the bottom.
- Reveal 7.
- Reveal 11.
- Reveal 13.
- Reveal 17.

The reveal order is:

`2 3 5 7 11 13 17`

Therefore, the arrangement is correct.

### Hint

Sort the card values in increasing order.

Create a queue containing the indices of the result array. For every sorted card, place it at the front index of the queue, remove that index, and move the next index to the back.

### Test Cases

| No. | Input                  | Expected Output    |
| --- | ---------------------- | ------------------ |
| 1   | `1 / 10`               | `10`               |
| 2   | `2 / 2 1`              | `1 2`              |
| 3   | `3 / 3 1 2`            | `1 3 2`            |
| 4   | `4 / 4 1 3 2`          | `1 3 2 4`          |
| 5   | `5 / 5 1 4 2 3`        | `1 5 2 4 3`        |
| 6   | `6 / 6 1 5 2 4 3`      | `1 4 2 6 3 5`      |
| 7   | `3 / 100 10 50`        | `10 100 50`        |
| 8   | `4 / 40 10 30 20`      | `10 30 20 40`      |
| 9   | `5 / 50 10 40 20 30`   | `10 50 20 40 30`   |
| 10  | `7 / 17 13 11 2 3 5 7` | `2 13 3 11 5 17 7` |

### Complexity Analysis

- **Time Complexity:** O(N log N), because sorting takes O(N log N) time and queue operations take O(N).
- **Space Complexity:** O(N), for the result array and queue.

---

## Problem 4: Dota2 Senate

**Difficulty:** Hard

**Topic:** Queue

**Tags:** Queue, Simulation, Greedy

### Problem Statement

In a voting system, there are two parties: Radiant and Dire.

The senate is represented by a string containing:

- `R` for a Radiant senator.
- `D` for a Dire senator.

Each senator gets one turn in the given order. During their turn, an active senator can:

1. Ban one active senator from the opposing party.
2. Remain active and take another turn in the next round.

A banned senator cannot take any further turns.

The process continues until all active senators belong to the same party.

Determine which party will win.

### Input Format

A single string S representing the senate order.

### Output Format

Print `Radiant` if the Radiant party wins, otherwise print `Dire`.

### Constraints

- 1 ≤ S.length ≤ 10^4
- S contains only `R` and `D`.
- Both parties may or may not be present.

### Sample Input

```text
RDD
```

### Sample Output

```text
Dire
```

### Explanation

The first Radiant senator bans one Dire senator.

The remaining active senators continue taking turns in their original cyclic order.

The Dire party eventually bans all Radiant senators.

Therefore, the Dire party wins.

### Hint

Use two queues to store the original indices of Radiant and Dire senators.

Compare the front indices of both queues. The senator with the smaller index acts first and bans the opposing senator.

The winning senator receives a new index representing their next turn.

### Test Cases

| No. | Input    | Expected Output |
| --- | -------- | --------------- |
| 1   | `R`      | `Radiant`       |
| 2   | `D`      | `Dire`          |
| 3   | `RD`     | `Radiant`       |
| 4   | `DR`     | `Dire`          |
| 5   | `RRD`    | `Radiant`       |
| 6   | `DDR`    | `Dire`          |
| 7   | `RDD`    | `Dire`          |
| 8   | `RRDD`   | `Radiant`       |
| 9   | `DDRR`   | `Dire`          |
| 10  | `RDRDRD` | `Radiant`       |

### Complexity Analysis

- **Time Complexity:** O(N), where N is the length of the senate string.
- **Space Complexity:** O(N), for the two queues.

---

## Problem 5: Shortest Subarray with Sum at Least K

**Difficulty:** Hard

**Topic:** Queues

**Tags:** Monotonic Deque, Prefix Sum, Array

### Problem Statement

You are given an integer array `nums` and an integer K.

Find the length of the shortest non-empty contiguous subarray whose sum is greater than or equal to K.

The array may contain positive, negative, and zero values.

If no such subarray exists, return -1.

### Input Format

- The first line contains two integers N and K.
- The second line contains N space-separated integers representing the array.

### Output Format

Print the length of the shortest valid subarray.

If no valid subarray exists, print -1.

### Constraints

- 1 ≤ N ≤ 10^5
- -10^5 ≤ nums[i] ≤ 10^5
- 1 ≤ K ≤ 10^9

### Sample Input

```text
3 3
2 -1 2
```

### Sample Output

```text
3
```

### Explanation

The possible non-empty subarrays include:

- [2] → Sum = 2
- [-1] → Sum = -1
- [2] → Sum = 2
- [2, -1] → Sum = 1
- [-1, 2] → Sum = 1
- [2, -1, 2] → Sum = 3

Only the entire array has a sum greater than or equal to 3.

Therefore, the shortest valid subarray has length 3.

### Hint

Calculate prefix sums and use a monotonic increasing deque to maintain useful prefix sum indices.

- Remove indices from the front when a valid subarray is found.
- Remove indices from the back when the current prefix sum is less than or equal to the prefix sum at the back.
- Keep track of the minimum valid length.

### Test Cases

| No. | Input                 | Expected Output |
| --- | --------------------- | --------------- |
| 1   | `3 3 / 2 -1 2`        | `3`             |
| 2   | `3 4 / 1 1 1`         | `-1`            |
| 3   | `3 3 / 3 -2 5`        | `1`             |
| 4   | `4 5 / 2 2 2 2`       | `3`             |
| 5   | `5 3 / -1 -2 4 1 2`   | `1`             |
| 6   | `4 6 / 1 2 3 4`       | `2`             |
| 7   | `5 7 / 2 -1 2 3 4`    | `2`             |
| 8   | `4 10 / -5 -2 -3 -1`  | `-1`            |
| 9   | `6 8 / 1 2 -1 3 4 -2` | `4`             |
| 10  | `5 5 / 5 -10 6 -1 2`  | `1`             |

### Complexity Analysis

- **Time Complexity:** O(N), because every prefix sum index enters and leaves the deque at most once.
- **Space Complexity:** O(N), for the prefix sum array and deque.

---

## Common Mistakes

- Using a normal queue when a deque is required.
- Incorrectly maintaining the front and rear positions.
- Forgetting to handle empty queues during deletion.
- Not maintaining the correct middle position in a Front Middle Back Queue.
- Forgetting to sort card values before simulating the reveal process.
- Allowing a banned senator to take another turn.
- Removing the wrong prefix sum index from a monotonic deque.
- Ignoring negative numbers while solving subarray sum problems.
- Confusing the shortest valid subarray with the longest valid subarray.
