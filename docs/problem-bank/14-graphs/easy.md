# Graphs – Easy

## Overview

A Graph is a non-linear data structure consisting of vertices (nodes) and edges (connections between nodes).

Graphs are used to represent networks such as roads, social networks, computer networks, and maps.

Common types of graphs include:

- **Undirected Graph:** Edges have no direction.
- **Directed Graph:** Edges have a specific direction.
- **Weighted Graph:** Edges have associated weights.
- **Unweighted Graph:** All edges are treated equally.

Graphs can be represented using an adjacency matrix or an adjacency list.

Easy-level graph problems introduce graph representation, traversal using BFS and DFS, and basic connectivity checks.

## Prerequisites

- Arrays
- Loops and conditionals
- Functions
- Queues
- Stacks
- Recursion
- Basic understanding of trees
- Time and space complexity

## Common Graph Convention

- Vertices are numbered from `0` to `V-1`.
- Unless stated otherwise, graphs are undirected and unweighted.
- Duplicate edges are not allowed.
- Self-loops are not allowed.
- For traversal problems, visit adjacent vertices in increasing numerical order.
- For disconnected graphs, traversal starts from the specified source vertex unless the problem asks for all components.

## Problem List

| No. | Problem Title                                    | Tags                         | Time      | Space    | Status  |
| --- | ------------------------------------------------ | ---------------------------- | --------- | -------- | ------- |
| 1   | Represent a Graph Using an Adjacency Matrix      | Graph Representation, Matrix | O(V² + E) | O(V²)    | Pending |
| 2   | Represent a Graph Using an Adjacency List        | Graph Representation, Array  | O(V + E)  | O(V + E) | Pending |
| 3   | Breadth First Search (BFS) Traversal             | BFS, Queue                   | O(V + E)  | O(V)     | Pending |
| 4   | Depth First Search (DFS) Traversal               | DFS, Recursion               | O(V + E)  | O(V)     | Pending |
| 5   | Count the Number of Connected Components         | DFS, Connectivity            | O(V + E)  | O(V)     | Pending |
| 6   | Check Whether a Path Exists Between Two Vertices | BFS, DFS, Connectivity       | O(V + E)  | O(V)     | Pending |

---

## Problem 1: Represent a Graph Using an Adjacency Matrix

**Difficulty:** Easy

**Topic:** Graphs

**Tags:** Graph Representation, Adjacency Matrix, Undirected Graph

### Problem Statement

You are given an undirected graph containing V vertices and E edges.

Represent the graph using an adjacency matrix.

An adjacency matrix is a V × V matrix where:

- `matrix[u][v] = 1` if an edge exists between vertices u and v.
- `matrix[u][v] = 0` otherwise.

Since the graph is undirected, every edge between u and v must be represented in both positions:

`matrix[u][v] = matrix[v][u] = 1`

All diagonal entries must be 0 because self-loops are not allowed.

Print the complete adjacency matrix.

### Input Format

- The first line contains two integers V and E.
- The next E lines contain two integers u and v, representing an undirected edge.

### Output Format

Print V lines, each containing V integers separated by spaces.

### Constraints

- 1 ≤ V ≤ 500
- 0 ≤ E ≤ V × (V - 1) / 2
- 0 ≤ u, v < V
- u ≠ v
- Duplicate edges are not allowed.

### Sample Input

```text
4 4
0 1
0 2
1 2
2 3
```

### Sample Output

```text
0 1 1 0
1 0 1 0
1 1 0 1
0 0 1 0
```

### Explanation

The graph contains four vertices and four undirected edges.

For example, an edge exists between vertices 0 and 1, so both `matrix[0][1]` and `matrix[1][0]` are 1.

Similarly, the edge between vertices 2 and 3 is represented in both corresponding positions.

### Hint

1. Create a V × V matrix initialized with zeros.
2. Read every edge u and v.
3. Set `matrix[u][v] = 1`.
4. Set `matrix[v][u] = 1`.
5. Print the matrix.

### Test Cases

