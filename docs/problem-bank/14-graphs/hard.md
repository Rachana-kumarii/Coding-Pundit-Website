# Graphs – Hard

## Overview

Hard-level graph problems focus on advanced graph algorithms used to solve complex problems involving weighted paths, negative edge weights, network connectivity, and minimum-cost connections.

These problems introduce important algorithms such as:

- Dijkstra's Algorithm
- Bellman-Ford Algorithm
- Floyd-Warshall Algorithm
- Kruskal's Minimum Spanning Tree Algorithm
- Strongly Connected Components

These algorithms are useful in network routing, transportation systems, dependency analysis, and optimization problems.

## Prerequisites

- Completed Graphs – Easy and Medium problems
- BFS and DFS traversal
- Directed and undirected graphs
- Weighted graphs
- Priority Queues and Min Heaps
- Greedy Algorithms
- Disjoint Set Union (DSU)
- Union-Find with Path Compression
- Dynamic Programming basics
- Time and space complexity

## Common Graph Convention

- Vertices are numbered from `0` to `V-1`.
- Weighted edges are represented as `u v w`, where w is the edge weight.
- Unless stated otherwise, duplicate edges and self-loops are not allowed.
- All graph inputs are valid.
- In test case notation, `/` separates consecutive input lines.
- Semicolons in expected output separate consecutive output lines.
- `INF` represents infinity, meaning that no path exists.
- For problems requiring a connected graph, disconnected cases are handled according to the individual problem's output rules.

## Problem List

| No. | Problem Title                                   | Tags                                | Time             | Space    | Status  |
| --- | ----------------------------------------------- | ----------------------------------- | ---------------- | -------- | ------- |
| 1   | Dijkstra's Shortest Path Algorithm              | Dijkstra, Greedy, Priority Queue    | O((V + E) log V) | O(V + E) | Pending |
| 2   | Bellman-Ford Shortest Path Algorithm            | Bellman-Ford, Negative Weights      | O(V × E)         | O(V)     | Pending |
| 3   | Floyd-Warshall All-Pairs Shortest Paths         | Floyd-Warshall, Dynamic Programming | O(V³)            | O(V²)    | Pending |
| 4   | Minimum Spanning Tree Using Kruskal's Algorithm | MST, Greedy, DSU                    | O(E log E)       | O(V + E) | Pending |
| 5   | Count Strongly Connected Components             | SCC, Kosaraju, DFS                  | O(V + E)         | O(V + E) | Pending |

---

## Problem 1: Dijkstra's Shortest Path Algorithm

**Difficulty:** Hard

**Topic:** Graphs

**Tags:** Dijkstra, Greedy Algorithm, Priority Queue, Weighted Graph

### Problem Statement

You are given a weighted, undirected graph containing V vertices and E edges.

You are also given a source vertex S and a destination vertex D.

Find the minimum total weight of a path from S to D using Dijkstra's Algorithm.

All edge weights are non-negative.

If the destination cannot be reached from the source, print `-1`.

### Input Format

- The first line contains two integers V and E.
- The next E lines contain three integers u, v, and w, representing an undirected edge between u and v with weight w.
- The last line contains two integers S and D, representing the source and destination.

### Output Format

Print the minimum distance from S to D.

Print `-1` if no path exists.

### Constraints

- 1 ≤ V ≤ 10^5
- 0 ≤ E ≤ min(2 × 10^5, V × (V - 1) / 2)
- 0 ≤ u, v, S, D < V
- u ≠ v
- 0 ≤ w ≤ 10^6
- Duplicate edges are not allowed.
- The shortest path distance fits in a signed 64-bit integer.

### Sample Input

```text
5 6
0 1 4
0 2 1
2 1 2
1 3 1
2 3 5
3 4 3
0 4
```

### Sample Output

```text
7
```

### Explanation

The shortest path from vertex 0 to vertex 4 is:

`0 → 2 → 1 → 3 → 4`

Total weight:

`1 + 2 + 1 + 3 = 7`

