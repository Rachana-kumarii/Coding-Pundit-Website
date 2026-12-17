# Graphs – Medium

## Overview

Medium-level graph problems focus on identifying cycles, checking graph properties, finding shortest paths, and processing directed graphs.

These problems introduce important graph algorithms such as:

- Cycle Detection in Undirected Graphs
- Cycle Detection in Directed Graphs
- Topological Sorting
- Shortest Path Using BFS
- Bipartite Graph Checking

These algorithms are widely used in dependency management, network analysis, scheduling, and route finding.

## Prerequisites

- Completed Graphs – Easy problems
- Graph representation using adjacency lists
- BFS and DFS traversal
- Queues and stacks
- Directed and undirected graphs
- Visited arrays
- Basic sorting
- Time and space complexity

## Common Graph Convention

- Vertices are numbered from `0` to `V-1`.
- Unless stated otherwise, graphs are unweighted.
- Duplicate edges and self-loops are not allowed.
- For undirected graphs, every edge connects both endpoints.
- For directed graphs, an edge `u v` represents a connection from u to v only.
- When traversal order matters, neighbours are processed in increasing numerical order.
- Graphs may be disconnected unless a problem states otherwise.
- In test case notation, `/` separates consecutive input lines. Semicolons in expected output separate consecutive output lines.

## Problem List

| No. | Problem Title                                   | Tags                      | Time             | Space    | Status  |
| --- | ----------------------------------------------- | ------------------------- | ---------------- | -------- | ------- |
| 1   | Detect a Cycle in an Undirected Graph           | DFS, BFS, Cycle Detection | O(V + E)         | O(V + E) | Pending |
| 2   | Detect a Cycle in a Directed Graph              | DFS, Recursion Stack      | O(V + E)         | O(V + E) | Pending |
| 3   | Topological Sorting of a Directed Acyclic Graph | Kahn's Algorithm, Queue   | O((V + E) log V) | O(V + E) | Pending |
| 4   | Shortest Path in an Unweighted Graph            | BFS, Shortest Path        | O(V + E)         | O(V + E) | Pending |
| 5   | Check Whether a Graph is Bipartite              | BFS, DFS, Graph Coloring  | O(V + E)         | O(V + E) | Pending |

---

## Problem 1: Detect a Cycle in an Undirected Graph

**Difficulty:** Medium

**Topic:** Graphs

**Tags:** DFS, BFS, Cycle Detection, Undirected Graph

### Problem Statement

You are given an undirected graph containing V vertices and E edges.

Determine whether the graph contains a cycle.

A cycle is a path that starts and ends at the same vertex and does not repeat any other vertex.

You can use DFS or BFS to detect a cycle.

For an undirected graph, when visiting a neighbour that has already been visited, check whether that neighbour is different from the current vertex's parent.

If it is different from the parent, a cycle exists.

The graph may be disconnected, so every component must be checked.

### Input Format

- The first line contains two integers V and E.
- The next E lines contain two integers u and v, representing an undirected edge.

### Output Format

Print `YES` if the graph contains at least one cycle.

Otherwise, print `NO`.

### Constraints

- 1 ≤ V ≤ 10^5
- 0 ≤ E ≤ min(2 × 10^5, V × (V - 1) / 2)
- 0 ≤ u, v < V
- u ≠ v
- Duplicate edges are not allowed.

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

The graph contains the following cycle:

`0 → 1 → 2 → 3 → 4 → 0`

Since the traversal returns to an already visited vertex without going back through its parent edge, a cycle exists.

Therefore, the output is `YES`.

### Hint

Use DFS with a parent parameter.

1. Start DFS from every unvisited vertex.
2. Mark the current vertex as visited.
3. Visit each unvisited neighbour recursively, passing the current vertex as its parent.
4. If a visited neighbour is found that is not the parent, a cycle exists.
5. If no component contains a cycle, print `NO`.

### Test Cases

