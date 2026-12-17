# Recursion – Hard

## Overview

Hard recursion problems introduce complex recursive structures, repeated branching, and mathematical problem-solving. You will practice Tower of Hanoi, Josephus problem, recursive matrix traversal, and recursive generation of balanced parentheses.

## Prerequisites

- Completed Easy and Medium [Recursion](./easy.md) and [Recursion Medium](./medium.md) problems
- Understanding of recursion trees
- Base cases and multiple recursive calls
- Arrays, strings and basic mathematical concepts
- Basic understanding of backtracking

## Problem List

| No. | Problem Title                 | Tags                                   | Time       | Space  | Status |
| --- | ----------------------------- | -------------------------------------- | ---------- | ------ | ------ |
| 001 | Tower of Hanoi                | recursion, divide-and-conquer          | O(2^N)     | O(N)   | Draft  |
| 002 | Josephus Problem              | recursion, mathematics                 | O(N)       | O(N)   | Draft  |
| 003 | Generate Balanced Parentheses | recursion, backtracking, strings       | O(C(N))    | O(N)   | Draft  |
| 004 | Recursive Matrix Path Count   | recursion, matrix, dynamic-programming | O(2^(M+N)) | O(M+N) | Draft  |

---

## Problem 1: Tower of Hanoi

**Difficulty:** Hard  
**Topic:** Recursion  
**Tags:** recursion, divide-and-conquer, classic-problem

### Problem Statement

You are given N disks placed on a source rod. There are three rods:

- Source
- Auxiliary
- Destination

The disks are arranged from largest at the bottom to smallest at the top.

Move all disks from the source rod to the destination rod using the auxiliary rod.

Follow these rules:

- Only one disk can be moved at a time.
- Only the top disk of a rod can be moved.
- A larger disk cannot be placed on a smaller disk.

Print the sequence of moves required.

### Input Format

- The first line contains an integer N.

### Output Format

- Print each move on a separate line.
- Each line should contain the disk number, source rod and destination rod.

### Constraints

- 1 ≤ N ≤ 15
- Disk numbers are from 1 to N, where 1 is the smallest.

### Sample Input

```text
2
```

### Sample Output

```text
Move disk 1 from A to B
Move disk 2 from A to C
Move disk 1 from B to C
```

### Explanation

For two disks:

1. Move the smallest disk from A to B.
2. Move the largest disk from A to C.
3. Move the smallest disk from B to C.

All disks are successfully moved to the destination rod using 3 moves.

The minimum number of moves required is 2^N - 1.

### Hint

To move N disks from the source rod to the destination rod:

1. Move N - 1 disks from the source to the auxiliary rod.
2. Move the largest disk to the destination rod.
3. Move N - 1 disks from the auxiliary rod to the destination rod.

The base case is N = 1.

### Test Cases

| #   | Type               | Input | Expected Output        |
| --- | ------------------ | ----- | ---------------------- |
| 1   | Sample             | `2`   | 3 moves: A→B, A→C, B→C |
| 2   | Single disk        | `1`   | 1 move: A→C            |
| 3   | Three disks        | `3`   | 7 moves                |
| 4   | Four disks         | `4`   | 15 moves               |
| 5   | Five disks         | `5`   | 31 moves               |
| 6   | Six disks          | `6`   | 63 moves               |
| 7   | Seven disks        | `7`   | 127 moves              |
| 8   | Eight disks        | `8`   | 255 moves              |
| 9   | Ten disks          | `10`  | 1023 moves             |
| 10  | Maximum constraint | `15`  | 32767 moves            |

**Time Complexity:** O(2^N) – The number of moves is 2^N - 1.  
**Space Complexity:** O(N) – Recursive calls use stack space.

---

## Problem 2: Josephus Problem

**Difficulty:** Hard  
**Topic:** Recursion  
**Tags:** recursion, mathematics, circular-array

### Problem Statement

There are N people standing in a circle, numbered from 1 to N.

Starting from person 1, every Kth person is eliminated from the circle.

After a person is eliminated, counting continues from the next person.

The process continues until only one person remains.

Find the position of the last remaining person.

Use 1-based indexing for the final answer.

### Input Format

- The first line contains two integers N and K.

### Output Format

Print the position of the last remaining person.

### Constraints

- 1 ≤ N ≤ 100000
- 1 ≤ K ≤ 100000

### Sample Input

```text
5 2
```

### Sample Output

```text
3
```

### Explanation

There are five people:

1, 2, 3, 4, 5.

Every second person is eliminated:

- Person 2 is eliminated.
- Person 4 is eliminated.
- Person 1 is eliminated.
- Person 5 is eliminated.

Person 3 remains.

Therefore, the answer is 3.

### Hint

Use the recursive Josephus relation with 0-based indexing:

J(1, K) = 0

J(N, K) = (J(N - 1, K) + K) % N

Convert the final answer to 1-based indexing by adding 1.

### Test Cases

| #   | Type                    | Input   | Expected Output |
| --- | ----------------------- | ------- | --------------- |
| 1   | Sample                  | `5 2`   | `3`             |
| 2   | Single person           | `1 1`   | `1`             |
| 3   | Two people              | `2 1`   | `2`             |
| 4   | Two people, step two    | `2 2`   | `1`             |
| 5   | Three people            | `3 2`   | `3`             |
| 6   | Four people             | `4 2`   | `1`             |
| 7   | Five people, step three | `5 3`   | `4`             |
| 8   | Six people              | `6 2`   | `5`             |
| 9   | Ten people              | `10 3`  | `4`             |
| 10  | Larger group            | `100 2` | `73`            |

**Time Complexity:** O(N) – One recursive calculation is performed for each group size.  
**Space Complexity:** O(N) – Recursive calls require stack space.

