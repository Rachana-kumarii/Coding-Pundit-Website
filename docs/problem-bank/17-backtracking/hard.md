# Backtracking – Hard

## Overview

Hard-level Backtracking problems involve exploring large search spaces while satisfying multiple constraints.

At this level, you will practice:

- Constraint satisfaction problems
- N-Queens and chessboard problems
- Graph coloring
- Hamiltonian cycles
- Maze exploration with visited-state tracking
- Knight's Tour
- Pruning invalid search paths

These problems help develop strong recursive thinking and the ability to reduce unnecessary exploration using pruning.

## Prerequisites

- Completed Backtracking – Easy and Medium
- Recursion and backtracking
- Arrays and two-dimensional matrices
- Graph representation and DFS
- Sets and boolean visited arrays
- Bit manipulation
- Time and space complexity analysis

## Common Convention

- Array and matrix indices start from 0.
- Graph vertices are numbered from 0 to V-1.
- Graphs are undirected unless stated otherwise.
- In test case notation, `/` separates consecutive input lines.
- All generated solutions must satisfy every condition in the problem.
- A cell or vertex cannot be revisited when the problem requires a simple path.
- `YES` and `NO` are printed in uppercase.

## Problem List

| No. | Problem Title                   | Tags                                          | Time                       | Space  | Status  |
| --- | ------------------------------- | --------------------------------------------- | -------------------------- | ------ | ------- |
| 1   | N-Queens – Count All Solutions  | Backtracking, Chessboard, Pruning             | O(N!) upper bound          | O(N)   | Pending |
| 2   | Sudoku Solver                   | Backtracking, Matrix, Constraint Satisfaction | O(9^(N²)) upper bound      | O(N²)  | Pending |
| 3   | M-Coloring Problem              | Backtracking, Graphs, DFS                     | O(M^V × (V+E)) upper bound | O(V+E) | Pending |
| 4   | Hamiltonian Cycle               | Backtracking, Graphs, DFS                     | O(V!)                      | O(V+E) | Pending |
| 5   | Knight's Tour – Check Existence | Backtracking, Chessboard, DFS, Pruning        | O(8^(N²)) upper bound      | O(N²)  | Pending |

---

## Problem 1: N-Queens – Count All Solutions

**Difficulty:** Hard

**Topic:** Backtracking

**Tags:** Backtracking, Chessboard, Recursion, Pruning

### Problem Statement

You are given an integer N representing the size of an N × N chessboard.

Your task is to place N queens on the board so that no two queens attack each other.

A queen can attack another queen if they are in the same:

- Row
- Column
- Main diagonal
- Anti-diagonal

You must count the total number of distinct valid arrangements.

Two arrangements are considered different if at least one queen is placed in a different column.

### Input Format

A single integer N representing the size of the chessboard.

### Output Format

Print one integer representing the total number of valid arrangements.

### Constraints

- 1 ≤ N ≤ 14

### Sample Input

```text
4
```

### Sample Output

```text
2
```

### Explanation

For a 4 × 4 chessboard, there are exactly two valid arrangements.

The queen positions for these arrangements are:

- Arrangement 1: columns `[1, 3, 0, 2]`
- Arrangement 2: columns `[2, 0, 3, 1]`

Each arrangement places one queen in every row and column, and no two queens share a diagonal.

Therefore, the total number of valid arrangements is 2.

### Hint

Place one queen in each row.

For every row:

1. Try placing the queen in each column.
2. Check whether the column and both diagonals are safe.
3. Place the queen only if the position is valid.
4. Recursively process the next row.
5. Remove the queen when backtracking.

When all N rows have been filled, increase the solution count.

### Test Cases

| No. | Input | Expected Output |
| --- | ----- | --------------- |
| 1   | `1`   | `1`             |
| 2   | `2`   | `0`             |
| 3   | `3`   | `0`             |
| 4   | `4`   | `2`             |
| 5   | `5`   | `10`            |
| 6   | `6`   | `4`             |
| 7   | `7`   | `40`            |
| 8   | `8`   | `92`            |
| 9   | `9`   | `352`           |
| 10  | `10`  | `724`           |

### Complexity Analysis

- **Time Complexity:** O(N!) as an upper bound for the search when placing one queen per row, with additional checks for valid positions.
- **Space Complexity:** O(N) for the recursion stack and the arrays used to track occupied columns and diagonals.

---

## Problem 2: Sudoku Solver

**Difficulty:** Hard

**Topic:** Backtracking

**Tags:** Backtracking, Matrix, DFS, Constraint Satisfaction

### Problem Statement

You are given a partially completed 9 × 9 Sudoku board.

Some cells contain digits from 1 to 9, while empty cells contain 0.