| No. | Input                                     | Expected Output |
| --- | ----------------------------------------- | --------------- |
| 1   | `1 0`                                     | `NO`            |
| 2   | `2 1 / 0 1`                               | `NO`            |
| 3   | `3 2 / 0 1 / 1 2`                         | `NO`            |
| 4   | `3 3 / 0 1 / 1 2 / 2 0`                   | `YES`           |
| 5   | `4 4 / 0 1 / 1 2 / 2 3 / 3 0`             | `YES`           |
| 6   | `5 3 / 0 1 / 1 2 / 3 4`                   | `NO`            |
| 7   | `6 5 / 0 1 / 1 2 / 2 0 / 3 4 / 4 5`       | `YES`           |
| 8   | `5 5 / 0 1 / 0 2 / 0 3 / 0 4 / 1 2`       | `YES`           |
| 9   | `6 6 / 0 1 / 1 2 / 2 3 / 3 4 / 4 5 / 5 0` | `YES`           |
| 10  | `7 4 / 0 1 / 1 2 / 3 4 / 5 6`             | `NO`            |

### Complexity Analysis

- **Time Complexity:** O(V + E), because every vertex and edge is processed at most a constant number of times.
- **Space Complexity:** O(V + E) for the adjacency list, visited array, and DFS recursion stack.

---

## Problem 2: Detect a Cycle in a Directed Graph

**Difficulty:** Medium

**Topic:** Graphs

**Tags:** DFS, Directed Graph, Cycle Detection, Recursion Stack

### Problem Statement

You are given a directed graph containing V vertices and E directed edges.

Determine whether the graph contains a directed cycle.

A directed cycle is a sequence of directed edges that starts and ends at the same vertex while following the edge directions.

Use DFS with three possible states for every vertex:

- `0`: The vertex has not been visited.
- `1`: The vertex is currently being explored and belongs to the active DFS recursion path.
- `2`: The vertex has been completely processed.

If DFS reaches a vertex whose state is `1`, a directed cycle exists.

The graph may be disconnected, so all vertices must be checked.

### Input Format

- The first line contains two integers V and E.
- The next E lines contain two integers u and v, representing a directed edge from u to v.

### Output Format

Print `YES` if the directed graph contains a cycle.

Otherwise, print `NO`.

### Constraints

- 1 ≤ V ≤ 10^5
- 0 ≤ E ≤ min(2 × 10^5, V × (V - 1))
- 0 ≤ u, v < V
- u ≠ v
- Duplicate directed edges are not allowed.

### Sample Input

```text
4 4
0 1
1 2
2 3
3 1
```

### Sample Output

```text
YES
```

### Explanation

The graph contains the directed cycle:

`1 → 2 → 3 → 1`

DFS reaches vertex 1 again while it is still in the active recursion path.

Therefore, the graph contains a cycle.

### Hint

1. Maintain a state array initialized to 0.
2. Start DFS from every vertex whose state is 0.
3. Mark the current vertex as state 1.
4. Explore its outgoing neighbours.
5. If a neighbour has state 1, a cycle is found.
6. After processing all neighbours, mark the current vertex as state 2.

### Test Cases

| No. | Input                                     | Expected Output |
| --- | ----------------------------------------- | --------------- |
| 1   | `1 0`                                     | `NO`            |
| 2   | `2 1 / 0 1`                               | `NO`            |
| 3   | `3 2 / 0 1 / 1 2`                         | `NO`            |
| 4   | `3 3 / 0 1 / 1 2 / 2 0`                   | `YES`           |
| 5   | `4 4 / 0 1 / 1 2 / 2 3 / 3 1`             | `YES`           |
| 6   | `4 4 / 0 1 / 0 2 / 1 3 / 2 3`             | `NO`            |
| 7   | `5 5 / 0 1 / 1 2 / 2 0 / 3 4 / 4 3`       | `YES`           |
| 8   | `5 5 / 0 1 / 1 2 / 2 3 / 3 4 / 4 0`       | `YES`           |
| 9   | `6 5 / 0 1 / 1 2 / 3 4 / 4 5 / 5 3`       | `YES`           |
| 10  | `5 6 / 0 1 / 0 2 / 1 3 / 2 3 / 3 4 / 1 4` | `NO`            |