Therefore, the minimum distance is 7.

### Hint

Use a Min Priority Queue to always process the vertex with the smallest known distance.

1. Initialize all distances to infinity.
2. Set the source distance to 0.
3. Insert the source into the priority queue.
4. Remove the vertex with the smallest distance.
5. Relax all its outgoing edges.
6. If a shorter distance is found, update the distance and insert the updated pair into the queue.
7. Continue until the queue becomes empty.

Ignore outdated priority queue entries when their distance does not match the current distance array.

### Test Cases

| No. | Input                                                                | Expected Output |
| --- | -------------------------------------------------------------------- | --------------- |
| 1   | `1 0 / 0 0`                                                          | `0`             |
| 2   | `2 1 / 0 1 5 / 0 1`                                                  | `5`             |
| 3   | `3 2 / 0 1 4 / 1 2 6 / 0 2`                                          | `10`            |
| 4   | `4 4 / 0 1 1 / 0 2 4 / 1 2 2 / 2 3 1 / 0 3`                          | `4`             |
| 5   | `5 3 / 0 1 2 / 1 2 3 / 3 4 1 / 0 4`                                  | `-1`            |
| 6   | `4 5 / 0 1 10 / 0 2 3 / 2 1 1 / 1 3 2 / 2 3 8 / 0 3`                 | `6`             |
| 7   | `5 6 / 0 1 0 / 1 2 0 / 2 3 5 / 0 3 10 / 3 4 2 / 1 4 20 / 0 4`        | `7`             |
| 8   | `6 7 / 0 1 2 / 0 2 5 / 1 3 4 / 2 3 1 / 3 4 3 / 4 5 2 / 2 5 20 / 0 5` | `11`            |
| 9   | `5 6 / 0 1 100 / 0 2 10 / 2 1 10 / 1 3 5 / 2 3 50 / 3 4 1 / 0 4`     | `26`            |
| 10  | `6 4 / 0 1 7 / 1 2 8 / 3 4 2 / 4 5 3 / 0 2`                          | `15`            |

### Complexity Analysis

- **Time Complexity:** O((V + E) log V), using an adjacency list and Min Priority Queue.
- **Space Complexity:** O(V + E) for the adjacency list, distance array, and priority queue.

---

## Problem 2: Bellman-Ford Shortest Path Algorithm

**Difficulty:** Hard

**Topic:** Graphs

**Tags:** Bellman-Ford, Negative Weights, Shortest Path, Negative Cycle Detection

### Problem Statement

You are given a weighted, directed graph containing V vertices and E edges.

You are also given a source vertex S.

Find the shortest distance from S to every other vertex using the Bellman-Ford Algorithm.

Unlike Dijkstra's Algorithm, Bellman-Ford supports negative edge weights.

However, if a negative-weight cycle is reachable from the source, shortest distances are not well-defined.

A negative-weight cycle is a cycle whose total edge weight is negative.

If any negative-weight cycle is reachable from S, print `NEGATIVE CYCLE`.

Otherwise, print the shortest distance from S to every vertex in increasing vertex order.

For unreachable vertices, print `INF`.

### Input Format

- The first line contains two integers V and E.
- The next E lines contain three integers u, v, and w, representing a directed edge from u to v with weight w.
- The last line contains the source vertex S.

### Output Format

- Print `NEGATIVE CYCLE` if a negative-weight cycle is reachable from S.
- Otherwise, print V space-separated values representing the shortest distances from S.
- Print `INF` for every unreachable vertex.

### Constraints

- 1 ≤ V ≤ 500
- 0 ≤ E ≤ min(10^4, V × (V - 1))
- 0 ≤ u, v < V
- u ≠ v
- -10^4 ≤ w ≤ 10^4
- Duplicate directed edges are not allowed.
- Distances fit in a signed 64-bit integer.

### Sample Input

```text
5 6
0 1 6
0 2 7
1 2 8
1 3 5
2 3 -3
3 4 9
0
```

### Sample Output