Your task is to fill all empty cells so that the completed board satisfies the following rules:

1. Every row must contain digits 1 to 9 exactly once.
2. Every column must contain digits 1 to 9 exactly once.
3. Every 3 × 3 subgrid must contain digits 1 to 9 exactly once.
4. Existing non-zero values cannot be changed.

The given Sudoku puzzle is guaranteed to have exactly one valid solution.

### Input Format

- The input contains 9 lines.
- Each line contains 9 integers separated by spaces.
- A value of 0 represents an empty cell.

### Output Format

Print the completed 9 × 9 Sudoku board.

Print 9 lines, each containing 9 space-separated integers.

### Constraints

- The board size is exactly 9 × 9.
- 0 ≤ board[i][j] ≤ 9.
- Every given puzzle has exactly one valid solution.

### Sample Input

```text
5 3 0 0 7 0 0 0 0
6 0 0 1 9 5 0 0 0
0 9 8 0 0 0 0 6 0
8 0 0 0 6 0 0 0 3
4 0 0 8 0 3 0 0 1
7 0 0 0 2 0 0 0 6
0 6 0 0 0 0 2 8 0
0 0 0 4 1 9 0 0 5
0 0 0 0 8 0 0 7 9
```

### Sample Output

```text
5 3 4 6 7 8 9 1 2
6 7 2 1 9 5 3 4 8
1 9 8 3 4 2 5 6 7
8 5 9 7 6 1 4 2 3
4 2 6 8 5 3 7 9 1
7 1 3 9 2 4 8 5 6
9 6 1 5 3 7 2 8 4
2 8 7 4 1 9 6 3 5
3 4 5 2 8 6 1 7 9
```

### Explanation

The board contains empty cells represented by 0.

The solver fills these cells while checking the row, column, and corresponding 3 × 3 subgrid constraints.

For example, the first empty cell at position (0, 2) is filled with 4 because 4 is not already present in its row, column, or 3 × 3 subgrid.

The same process is repeated until every empty cell is filled.

The resulting board satisfies all Sudoku rules.

### Hint

Find an empty cell.

For that cell:

1. Try digits from 1 to 9.
2. Check whether the digit is valid in its row.
3. Check whether it is valid in its column.
4. Check whether it is valid in its 3 × 3 subgrid.
5. Place the digit if all checks pass.
6. Recursively solve the remaining board.
7. Reset the cell to 0 if the choice leads to an invalid solution.

When no empty cells remain, the Sudoku is solved.

### Test Cases

| No. | Input                                                                  | Expected Output                             |
| --- | ---------------------------------------------------------------------- | ------------------------------------------- |
| 1   | A valid completed Sudoku board                                         | The same completed board                    |
| 2   | The sample Sudoku board                                                | The sample output board                     |
| 3   | A valid Sudoku board with one empty cell                               | The completed board with that cell filled   |
| 4   | A valid Sudoku board with two empty cells in the same row              | The completed board with both cells filled  |
| 5   | A valid Sudoku board with three empty cells in one 3 × 3 subgrid       | The completed board with those cells filled |
| 6   | A valid Sudoku board with empty cells in different rows and columns    | The unique completed board                  |
| 7   | A valid Sudoku board with four empty cells                             | The unique completed board                  |
| 8   | A valid Sudoku board with five empty cells                             | The unique completed board                  |
| 9   | A valid Sudoku board with six empty cells                              | The unique completed board                  |
| 10  | A valid Sudoku board with several empty cells and exactly one solution | The unique completed board                  |

**Test case specification:** For cases 1 and 3–10, use a completed valid Sudoku solution as the starting board, then replace the stated number of cells with 0. The expected output is the original completed board. Case 2 uses the fully specified sample above.

### Complexity Analysis

Let N be the number of cells in the Sudoku board.

- **Time Complexity:** O(9^N) as a loose upper bound, because each empty cell can try up to nine digits.
- **Space Complexity:** O(N) for the recursion stack and board storage, with the board itself occupying O(81) space.

---

## Problem 3: M-Coloring Problem

**Difficulty:** Hard

**Topic:** Backtracking

**Tags:** Backtracking, Graphs, DFS, Constraint Satisfaction

### Problem Statement

You are given an undirected graph with V vertices and E edges.

You are also given an integer M representing the number of available colors.

Your task is to determine whether the graph can be colored using at most M colors such that no two adjacent vertices have the same color.

Every vertex must receive exactly one color.

You can use any of the colors numbered from 1 to M.

### Input Format

- The first line contains three integers V, E, and M.
- The next E lines contain two integers u and v representing an undirected edge between vertices u and v.

### Output Format