### Complexity Analysis

- **Time Complexity:** O(V + E), because every vertex and directed edge is processed at most a constant number of times.
- **Space Complexity:** O(V + E) for the adjacency list, state array, and DFS recursion stack.

---

## Problem 3: Topological Sorting of a Directed Acyclic Graph

**Difficulty:** Medium

**Topic:** Graphs

**Tags:** Topological Sort, Kahn's Algorithm, BFS, Directed Graph

### Problem Statement

You are given a directed graph containing V vertices and E directed edges.

The graph may contain a cycle.

Perform Topological Sorting of the graph.

A topological ordering is a linear ordering of vertices such that for every directed edge `u → v`, vertex u appears before vertex v.

Use Kahn's Algorithm:

1. Calculate the indegree of every vertex.
2. Insert all vertices with indegree 0 into a Min Priority Queue.
3. Repeatedly remove the smallest vertex from the queue.
4. Add it to the topological ordering.
5. Decrease the indegree of its outgoing neighbours.
6. Insert a neighbour when its indegree becomes 0.

If more than one vertex has indegree 0, always select the smallest numbered vertex.

If the graph contains a directed cycle, a complete topological ordering is impossible.

### Input Format

- The first line contains two integers V and E.
- The next E lines contain two integers u and v, representing a directed edge from u to v.

### Output Format

- Print the lexicographically smallest valid topological ordering, with vertices separated by spaces.
- Print `CYCLE` if the graph contains a directed cycle.

### Constraints

- 1 ≤ V ≤ 10^5
- 0 ≤ E ≤ min(2 × 10^5, V × (V - 1))
- 0 ≤ u, v < V
- u ≠ v
- Duplicate directed edges are not allowed.

### Sample Input

```text
6 6
5 2
5 0
4 0
4 1
2 3
3 1
```

### Sample Output

```text
4 5 0 2 3 1
```

### Explanation

The initial vertices with indegree 0 are 4 and 5.

The Min Priority Queue selects 4 first.

After processing 4, vertex 0 becomes available.

Next, 5 is selected. Its outgoing edge to 2 makes vertex 2 available.

The algorithm continues by always choosing the smallest available vertex.

The resulting lexicographically smallest topological ordering is:

`4 5 0 2 3 1`

### Hint

Use Kahn's Algorithm with a Min Priority Queue instead of a normal queue.

Maintain the number of incoming edges for every vertex.

If the number of processed vertices is less than V, the graph contains a cycle.

### Test Cases

| No. | Input                                     | Expected Output |
| --- | ----------------------------------------- | --------------- |
| 1   | `1 0`                                     | `0`             |
| 2   | `3 0`                                     | `0 1 2`         |
| 3   | `3 2 / 0 1 / 1 2`                         | `0 1 2`         |
| 4   | `4 3 / 0 2 / 1 2 / 2 3`                   | `0 1 2 3`       |
| 5   | `4 4 / 0 2 / 1 2 / 0 3 / 1 3`             | `0 1 2 3`       |
| 6   | `3 3 / 0 1 / 1 2 / 2 0`                   | `CYCLE`         |
| 7   | `5 4 / 0 2 / 1 2 / 2 3 / 3 4`             | `0 1 2 3 4`     |
| 8   | `5 4 / 0 1 / 0 2 / 1 3 / 2 3`             | `0 1 2 3 4`     |
| 9   | `6 6 / 5 2 / 5 0 / 4 0 / 4 1 / 2 3 / 3 1` | `4 5 0 2 3 1`   |
| 10  | `5 5 / 0 1 / 1 2 / 2 3 / 3 1 / 3 4`       | `CYCLE`         |