```text
0 6 7 4 13
```

### Explanation

Starting from vertex 0:

- Distance to vertex 0 = 0.
- Distance to vertex 1 = 6.
- Distance to vertex 2 = 7.
- Distance to vertex 3 = 4 through `0 → 2 → 3`.
- Distance to vertex 4 = 13 through `0 → 2 → 3 → 4`.

No reachable negative-weight cycle exists.

Therefore, the shortest distances are:

`0 6 7 4 13`

### Hint

1. Initialize every distance to infinity.
2. Set the source distance to 0.
3. Relax every edge V-1 times.
4. For an edge u to v with weight w, update `dist[v]` if `dist[u] + w` is smaller.
5. Skip edges whose starting vertex is unreachable.
6. Perform one additional pass over all edges.
7. If any distance can still be reduced, a reachable negative-weight cycle exists.

### Test Cases

| No. | Input                                               | Expected Output  |
| --- | --------------------------------------------------- | ---------------- |
| 1   | `1 0 / 0`                                           | `0`              |
| 2   | `2 1 / 0 1 5 / 0`                                   | `0 5`            |
| 3   | `3 2 / 0 1 4 / 1 2 -2 / 0`                          | `0 4 2`          |
| 4   | `3 3 / 0 1 1 / 1 2 -2 / 2 1 1 / 0`                  | `NEGATIVE CYCLE` |
| 5   | `4 2 / 0 1 3 / 2 3 -5 / 0`                          | `0 3 INF INF`    |
| 6   | `4 4 / 0 1 4 / 0 2 5 / 1 2 -2 / 2 3 3 / 0`          | `0 4 2 5`        |
| 7   | `5 5 / 0 1 2 / 1 2 3 / 2 3 4 / 3 4 5 / 0 4 20 / 0`  | `0 2 5 9 14`     |
| 8   | `4 4 / 0 1 1 / 1 2 -3 / 2 3 2 / 3 1 2 / 0`          | `0 1 -2 0`       |
| 9   | `5 5 / 0 1 2 / 1 2 -5 / 0 2 10 / 2 3 3 / 3 4 1 / 0` | `0 2 -3 0 1`     |
| 10  | `5 4 / 0 1 2 / 1 2 2 / 3 4 -2 / 4 3 -2 / 0`         | `0 2 4 INF INF`  |

### Complexity Analysis

- **Time Complexity:** O(V × E), because every edge is relaxed up to V-1 times, followed by one additional cycle-detection pass.
- **Space Complexity:** O(V) for the distance array, excluding the input edge storage.

---

## Problem 3: Floyd-Warshall All-Pairs Shortest Paths

**Difficulty:** Hard

**Topic:** Graphs

**Tags:** Floyd-Warshall, Dynamic Programming, All-Pairs Shortest Path

### Problem Statement

You are given a weighted, directed graph containing V vertices and E edges.

Find the shortest distance between every pair of vertices using the Floyd-Warshall Algorithm.

The graph may contain negative edge weights, but it is guaranteed not to contain any negative-weight cycle.

If no path exists between two vertices, print `INF`.

The distance from a vertex to itself is 0.

For every pair of vertices (i, j), update the distance using:

`dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`

where k represents an intermediate vertex.

### Input Format

- The first line contains two integers V and E.
- The next E lines contain three integers u, v, and w, representing a directed edge from u to v with weight w.

### Output Format

Print a V × V matrix containing the shortest distances between every pair of vertices.

- Separate values in each row using spaces.
- Print `INF` if no path exists.
- Print each matrix row on a separate line.

### Constraints

- 1 ≤ V ≤ 200
- 0 ≤ E ≤ min(2 × 10^4, V × (V - 1))
- 0 ≤ u, v < V
- u ≠ v
- -10^4 ≤ w ≤ 10^4
- Duplicate directed edges are not allowed.
- The graph contains no negative-weight cycle.
- All finite shortest distances fit in a signed 64-bit integer.

### Sample Input