Print `YES` if the graph can be colored using at most M colors.

Otherwise, print `NO`.

### Constraints

- 1 ≤ V ≤ 15
- 0 ≤ E ≤ V × (V - 1) / 2
- 1 ≤ M ≤ V
- 0 ≤ u, v < V
- No self-loops or duplicate edges are present.

### Sample Input

```text
4 5 3
0 1
0 2
0 3
1 2
2 3
```

### Sample Output

```text
YES
```

### Explanation

The graph can be colored using three colors.

One valid assignment is:

- Vertex 0: Color 1
- Vertex 1: Color 2
- Vertex 2: Color 3
- Vertex 3: Color 2

No two adjacent vertices have the same color.

Therefore, the graph can be colored using at most three colors.

### Hint

Use a recursive function to color one vertex at a time.

For each vertex:

1. Try every available color.
2. Check whether any adjacent vertex already has that color.
3. Assign the color if it is safe.
4. Recursively color the next vertex.
5. Remove the color when backtracking.

If all vertices receive valid colors, return `YES`.

### Test Cases

| No. | Input                                                                | Expected Output |
| --- | -------------------------------------------------------------------- | --------------- |
| 1   | `1 0 1`                                                              | `YES`           |
| 2   | `2 1 1 / 0 1`                                                        | `NO`            |
| 3   | `2 1 2 / 0 1`                                                        | `YES`           |
| 4   | `3 3 2 / 0 1 / 1 2 / 2 0`                                            | `NO`            |
| 5   | `3 3 3 / 0 1 / 1 2 / 2 0`                                            | `YES`           |
| 6   | `4 6 3 / 0 1 / 0 2 / 0 3 / 1 2 / 1 3 / 2 3`                          | `NO`            |
| 7   | `4 4 2 / 0 1 / 1 2 / 2 3 / 3 0`                                      | `YES`           |
| 8   | `4 3 2 / 0 1 / 1 2 / 2 3`                                            | `YES`           |
| 9   | `5 5 2 / 0 1 / 1 2 / 2 3 / 3 4 / 4 0`                                | `NO`            |
| 10  | `5 10 5 / 0 1 / 0 2 / 0 3 / 0 4 / 1 2 / 1 3 / 1 4 / 2 3 / 2 4 / 3 4` | `YES`           |

### Complexity Analysis

- **Time Complexity:** O(M^V × (V + E)) as an upper bound, because each vertex can be assigned one of M colors and adjacency constraints must be checked.
- **Space Complexity:** O(V + E) for the graph representation, color assignments, and recursion stack.

---

## Problem 4: Hamiltonian Cycle

**Difficulty:** Hard

**Topic:** Backtracking

**Tags:** Backtracking, Graphs, DFS, Hamiltonian Cycle

### Problem Statement

You are given an undirected graph containing V vertices and E edges.

Your task is to determine whether the graph contains a Hamiltonian cycle.

A Hamiltonian cycle is a cycle that:

1. Starts at a vertex.
2. Visits every vertex exactly once.
3. Returns to the starting vertex.

The cycle must contain every vertex of the graph.

For this problem, always begin the search from vertex 0.

### Input Format

- The first line contains two integers V and E.
- The next E lines contain two integers u and v representing an undirected edge between vertices u and v.

### Output Format

Print `YES` if a Hamiltonian cycle exists.

Otherwise, print `NO`.

### Constraints

- 1 ≤ V ≤ 15
- 0 ≤ E ≤ V × (V - 1) / 2
- 0 ≤ u, v < V
- No self-loops or duplicate edges are present.
- A graph containing one vertex has a Hamiltonian cycle only if it has a self-loop. Since self-loops are not allowed, the answer for V = 1 is `NO`.

### Sample Input

```text
5 5
0 1
1 2
2 3
3 4
4 0
```

### Sample Output

```text
YES
```

### Explanation

The graph contains the cycle:

`0 → 1 → 2 → 3 → 4 → 0`

Every vertex is visited exactly once before returning to vertex 0.

Therefore, the graph contains a Hamiltonian cycle.

### Hint

Fix vertex 0 as the starting vertex.

Then:

1. Add an adjacent unvisited vertex to the current path.
2. Continue until all vertices have been visited.
3. Check whether the final vertex is connected to vertex 0.
4. If it is connected, a Hamiltonian cycle exists.
5. Otherwise, backtrack and try another path.

### Test Cases