| No. | Input                                           | Expected Output                                         |
| --- | ----------------------------------------------- | ------------------------------------------------------- |
| 1   | `1 0`                                           | `0`                                                     |
| 2   | `2 1 / 0 1`                                     | `0 1; 1 0`                                              |
| 3   | `3 0`                                           | `0 0 0; 0 0 0; 0 0 0`                                   |
| 4   | `3 2 / 0 1 / 1 2`                               | `0 1 0; 1 0 1; 0 1 0`                                   |
| 5   | `4 3 / 0 1 / 1 2 / 2 3`                         | `0 1 0 0; 1 0 1 0; 0 1 0 1; 0 0 1 0`                    |
| 6   | `4 4 / 0 1 / 0 2 / 1 2 / 2 3`                   | `0 1 1 0; 1 0 1 0; 1 1 0 1; 0 0 1 0`                    |
| 7   | `5 4 / 0 1 / 0 2 / 3 4 / 2 4`                   | `0 1 1 0 0; 1 0 0 0 0; 1 0 0 0 1; 0 0 0 0 1; 0 0 1 1 0` |
| 8   | `4 6 / 0 1 / 0 2 / 0 3 / 1 2 / 1 3 / 2 3`       | `0 1 1 1; 1 0 1 1; 1 1 0 1; 1 1 1 0`                    |
| 9   | `5 5 / 0 1 / 1 2 / 2 3 / 3 4 / 4 0`             | `0 1 0 0 1; 1 0 1 0 0; 0 1 0 1 0; 0 0 1 0 1; 1 0 0 1 0` |
| 10  | `5 7 / 0 1 / 0 2 / 0 3 / 1 2 / 1 3 / 1 4 / 2 4` | `0 1 1 1 0; 1 0 1 1 1; 1 1 0 0 1; 1 1 0 0 0; 0 1 1 0 0` |

### Complexity Analysis

- **Time Complexity:** O(V² + E), because initializing and printing the matrix takes O(V²), while processing edges takes O(E).
- **Space Complexity:** O(V²) for storing the adjacency matrix.

---

## Problem 2: Represent a Graph Using an Adjacency List

**Difficulty:** Easy

**Topic:** Graphs

**Tags:** Graph Representation, Adjacency List, Undirected Graph

### Problem Statement

You are given an undirected graph containing V vertices and E edges.

Represent the graph using an adjacency list.

An adjacency list stores the neighbours of each vertex.

For an undirected edge between u and v:

- Add v to the adjacency list of u.
- Add u to the adjacency list of v.

Print the adjacency list of every vertex.

The neighbours of each vertex must be printed in increasing order.

Print an empty line for a vertex with no neighbours.

### Input Format

- The first line contains two integers V and E.
- The next E lines contain two integers u and v, representing an undirected edge.

### Output Format

Print V lines.

Each line must contain:

`vertex: neighbour1 neighbour2 ...`

If a vertex has no neighbours, print only its vertex number followed by a colon.

### Constraints

- 1 ≤ V ≤ 10^5
- 0 ≤ E ≤ min(2 × 10^5, V × (V - 1) / 2)
- 0 ≤ u, v < V
- u ≠ v
- Duplicate edges are not allowed.

### Sample Input

```text
4 4
0 1
0 2
1 2
2 3
```

### Sample Output

```text
0: 1 2
1: 0 2
2: 0 1 3
3: 2
```

### Explanation

Vertex 0 is connected to vertices 1 and 2.

Vertex 1 is connected to vertices 0 and 2.

Vertex 2 is connected to vertices 0, 1, and 3.

Vertex 3 is connected only to vertex 2.

The neighbours are printed in increasing order.

### Hint

1. Create an array of V adjacency lists.
2. For every edge u and v, add v to the list of u.
3. Add u to the list of v.
4. Sort each adjacency list.
5. Print every vertex and its neighbours.

### Test Cases

| No. | Input                                           | Expected Output                                  |
| --- | ----------------------------------------------- | ------------------------------------------------ |
| 1   | `1 0`                                           | `0:`                                             |
| 2   | `2 1 / 0 1`                                     | `0: 1; 1: 0`                                     |
| 3   | `3 0`                                           | `0:; 1:; 2:`                                     |
| 4   | `3 2 / 0 1 / 1 2`                               | `0: 1; 1: 0 2; 2: 1`                             |
| 5   | `4 3 / 0 1 / 1 2 / 2 3`                         | `0: 1; 1: 0 2; 2: 1 3; 3: 2`                     |
| 6   | `4 4 / 0 1 / 0 2 / 1 2 / 2 3`                   | `0: 1 2; 1: 0 2; 2: 0 1 3; 3: 2`                 |
| 7   | `5 4 / 0 1 / 0 2 / 3 4 / 2 4`                   | `0: 1 2; 1: 0; 2: 0 4; 3: 4; 4: 2 3`             |
| 8   | `4 6 / 0 1 / 0 2 / 0 3 / 1 2 / 1 3 / 2 3`       | `0: 1 2 3; 1: 0 2 3; 2: 0 1 3; 3: 0 1 2`         |
| 9   | `5 5 / 0 1 / 1 2 / 2 3 / 3 4 / 4 0`             | `0: 1 4; 1: 0 2; 2: 1 3; 3: 2 4; 4: 0 3`         |
| 10  | `5 7 / 0 1 / 0 2 / 0 3 / 1 2 / 1 3 / 1 4 / 2 4` | `0: 1 2 3; 1: 0 2 3 4; 2: 0 1 4; 3: 0 1; 4: 1 2` |