### Complexity Analysis

- **Time Complexity:** O((V + E) log V), because each vertex is inserted into and removed from a Min Priority Queue at most once, and every edge is processed once.
- **Space Complexity:** O(V + E) for the adjacency list, indegree array, priority queue, and result.

---

## Problem 4: Shortest Path in an Unweighted Graph

**Difficulty:** Medium

**Topic:** Graphs

**Tags:** BFS, Shortest Path, Unweighted Graph

### Problem Statement

You are given an undirected, unweighted graph containing V vertices and E edges.

You are also given a source vertex S and a destination vertex D.

Find the minimum number of edges required to travel from S to D.

Since every edge has equal weight, use Breadth First Search (BFS) to find the shortest path.

If the destination cannot be reached from the source, print `-1`.

The distance from a vertex to itself is 0.

### Input Format

- The first line contains two integers V and E.
- The next E lines contain two integers u and v, representing an undirected edge.
- The last line contains two integers S and D, representing the source and destination.

### Output Format

Print one integer representing the minimum number of edges in a path from S to D.

Print `-1` if no path exists.

### Constraints

- 1 ≤ V ≤ 10^5
- 0 ≤ E ≤ min(2 × 10^5, V × (V - 1) / 2)
- 0 ≤ u, v, S, D < V
- u ≠ v
- Duplicate edges are not allowed.

### Sample Input

```text
6 6
0 1
0 2
1 3
2 3
3 4
4 5
0 5
```

### Sample Output

```text
4
```

### Explanation

One shortest path from vertex 0 to vertex 5 is:

`0 → 1 → 3 → 4 → 5`

It contains 4 edges.

Another shortest path is:

`0 → 2 → 3 → 4 → 5`

It also contains 4 edges.

Therefore, the minimum distance is 4.

### Hint

1. Create a distance array and initialize every entry to -1.
2. Set the source distance to 0.
3. Insert the source into a queue.
4. Process vertices using BFS.
5. When visiting an unvisited neighbour, set its distance to the current vertex's distance plus 1.
6. Print the destination's distance.

### Test Cases

| No. | Input                                                             | Expected Output |
| --- | ----------------------------------------------------------------- | --------------- |
| 1   | `1 0 / 0 0`                                                       | `0`             |
| 2   | `2 1 / 0 1 / 0 1`                                                 | `1`             |
| 3   | `3 2 / 0 1 / 1 2 / 0 2`                                           | `2`             |
| 4   | `4 3 / 0 1 / 1 2 / 2 3 / 0 3`                                     | `3`             |
| 5   | `5 5 / 0 1 / 0 2 / 1 3 / 2 3 / 3 4 / 0 4`                         | `3`             |
| 6   | `5 2 / 0 1 / 3 4 / 0 4`                                           | `-1`            |
| 7   | `6 6 / 0 1 / 0 2 / 1 3 / 2 3 / 3 4 / 4 5 / 0 5`                   | `4`             |
| 8   | `6 5 / 0 1 / 1 2 / 2 3 / 3 4 / 4 5 / 5 0`                         | `5`             |
| 9   | `7 5 / 0 1 / 1 2 / 2 3 / 4 5 / 5 6 / 0 6`                         | `-1`            |
| 10  | `8 9 / 0 1 / 0 2 / 1 3 / 2 3 / 3 4 / 4 5 / 5 6 / 6 7 / 2 7 / 0 7` | `2`             |

### Complexity Analysis

- **Time Complexity:** O(V + E), because BFS processes every vertex and edge at most a constant number of times.
- **Space Complexity:** O(V + E) for the adjacency list, distance array, and queue.

---

## Problem 5: Check Whether a Graph is Bipartite

**Difficulty:** Medium

**Topic:** Graphs

**Tags:** BFS, DFS, Graph Coloring, Bipartite Graph

### Problem Statement

You are given an undirected graph containing V vertices and E edges.

Determine whether the graph is bipartite.