```text
4 5
0 1 5
0 3 10
1 2 3
2 3 1
3 1 2
```

### Sample Output

```text
0 5 8 9
INF 0 3 4
INF 3 0 1
INF 2 5 0
```

### Explanation

The direct path from vertex 0 to vertex 3 has weight 10.

However, a shorter path exists:

`0 → 1 → 2 → 3`

Its total weight is:

`5 + 3 + 1 = 9`

Similarly, the shortest path from vertex 3 to vertex 2 is:

`3 → 1 → 2`

Its total weight is:

`2 + 3 = 5`

The algorithm calculates the shortest distances for all vertex pairs.

### Hint

1. Create a distance matrix.
2. Initialize every entry to infinity.
3. Set the diagonal elements to 0.
4. Store the minimum direct edge weight for every existing edge.
5. Use three nested loops with k as the outermost loop.
6. Update distances whenever a shorter path through k is found.

Before adding two distances, make sure neither distance is `INF`.

### Test Cases

| No. | Input                                   | Expected Output                                   |
| --- | --------------------------------------- | ------------------------------------------------- |
| 1   | `1 0`                                   | `0`                                               |
| 2   | `2 1 / 0 1 5`                           | `0 5; INF 0`                                      |
| 3   | `3 2 / 0 1 2 / 1 2 3`                   | `0 2 5; INF 0 3; INF INF 0`                       |
| 4   | `3 3 / 0 1 4 / 1 2 -2 / 0 2 10`         | `0 4 2; INF 0 -2; INF INF 0`                      |
| 5   | `3 3 / 0 1 10 / 0 2 3 / 2 1 2`          | `0 5 3; INF 0 INF; INF 2 0`                       |
| 6   | `4 4 / 0 1 1 / 1 2 2 / 2 3 3 / 0 3 10`  | `0 1 3 6; INF 0 2 5; INF INF 0 3; INF INF INF 0`  |
| 7   | `3 3 / 0 1 1 / 1 2 1 / 2 0 1`           | `0 1 2; 2 0 1; 1 2 0`                             |
| 8   | `4 4 / 0 1 4 / 0 2 11 / 1 2 2 / 2 3 3`  | `0 4 6 9; INF 0 2 5; INF INF 0 3; INF INF INF 0`  |
| 9   | `3 3 / 0 1 5 / 1 2 5 / 0 2 15`          | `0 5 10; INF 0 5; INF INF 0`                      |
| 10  | `4 4 / 0 1 -2 / 1 2 4 / 2 3 1 / 0 3 10` | `0 -2 2 3; INF 0 4 5; INF INF 0 1; INF INF INF 0` |

### Complexity Analysis

- **Time Complexity:** O(V³), because the algorithm uses three nested loops over all vertices.
- **Space Complexity:** O(V²) for the distance matrix.

---

## Problem 4: Minimum Spanning Tree Using Kruskal's Algorithm

**Difficulty:** Hard

**Topic:** Graphs

**Tags:** Minimum Spanning Tree, Kruskal's Algorithm, Greedy Algorithm, DSU

### Problem Statement

You are given a weighted, undirected, connected graph containing V vertices and E edges.

Find the total weight of its Minimum Spanning Tree (MST) using Kruskal's Algorithm.

A spanning tree connects all vertices without forming any cycle.

A Minimum Spanning Tree is a spanning tree having the minimum possible total edge weight.

Use Disjoint Set Union (DSU) to determine whether adding an edge creates a cycle.

Follow these steps:

1. Sort all edges in increasing order of weight.
2. Select the smallest-weight edge that does not form a cycle.
3. Add the selected edge to the MST.
4. Continue until exactly V-1 edges have been selected.

If the graph is disconnected, a spanning tree does not exist.

### Input Format

- The first line contains two integers V and E.
- The next E lines contain three integers u, v, and w, representing an undirected edge between u and v with weight w.

### Output Format

Print the total weight of the Minimum Spanning Tree.

Print `-1` if the graph is disconnected and a spanning tree does not exist.