### Complexity Analysis

- **Time Complexity:** O(V + E + Σ dᵢ log dᵢ), where dᵢ is the degree of vertex i, because adjacency lists are sorted before printing.
- **Space Complexity:** O(V + E) for storing the adjacency lists.

---

## Problem 3: Breadth First Search (BFS) Traversal

**Difficulty:** Easy

**Topic:** Graphs

**Tags:** BFS, Queue, Graph Traversal

### Problem Statement

You are given an undirected graph containing V vertices and E edges, along with a starting vertex S.

Perform Breadth First Search (BFS) traversal starting from S.

BFS visits vertices level by level using a queue.

Follow these rules:

- Visit adjacent vertices in increasing numerical order.
- Mark a vertex as visited when it is inserted into the queue.
- Visit only vertices reachable from S.

Print the BFS traversal order.

### Input Format

- The first line contains two integers V and E.
- The next E lines contain two integers u and v, representing an undirected edge.
- The last line contains an integer S, the starting vertex.

### Output Format

Print the vertices in BFS traversal order, separated by spaces.

### Constraints

- 1 ≤ V ≤ 10^5
- 0 ≤ E ≤ min(2 × 10^5, V × (V - 1) / 2)
- 0 ≤ u, v, S < V
- u ≠ v
- Duplicate edges are not allowed.

### Sample Input

```text
5 5
0 1
0 2
1 3
1 4
2 4
0
```

### Sample Output

```text
0 1 2 3 4
```

### Explanation

Start BFS from vertex 0.

- Visit 0 and add its neighbours 1 and 2 to the queue.
- Visit 1 and add its unvisited neighbours 3 and 4.
- Visit 2. Its neighbours are already visited.
- Visit 3.
- Visit 4.

The BFS traversal is:

`0 1 2 3 4`

### Hint

1. Create a queue.
2. Mark the starting vertex as visited and insert it into the queue.
3. While the queue is not empty:
   - Remove the front vertex.
   - Print it.
   - Visit its unvisited neighbours in increasing order.
   - Mark each neighbour as visited before inserting it into the queue.

### Test Cases

| No. | Input                                         | Expected Output |
| --- | --------------------------------------------- | --------------- |
| 1   | `1 0 / 0`                                     | `0`             |
| 2   | `2 1 / 0 1 / 1`                               | `1 0`           |
| 3   | `3 0 / 1`                                     | `1`             |
| 4   | `4 3 / 0 1 / 1 2 / 2 3 / 0`                   | `0 1 2 3`       |
| 5   | `5 4 / 0 1 / 0 2 / 1 3 / 2 4 / 0`             | `0 1 2 3 4`     |
| 6   | `5 4 / 0 1 / 0 2 / 1 3 / 2 4 / 3`             | `3 1 0 2 4`     |
| 7   | `6 3 / 0 1 / 2 3 / 4 5 / 2`                   | `2 3`           |
| 8   | `6 6 / 0 1 / 0 2 / 1 3 / 1 4 / 2 4 / 4 5 / 0` | `0 1 2 3 4 5`   |
| 9   | `5 5 / 0 1 / 1 2 / 2 3 / 3 4 / 4 0 / 2`       | `2 1 3 0 4`     |
| 10  | `7 5 / 0 1 / 0 2 / 1 3 / 2 4 / 5 6 / 4`       | `4 2 0 1 3`     |

### Complexity Analysis

- **Time Complexity:** O(V + E), because every reachable vertex and edge is processed at most a constant number of times.
- **Space Complexity:** O(V + E) for the adjacency list, visited array, and queue.

---

## Problem 4: Depth First Search (DFS) Traversal

**Difficulty:** Easy

**Topic:** Graphs

**Tags:** DFS, Recursion, Graph Traversal

### Problem Statement

You are given an undirected graph containing V vertices and E edges, along with a starting vertex S.

Perform Depth First Search (DFS) traversal starting from S.

DFS explores one path as deeply as possible before backtracking.