---

## Problem 3: Generate Balanced Parentheses

**Difficulty:** Hard  
**Topic:** Recursion  
**Tags:** recursion, backtracking, strings

### Problem Statement

Given an integer N, generate all combinations of N pairs of balanced parentheses.

A parentheses combination is balanced if:

- Every opening parenthesis has a matching closing parenthesis.
- A closing parenthesis must never appear before its matching opening parenthesis.

Print all valid combinations in lexicographical order.

### Input Format

- The first line contains an integer N.

### Output Format

- Print every valid combination on a separate line.
- Print the total number of combinations as the last line in the format `Count: X`.

### Constraints

- 1 ≤ N ≤ 8

### Sample Input

```text
3
```

### Sample Output

```text
((()))
(()())
(())()
()(())
()()()
Count: 5
```

### Explanation

For N = 3, five valid combinations can be generated:

- `((()))`
- `(()())`
- `(())()`
- `()(())`
- `()()()`

Every combination contains three opening and three closing parentheses, and every prefix has at least as many opening parentheses as closing parentheses.

### Hint

Use two counters:

- `open` represents the number of opening parentheses used.
- `close` represents the number of closing parentheses used.

You can add an opening parenthesis if `open < N`.

You can add a closing parenthesis if `close < open`.

When the string length becomes 2 × N, print the combination.

To obtain lexicographical order, try the opening parenthesis before the closing parenthesis.

### Test Cases

| #   | Type               | Input | Expected Output                |
| --- | ------------------ | ----- | ------------------------------ |
| 1   | Sample             | `3`   | 5 combinations; Count: 5       |
| 2   | Single pair        | `1`   | `()`; Count: 1                 |
| 3   | Two pairs          | `2`   | `(())`, `()()`; Count: 2       |
| 4   | Four pairs         | `4`   | 14 combinations; Count: 14     |
| 5   | Five pairs         | `5`   | 42 combinations; Count: 42     |
| 6   | Six pairs          | `6`   | 132 combinations; Count: 132   |
| 7   | Seven pairs        | `7`   | 429 combinations; Count: 429   |
| 8   | Eight pairs        | `8`   | 1430 combinations; Count: 1430 |
| 9   | Count validation   | `3`   | Count: 5                       |
| 10  | Maximum constraint | `8`   | Count: 1430                    |

**Time Complexity:** O(C(N) × N), where C(N) is the Nth Catalan number, because each valid combination has length 2N.  
**Space Complexity:** O(N) auxiliary recursion space, excluding stored or printed output.

---

## Problem 4: Recursive Matrix Path Count

**Difficulty:** Hard  
**Topic:** Recursion  
**Tags:** recursion, matrix, dynamic-programming

### Problem Statement

You are given a matrix with M rows and N columns.

Starting from the top-left cell `(0,0)`, find the total number of possible paths to reach the bottom-right cell `(M-1,N-1)`.

You can move only:

- One cell to the right.
- One cell downward.

You must use recursion to calculate the number of paths.

### Input Format

- The first line contains two integers M and N.

### Output Format

Print the total number of possible paths.

### Constraints

- 1 ≤ M ≤ 12
- 1 ≤ N ≤ 12

### Sample Input

```text
3 3
```

### Sample Output

```text
6
```

### Explanation

For a 3 × 3 matrix, six different paths are possible from the top-left cell to the bottom-right cell.

Each path contains exactly two downward moves and two rightward moves.

### Hint

Create a recursive function using the current row and column.

Use these conditions:

- If the current cell is outside the matrix, return 0.
- If the destination cell is reached, return 1.
- Otherwise, calculate the sum of the paths obtained by moving right and moving down.

For larger inputs, memoization can be used to avoid repeating calculations.

### Test Cases

| #   | Type               | Input   | Expected Output |
| --- | ------------------ | ------- | --------------- |
| 1   | Sample             | `3 3`   | `6`             |
| 2   | Single cell        | `1 1`   | `1`             |
| 3   | One row            | `1 5`   | `1`             |
| 4   | One column         | `5 1`   | `1`             |
| 5   | Two by two         | `2 2`   | `2`             |
| 6   | Two by three       | `2 3`   | `3`             |
| 7   | Three by four      | `3 4`   | `10`            |
| 8   | Four by four       | `4 4`   | `20`            |
| 9   | Five by five       | `5 5`   | `70`            |
| 10  | Maximum constraint | `12 12` | `705432`        |

**Time Complexity:** O(2^(M+N)) without memoization because the recursive function explores multiple paths. With memoization, it becomes O(M × N).  
**Space Complexity:** O(M+N) for the recursion stack, excluding memoization storage.

---

## Common Mistakes

- Tower of Hanoi: moving a larger disk onto a smaller disk.
- Tower of Hanoi: forgetting to move the smaller disks to the auxiliary rod first.
- Josephus Problem: confusing 0-based and 1-based indexing.
- Josephus Problem: using the wrong recursive formula.
- Balanced Parentheses: allowing more closing parentheses than opening parentheses.
- Balanced Parentheses: forgetting to stop when the string reaches length 2N.
- Matrix Path Count: allowing movement outside the matrix.
- Matrix Path Count: forgetting that reaching the destination contributes exactly one path.
- Not considering repeated recursive calls and their time complexity.
- Ignoring stack space and possible stack overflow.

## Learning Outcomes

After completing these problems, learners should understand:

- Divide-and-conquer recursion.
- Recursive mathematical relations.
- Generating valid combinations using recursive choices.
- Recursion trees and branching.
- Recursive path exploration.
- How memoization improves repeated recursive calculations.

## Next Level

Continue to advanced problems involving Backtracking and Dynamic Programming.