| No. | Input                                           | Expected Output |
| --- | ----------------------------------------------- | --------------- |
| 1   | `1 0`                                           | `NO`            |
| 2   | `2 1 / 0 1`                                     | `NO`            |
| 3   | `3 3 / 0 1 / 1 2 / 2 0`                         | `YES`           |
| 4   | `4 4 / 0 1 / 1 2 / 2 3 / 3 0`                   | `YES`           |
| 5   | `4 3 / 0 1 / 1 2 / 2 3`                         | `NO`            |
| 6   | `5 5 / 0 1 / 1 2 / 2 3 / 3 4 / 4 0`             | `YES`           |
| 7   | `5 6 / 0 1 / 1 2 / 2 3 / 3 0 / 0 4 / 4 1`       | `YES`           |
| 8   | `5 4 / 0 1 / 1 2 / 2 3 / 3 4`                   | `NO`            |
| 9   | `6 6 / 0 1 / 1 2 / 2 3 / 3 4 / 4 5 / 5 0`       | `YES`           |
| 10  | `5 7 / 0 1 / 1 2 / 2 3 / 3 4 / 4 0 / 0 2 / 1 3` | `YES`           |

### Complexity Analysis

- **Time Complexity:** O(V!), because the algorithm may explore different permutations of vertices.
- **Space Complexity:** O(V + E) for the graph representation, visited array, current path, and recursion stack.

---

## Problem 5: Knight's Tour – Check Existence

**Difficulty:** Hard

**Topic:** Backtracking

**Tags:** Backtracking, Chessboard, DFS, Pruning

### Problem Statement

You are given an N × N chessboard.

A knight starts at the top-left cell (0, 0).

A knight can move in eight possible directions:

- Two cells horizontally and one vertically.
- Two cells vertically and one horizontally.

Your task is to determine whether the knight can visit every cell of the board exactly once.

The following rules apply:

1. The knight must start at (0, 0).
2. Every cell must be visited exactly once.
3. The knight must move according to its legal chess moves.
4. The knight does not need to return to the starting cell.

This is an open Knight's Tour.

### Input Format

A single integer N representing the size of the chessboard.

### Output Format

Print `YES` if a valid Knight's Tour exists.

Otherwise, print `NO`.

### Constraints

- 1 ≤ N ≤ 8

### Sample Input

```text
5
```

### Sample Output

```text
YES
```

### Explanation

A 5 × 5 chessboard contains 25 cells.

Starting from cell (0, 0), the knight can follow a sequence of legal knight moves that visits all 25 cells exactly once.

The knight does not need to return to its starting cell.

Therefore, a valid Knight's Tour exists.

### Hint

Use DFS and backtracking.

Maintain a visited matrix to track the cells already visited.

At every step:

1. Try all eight possible knight moves.
2. Check whether the next position is inside the board.
3. Check whether the next cell has not already been visited.
4. Mark the cell as visited.
5. Recursively explore the next move.
6. Unmark the cell when backtracking.

If the number of visited cells becomes N × N, a complete tour has been found.

You can also improve the search using Warnsdorff's heuristic: prefer moving to an unvisited cell with fewer onward moves. This is a search-ordering technique, not a replacement for checking the complete tour.

### Test Cases

| No. | Input | Expected Output |
| --- | ----- | --------------- |
| 1   | `1`   | `YES`           |
| 2   | `2`   | `NO`            |
| 3   | `3`   | `NO`            |
| 4   | `4`   | `NO`            |
| 5   | `5`   | `YES`           |
| 6   | `6`   | `YES`           |
| 7   | `7`   | `YES`           |
| 8   | `8`   | `YES`           |
| 9   | `2`   | `NO`            |
| 10  | `3`   | `NO`            |

### Complexity Analysis

Let N be the size of the board.

- **Time Complexity:** O(8^(N²)) as a loose upper bound, because each visited cell can have up to eight possible moves.
- **Space Complexity:** O(N²) for the visited matrix and recursion stack.

---

## Common Mistakes

- Placing more than one queen in the same row or column.
- Forgetting to check both diagonals in N-Queens.
- Changing an already filled Sudoku cell.
- Checking only the row and column while solving Sudoku and forgetting the 3 × 3 subgrid.
- Assigning the same color to adjacent graph vertices.
- Forgetting to reset a vertex color during backtracking.
- Accepting a Hamiltonian path without checking the edge back to the starting vertex.
- Visiting a vertex more than once in a Hamiltonian cycle.
- Allowing a knight to move outside the chessboard.
- Visiting the same chessboard cell more than once in Knight's Tour.
- Forgetting to undo a choice after a recursive call fails.
- Exploring every possibility without pruning invalid choices.
- Using incorrect base cases for recursive functions.

## Next Level

You have now completed the Easy, Medium, and Hard levels of all 17 topics in the Problem Bank.

The next step is to review the folder structure, check all Markdown files, remove duplicate questions, and share the completed Problem Bank with the coordinator for final review.