### Constraints

- 1 ≤ V ≤ 10^5
- 0 ≤ E ≤ min(2 × 10^5, V × (V - 1) / 2)
- 0 ≤ u, v < V
- u ≠ v
- -10^6 ≤ w ≤ 10^6
- Duplicate edges are not allowed.
- The total MST weight fits in a signed 64-bit integer.

### Sample Input

```text
5 7
0 1 2
0 2 3
1 2 1
1 3 4
2 3 5
2 4 6
3 4 7
```

### Sample Output

```text
13
```

### Explanation

Sort the edges by increasing weight:

- Edge (1, 2), weight 1
- Edge (0, 1), weight 2
- Edge (0, 2), weight 3
- Edge (1, 3), weight 4
- Edge (2, 3), weight 5
- Edge (2, 4), weight 6
- Edge (3, 4), weight 7

Select the following edges:

- (1, 2), weight 1
- (0, 1), weight 2
- (1, 3), weight 4
- (2, 4), weight 6

These four edges connect all five vertices without forming a cycle.

Total weight:

`1 + 2 + 4 + 6 = 13`

Therefore, the MST weight is 13.

### Hint

Use Disjoint Set Union with:

- `find(x)` to find the representative of a component.
- `union(a, b)` to merge two different components.

An edge can be selected only if its endpoints belong to different components.

Use path compression and union by size or rank for efficient DSU operations.

### Test Cases

| No. | Input                                                                 | Expected Output |
| --- | --------------------------------------------------------------------- | --------------- |
| 1   | `1 0`                                                                 | `0`             |
| 2   | `2 1 / 0 1 5`                                                         | `5`             |
| 3   | `3 3 / 0 1 1 / 1 2 2 / 0 2 3`                                         | `3`             |
| 4   | `4 5 / 0 1 10 / 0 2 6 / 0 3 5 / 1 3 15 / 2 3 4`                       | `19`            |
| 5   | `4 3 / 0 1 2 / 2 3 3 / 0 2 10`                                        | `15`            |
| 6   | `5 4 / 0 1 1 / 1 2 2 / 3 4 3 / 2 3 4`                                 | `10`            |
| 7   | `4 6 / 0 1 -2 / 0 2 4 / 0 3 3 / 1 2 1 / 1 3 5 / 2 3 2`                | `1`             |
| 8   | `5 4 / 0 1 3 / 1 2 4 / 3 4 5 / 2 3 6`                                 | `18`            |
| 9   | `4 2 / 0 1 5 / 2 3 7`                                                 | `-1`            |
| 10  | `6 8 / 0 1 4 / 0 2 4 / 1 2 2 / 1 3 5 / 2 3 3 / 2 4 6 / 3 4 1 / 4 5 2` | `12`            |

### Complexity Analysis

- **Time Complexity:** O(E log E), because sorting the edges dominates the algorithm. DSU operations take nearly constant amortized time.
- **Space Complexity:** O(V + E) for the edge list and DSU arrays.

---

## Problem 5: Count Strongly Connected Components

**Difficulty:** Hard

**Topic:** Graphs

**Tags:** Strongly Connected Components, Kosaraju's Algorithm, DFS, Directed Graph

### Problem Statement

You are given a directed graph containing V vertices and E directed edges.

Find the total number of Strongly Connected Components (SCCs) in the graph using Kosaraju's Algorithm.

A Strongly Connected Component is a maximal group of vertices in which every vertex can reach every other vertex by following directed edges.

Kosaraju's Algorithm works in two DFS passes:

**First DFS:**

- Perform DFS on the original graph.
- After processing all outgoing neighbours of a vertex, add that vertex to a finishing-order stack.

**Second DFS:**

- Reverse every directed edge to construct the transpose graph.
- Process vertices in decreasing finishing order.
- Run DFS on the transpose graph from every unvisited vertex.
- Every new DFS traversal identifies one Strongly Connected Component.

Count the number of components found.

### Input Format