Follow these rules:

- Visit adjacent vertices in increasing numerical order.
- Mark a vertex as visited before exploring its neighbours.
- Visit only vertices reachable from S.

Print the DFS traversal order.

### Input Format

- The first line contains two integers V and E.
- The next E lines contain two integers u and v, representing an undirected edge.
- The last line contains an integer S, the starting vertex.

### Output Format

Print the vertices in DFS traversal order, separated by spaces.

### Constraints

- 1 ≤ V ≤ 10^5
- 0 ≤ E ≤ min(2 × 10^5, V × (V - 1) / 2)
- 0 ≤ u, v, S < V
- u ≠ v
- Duplicate edges are not allowed.

### Sample Input

```text
5 5
0 1
0 2
1 3
1 4
2 4
0
```

### Sample Output

```text
0 1 3 4 2
```

### Explanation

Start DFS from vertex 0.

- Visit 0.
- Visit its smallest unvisited neighbour, 1.
- From 1, visit 3.
- Backtrack to 1 and visit 4.
- From 4, visit 2.
- All reachable vertices have now been visited.

The DFS traversal is:

`0 1 3 4 2`

### Hint

1. Create a visited array.
2. Start a recursive DFS function from S.
3. Mark the current vertex as visited and print it.
4. Visit each unvisited neighbour in increasing order using recursion.

### Test Cases

| No. | Input                                         | Expected Output |
| --- | --------------------------------------------- | --------------- |
| 1   | `1 0 / 0`                                     | `0`             |
| 2   | `2 1 / 0 1 / 1`                               | `1 0`           |
| 3   | `3 0 / 1`                                     | `1`             |
| 4   | `4 3 / 0 1 / 1 2 / 2 3 / 0`                   | `0 1 2 3`       |
| 5   | `5 4 / 0 1 / 0 2 / 1 3 / 2 4 / 0`             | `0 1 3 2 4`     |
| 6   | `5 4 / 0 1 / 0 2 / 1 3 / 2 4 / 3`             | `3 1 0 2 4`     |
| 7   | `6 3 / 0 1 / 2 3 / 4 5 / 2`                   | `2 3`           |
| 8   | `6 6 / 0 1 / 0 2 / 1 3 / 1 4 / 2 4 / 4 5 / 0` | `0 1 3 4 2 5`   |
| 9   | `5 5 / 0 1 / 1 2 / 2 3 / 3 4 / 4 0 / 2`       | `2 1 0 4 3`     |
| 10  | `7 5 / 0 1 / 0 2 / 1 3 / 2 4 / 5 6 / 4`       | `4 2 0 1 3`     |

### Complexity Analysis

- **Time Complexity:** O(V + E), because every reachable vertex and edge is processed at most a constant number of times.
- **Space Complexity:** O(V + E) for the adjacency list, visited array, and recursion stack.

---

## Problem 5: Count the Number of Connected Components

**Difficulty:** Easy

**Topic:** Graphs

**Tags:** DFS, BFS, Connected Components, Connectivity

### Problem Statement

You are given an undirected graph containing V vertices and E edges.

A connected component is a maximal group of vertices in which every vertex can reach every other vertex through one or more edges.

Find the total number of connected components in the graph.

An isolated vertex, which has no edges, is also considered a connected component.

### Input Format

- The first line contains two integers V and E.
- The next E lines contain two integers u and v, representing an undirected edge.

### Output Format

Print one integer representing the number of connected components.

### Constraints

- 1 ≤ V ≤ 10^5
- 0 ≤ E ≤ min(2 × 10^5, V × (V - 1) / 2)
- 0 ≤ u, v < V
- u ≠ v
- Duplicate edges are not allowed.

### Sample Input

```text
7 4
0 1
1 2
3 4
5 6
```

### Sample Output

```text
3
```

### Explanation

The graph contains three connected components:

- Component 1: vertices 0, 1, 2.
- Component 2: vertices 3, 4.
- Component 3: vertices 5, 6.

Therefore, the total number of connected components is 3.

### Hint

1. Create a visited array initialized to false.
2. Start a DFS or BFS from every unvisited vertex.
3. Each time a new traversal starts, increase the component count by one.
4. Mark all vertices reached during that traversal as visited.

### Test Cases