A graph is bipartite if its vertices can be divided into two disjoint groups such that no edge connects two vertices belonging to the same group.

Use two colors, 0 and 1, to represent the two groups.

Follow these rules:

- Initially, every vertex is uncolored.
- For every uncolored vertex, assign color 0 and start BFS.
- Assign the opposite color to every uncolored neighbour.
- If an edge connects two vertices having the same color, the graph is not bipartite.
- Check every connected component.

An isolated vertex is considered bipartite.

### Input Format

- The first line contains two integers V and E.
- The next E lines contain two integers u and v, representing an undirected edge.

### Output Format

Print `YES` if the graph is bipartite.

Otherwise, print `NO`.

### Constraints

- 1 ≤ V ≤ 10^5
- 0 ≤ E ≤ min(2 × 10^5, V × (V - 1) / 2)
- 0 ≤ u, v < V
- u ≠ v
- Duplicate edges are not allowed.

### Sample Input

```text
5 4
0 1
1 2
2 3
3 4
```

### Sample Output

```text
YES
```

### Explanation

The graph is a chain:

`0 — 1 — 2 — 3 — 4`

It can be divided into two groups:

- Group 1: vertices 0, 2, 4.
- Group 2: vertices 1, 3.

Every edge connects vertices from different groups.

Therefore, the graph is bipartite.

### Hint

Use BFS with a color array initialized to -1.

1. Start BFS from every uncolored vertex.
2. Assign color 0 to the starting vertex.
3. Assign the opposite color to every uncolored neighbour.
4. If an already colored neighbour has the same color as the current vertex, return `NO`.
5. If all components are processed without conflict, return `YES`.

### Test Cases

| No. | Input                                           | Expected Output |
| --- | ----------------------------------------------- | --------------- |
| 1   | `1 0`                                           | `YES`           |
| 2   | `2 1 / 0 1`                                     | `YES`           |
| 3   | `3 2 / 0 1 / 1 2`                               | `YES`           |
| 4   | `3 3 / 0 1 / 1 2 / 2 0`                         | `NO`            |
| 5   | `4 4 / 0 1 / 1 2 / 2 3 / 3 0`                   | `YES`           |
| 6   | `5 5 / 0 1 / 1 2 / 2 3 / 3 4 / 4 0`             | `NO`            |
| 7   | `6 3 / 0 1 / 2 3 / 4 5`                         | `YES`           |
| 8   | `5 6 / 0 1 / 0 2 / 0 3 / 1 2 / 1 4 / 2 3`       | `NO`            |
| 9   | `6 6 / 0 1 / 1 2 / 2 3 / 3 4 / 4 5 / 5 0`       | `YES`           |
| 10  | `7 7 / 0 1 / 1 2 / 2 0 / 3 4 / 4 5 / 5 6 / 6 3` | `NO`            |

### Complexity Analysis

- **Time Complexity:** O(V + E), because every vertex and edge is processed at most a constant number of times.
- **Space Complexity:** O(V + E) for the adjacency list, color array, and BFS queue.

---

## Common Mistakes

- Confusing cycle detection in directed and undirected graphs.
- Forgetting to check the parent vertex while detecting cycles in an undirected graph.
- Using only a visited array for directed cycle detection instead of tracking the active DFS path.
- Forgetting to check disconnected components.
- Assuming every directed graph has a valid topological ordering.
- Using a normal queue when lexicographically smallest topological ordering is required.
- Confusing indegree with outdegree in Kahn's Algorithm.
- Using DFS traversal order as the shortest path in an unweighted graph.
- Forgetting to initialize unreachable distances to -1.
- Assuming every graph is bipartite.
- Forgetting to assign opposite colors to adjacent vertices.
- Checking only one connected component while testing bipartiteness.

## Next Level

After completing Graphs – Medium, proceed to [Graphs – Hard](./hard.md) to practise advanced shortest-path algorithms, minimum spanning trees, strongly connected components, and other complex graph problems.