- The first line contains two integers V and E.
- The next E lines contain two integers u and v, representing a directed edge from u to v.

### Output Format

Print one integer representing the total number of Strongly Connected Components.

### Constraints

- 1 ≤ V ≤ 10^5
- 0 ≤ E ≤ min(2 × 10^5, V × (V - 1))
- 0 ≤ u, v < V
- u ≠ v
- Duplicate directed edges are not allowed.

### Sample Input

```text
5 6
0 1
1 2
2 0
1 3
3 4
4 3
```

### Sample Output

```text
2
```

### Explanation

The graph contains two Strongly Connected Components:

- First component: `{0, 1, 2}` because every vertex in this group can reach every other vertex.
- Second component: `{3, 4}` because vertices 3 and 4 can reach each other.

There is a directed edge from vertex 1 to vertex 3, but no path from the second component back to the first.

Therefore, the total number of Strongly Connected Components is 2.

### Hint

Use Kosaraju's Algorithm.

1. Perform DFS on the original graph and store vertices in finishing order.
2. Reverse all graph edges.
3. Reset the visited array.
4. Process vertices in reverse finishing order.
5. Every DFS started from an unvisited vertex in the transpose graph identifies one SCC.
6. Increase the component count after every new DFS.

For large graphs, an iterative DFS implementation can avoid recursion stack overflow.

### Test Cases

| No. | Input                                                       | Expected Output |
| --- | ----------------------------------------------------------- | --------------- |
| 1   | `1 0`                                                       | `1`             |
| 2   | `2 0`                                                       | `2`             |
| 3   | `3 2 / 0 1 / 1 2`                                           | `3`             |
| 4   | `3 3 / 0 1 / 1 2 / 2 0`                                     | `1`             |
| 5   | `4 4 / 0 1 / 1 0 / 2 3 / 3 2`                               | `2`             |
| 6   | `5 5 / 0 1 / 1 2 / 2 0 / 2 3 / 3 4`                         | `3`             |
| 7   | `5 6 / 0 1 / 1 2 / 2 0 / 1 3 / 3 4 / 4 3`                   | `2`             |
| 8   | `6 7 / 0 1 / 1 2 / 2 0 / 2 3 / 3 4 / 4 5 / 5 3`             | `2`             |
| 9   | `6 8 / 0 1 / 1 0 / 1 2 / 2 3 / 3 2 / 3 4 / 4 5 / 5 4`       | `3`             |
| 10  | `7 9 / 0 1 / 1 2 / 2 0 / 2 3 / 3 4 / 4 3 / 4 5 / 5 6 / 6 5` | `3`             |

### Complexity Analysis

- **Time Complexity:** O(V + E), because both DFS passes and the graph transpose take linear time.
- **Space Complexity:** O(V + E) for the original graph, transpose graph, visited array, and finishing-order stack.

---

## Common Mistakes

- Using Dijkstra's Algorithm when negative edge weights are present.
- Forgetting to ignore outdated entries in Dijkstra's priority queue.
- Using a 32-bit integer for large path distances.
- Forgetting the extra relaxation pass for negative-cycle detection in Bellman-Ford.
- Detecting negative cycles that are not reachable from the source and incorrectly reporting them.
- Adding infinity values during Floyd-Warshall updates.
- Forgetting to initialize the diagonal of the Floyd-Warshall matrix to zero.
- Using the wrong loop order in Floyd-Warshall.
- Selecting an edge that creates a cycle while constructing an MST.
- Forgetting that a spanning tree must contain exactly V-1 edges.
- Forgetting to handle disconnected graphs in Kruskal's Algorithm.
- Confusing strongly connected components with ordinary connected components.
- Forgetting to reverse all edges while constructing the transpose graph in Kosaraju's Algorithm.
- Processing vertices in the wrong finishing order during the second DFS pass.

## Next Level

After completing Graphs – Hard, proceed to [Greedy Algorithms – Easy](../15-greedy-algorithms/easy.md) to continue developing problem-solving skills using optimization and greedy strategies.