| No. | Input                                      | Expected Output |
| --- | ------------------------------------------ | --------------- |
| 1   | `1 0`                                      | `1`             |
| 2   | `2 0`                                      | `2`             |
| 3   | `3 2 / 0 1 / 1 2`                          | `1`             |
| 4   | `4 2 / 0 1 / 2 3`                          | `2`             |
| 5   | `5 3 / 0 1 / 1 2 / 3 4`                    | `2`             |
| 6   | `6 0`                                      | `6`             |
| 7   | `7 4 / 0 1 / 1 2 / 3 4 / 5 6`              | `3`             |
| 8   | `6 5 / 0 1 / 1 2 / 2 3 / 3 4 / 4 5`        | `1`             |
| 9   | `8 4 / 0 1 / 2 3 / 4 5 / 6 7`              | `4`             |
| 10  | `10 6 / 0 1 / 1 2 / 3 4 / 4 5 / 6 7 / 7 8` | `4`             |

### Complexity Analysis

- **Time Complexity:** O(V + E), because each vertex and edge is visited at most a constant number of times.
- **Space Complexity:** O(V + E) for the adjacency list, visited array, and traversal structure.

---

## Problem 6: Check Whether a Path Exists Between Two Vertices

**Difficulty:** Easy

**Topic:** Graphs

**Tags:** BFS, DFS, Path Finding, Connectivity

### Problem Statement

You are given an undirected graph containing V vertices and E edges.

You are also given two vertices S and D.

Determine whether a path exists between S and D.

A path exists if you can travel from S to D by following one or more edges.

A vertex always has a path to itself, even if it has no edges.

### Input Format

- The first line contains two integers V and E.
- The next E lines contain two integers u and v, representing an undirected edge.
- The last line contains two integers S and D.

### Output Format

Print `YES` if a path exists between S and D.

Otherwise, print `NO`.

### Constraints

- 1 ≤ V ≤ 10^5
- 0 ≤ E ≤ min(2 × 10^5, V × (V - 1) / 2)
- 0 ≤ u, v, S, D < V
- u ≠ v
- Duplicate edges are not allowed.

### Sample Input

```text
6 4
0 1
1 2
3 4
4 5
0 2
```

### Sample Output

```text
YES
```

### Explanation

A path exists from vertex 0 to vertex 2:

`0 → 1 → 2`

Therefore, the answer is `YES`.

### Hint

1. Start BFS or DFS from S.
2. Mark each visited vertex.
3. If D is reached, print `YES`.
4. If traversal finishes without reaching D, print `NO`.

### Test Cases

| No. | Input                                     | Expected Output |
| --- | ----------------------------------------- | --------------- |
| 1   | `1 0 / 0 0`                               | `YES`           |
| 2   | `2 1 / 0 1 / 0 1`                         | `YES`           |
| 3   | `3 0 / 0 2`                               | `NO`            |
| 4   | `4 2 / 0 1 / 2 3 / 0 3`                   | `NO`            |
| 5   | `5 4 / 0 1 / 1 2 / 2 3 / 3 4 / 0 4`       | `YES`           |
| 6   | `6 4 / 0 1 / 1 2 / 3 4 / 4 5 / 0 5`       | `NO`            |
| 7   | `5 3 / 0 1 / 1 2 / 3 4 / 2 0`             | `YES`           |
| 8   | `6 5 / 0 1 / 1 2 / 2 3 / 3 4 / 4 5 / 0 5` | `YES`           |
| 9   | `7 4 / 0 1 / 1 2 / 3 4 / 4 5 / 0 5`       | `NO`            |
| 10  | `8 5 / 0 1 / 1 2 / 2 3 / 4 5 / 5 6 / 0 6` | `NO`            |

### Complexity Analysis

- **Time Complexity:** O(V + E), because BFS or DFS processes each reachable vertex and edge at most a constant number of times.
- **Space Complexity:** O(V + E) for the adjacency list, visited array, and traversal structure.

---

## Common Mistakes

- Confusing directed and undirected graphs.
- Forgetting to add both directions of an undirected edge.
- Using an adjacency matrix when an adjacency list is more suitable for a sparse graph.
- Forgetting to sort neighbours when traversal order is specified.
- Marking vertices as visited too late in BFS.
- Forgetting to maintain a visited array in DFS.
- Assuming every graph is connected.
- Ignoring isolated vertices while counting connected components.
- Confusing BFS traversal with DFS traversal.
- Assuming a path exists just because two vertices belong to the same input edge list.
- Forgetting that a vertex always has a path to itself.
- Using recursive DFS without considering recursion depth for large graphs.

## Next Level

After completing Graphs – Easy, proceed to [Graphs – Medium](./medium.md) to practise cycle detection, topological sorting, shortest paths, and other graph algorithms.
