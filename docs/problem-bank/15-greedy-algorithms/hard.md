# Greedy Algorithms – Hard

## Overview

Hard-level Greedy problems focus on making optimal decisions in complex situations involving scheduling, resource allocation, cost minimization, and optimization.

These problems introduce advanced techniques such as:

- Greedy Algorithms with Priority Queues
- Maximum Heap and Minimum Heap
- Two-Pass Greedy Techniques
- Sorting by Ratios
- Optimization with Multiple Constraints
- Greedy Selection with Mathematical Reasoning

These techniques are useful in resource management, transportation, scheduling systems, and competitive programming.

## Prerequisites

- Completed Greedy Algorithms – Easy and Medium
- Sorting and searching
- Arrays and two-pointer technique
- Priority Queues and Heaps
- Maximum and minimum heaps
- Basic mathematics
- Floating-point calculations
- Time and space complexity

## Common Convention

- Array indices start from 0.
- All inputs are valid unless stated otherwise.
- In test case notation, `/` separates consecutive input lines.
- Semicolons in expected output separate consecutive output lines.
- Use 64-bit integers for large sums and products.
- Floating-point answers must be printed to exactly two decimal places.
- Each problem defines its own sorting and tie-breaking rules.

## Problem List

| No. | Problem Title                     | Tags                             | Time       | Space | Status  |
| --- | --------------------------------- | -------------------------------- | ---------- | ----- | ------- |
| 1   | Minimum Cost to Connect Ropes     | Greedy, Min Heap, Priority Queue | O(N log N) | O(N)  | Pending |
| 2   | Minimum Number of Refueling Stops | Greedy, Max Heap, Priority Queue | O(N log N) | O(N)  | Pending |
| 3   | Candy Distribution                | Greedy, Arrays, Two Passes       | O(N)       | O(N)  | Pending |
| 4   | Minimum Cost to Hire K Workers    | Greedy, Sorting, Max Heap        | O(N log N) | O(N)  | Pending |
| 5   | Maximum Performance of a Team     | Greedy, Sorting, Min Heap        | O(N log N) | O(N)  | Pending |

---

## Problem 1: Minimum Cost to Connect Ropes

**Difficulty:** Hard

**Topic:** Greedy Algorithms

**Tags:** Greedy, Min Heap, Priority Queue, Optimization

### Problem Statement

You are given N ropes of different lengths.

Your task is to connect all the ropes into one single rope.

The cost of connecting two ropes is equal to the sum of their lengths.

After connecting two ropes, the resulting rope has a length equal to the sum of the two original ropes.

You can connect only two ropes at a time.

Find the minimum total cost required to connect all the ropes.

Use the Greedy approach:

1. Insert all rope lengths into a Min Heap.
2. Remove the two smallest ropes.
3. Calculate their combined length.
4. Add the combined length to the total cost.
5. Insert the new rope back into the Min Heap.
6. Repeat until only one rope remains.

If there are zero or one ropes, the total cost is 0.

### Input Format

- The first line contains an integer N, representing the number of ropes.
- The second line contains N integers representing the lengths of the ropes.

If N is 0, the second line is empty.

### Output Format

Print one integer representing the minimum total cost required to connect all ropes.

### Constraints

- 0 ≤ N ≤ 10^5
- 0 ≤ rope[i] ≤ 10^9
- The total cost fits in a signed 64-bit integer.

### Sample Input

```text
4
4 3 2 6
```

### Sample Output

```text
29
```

### Explanation

Insert all rope lengths into a Min Heap:

`[2, 3, 4, 6]`

Perform the following operations:

1. Connect 2 and 3. Cost = 5. Remaining ropes: 4, 5, 6.
2. Connect 4 and 5. Cost = 9. Remaining ropes: 6, 9.
3. Connect 6 and 9. Cost = 15.

Total cost:

`5 + 9 + 15 = 29`

Therefore, the minimum cost is 29.

### Hint

Use a Min Heap to always select the two smallest ropes.

Connecting the smallest ropes first minimizes the total cost because smaller combined ropes can be reused in subsequent operations.

### Test Cases

| No. | Input          | Expected Output |
| --- | -------------- | --------------- |
| 1   | `0 /`          | `0`             |
| 2   | `1 / 5`        | `0`             |
| 3   | `2 / 1 2`      | `3`             |
| 4   | `4 / 4 3 2 6`  | `29`            |
| 5   | `3 / 5 5 5`    | `25`            |
| 6   | `4 / 1 1 1 1`  | `8`             |
| 7   | `3 / 10 20 30` | `90`            |
| 8   | `4 / 2 3 4 5`  | `28`            |
| 9   | `3 / 0 0 0`    | `0`             |
| 10  | `4 / 8 4 6 12` | `58`            |

### Complexity Analysis

- **Time Complexity:** O(N log N), because each rope is inserted into and removed from the Min Heap a limited number of times.
- **Space Complexity:** O(N) for storing the ropes in the Min Heap.

---

## Problem 2: Minimum Number of Refueling Stops

**Difficulty:** Hard

**Topic:** Greedy Algorithms

**Tags:** Greedy, Max Heap, Priority Queue, Optimization

### Problem Statement

A car needs to travel to a destination located at distance target.

Initially, the car has startFuel units of fuel.

The car consumes one unit of fuel for every unit of distance travelled.

You are given N fuel stations. Each station contains:

- A position indicating its distance from the starting point.
- A fuel amount that can be added to the car's tank.

The car can stop at a station and collect all the fuel available there.

The car has an unlimited fuel tank.

Find the minimum number of refueling stops required to reach the destination.

If reaching the destination is impossible, print `-1`.

Use the Greedy approach:

1. Maintain the amount of fuel currently available.
2. Travel towards the next station as long as the car has enough fuel.
3. Add the fuel amounts of all stations that can be reached to a Max Heap.
4. If the car cannot reach the next station or destination, refuel using the station with the largest available fuel amount.
5. Increase the number of stops.
6. Repeat until the destination is reached or no previously reachable station can provide fuel.

Stations are given in strictly increasing order of position.

### Input Format

- The first line contains two integers target and startFuel.
- The second line contains an integer N, representing the number of fuel stations.
- The next N lines contain two integers position and fuel for each station.

### Output Format

Print the minimum number of refueling stops required.

Print `-1` if the destination cannot be reached.

### Constraints

- 1 ≤ target ≤ 10^9
- 0 ≤ startFuel ≤ target
- 0 ≤ N ≤ 10^5
- 0 < position[i] < target
- 0 ≤ fuel[i] ≤ 10^9
- Station positions are strictly increasing.
- The total fuel and distances fit in a signed 64-bit integer.

### Sample Input

```text
100 10
4
10 60
20 30
30 30
60 40
```

### Sample Output

```text
2
```

### Explanation

The car starts with 10 units of fuel.

- It reaches station 1 at position 10.
- Refuel with 60 units.
- The car can now reach station 4 at position 60.
- Among the reachable stations, the largest available fuel amount is 40.
- Refuel with 40 units.

The car now has enough fuel to reach the destination at position 100.

Total refueling stops = 2.

### Hint

Use a Max Heap to store the fuel amounts of all previously reachable stations.

Whenever the car cannot travel further, choose the station with the maximum available fuel from the heap.

This greedy choice minimizes the number of refueling stops.

### Test Cases

| No. | Input                                                         | Expected Output |
| --- | ------------------------------------------------------------- | --------------- |
| 1   | `100 100 / 0`                                                 | `0`             |
| 2   | `100 50 / 0`                                                  | `-1`            |
| 3   | `100 10 / 1 / 10 100`                                         | `1`             |
| 4   | `100 25 / 3 / 25 25 / 50 25 / 75 25`                          | `3`             |
| 5   | `200 50 / 3 / 50 50 / 100 50 / 150 50`                        | `3`             |
| 6   | `100 10 / 1 / 10 100`                                         | `1`             |
| 7   | `100 10 / 2 / 20 10 / 30 10`                                  | `-1`            |
| 8   | `100 50 / 3 / 25 25 / 50 25 / 75 25`                          | `2`             |
| 9   | `150 50 / 2 / 50 50 / 100 50`                                 | `2`             |
| 10  | `300 100 / 5 / 50 50 / 100 100 / 150 100 / 200 100 / 250 100` | `2`             |

### Complexity Analysis

- **Time Complexity:** O(N log N), because every station's fuel is inserted into and removed from the Max Heap at most once.
- **Space Complexity:** O(N) for storing available fuel amounts in the Max Heap.

---

## Problem 3: Candy Distribution

**Difficulty:** Hard

**Topic:** Greedy Algorithms

**Tags:** Greedy, Arrays, Two Passes, Optimization

### Problem Statement

You are given N children standing in a line.

Each child has a rating represented by an integer.

You must distribute candies according to the following rules:

1. Every child must receive at least one candy.
2. A child with a higher rating than an adjacent child must receive more candies than that adjacent child.

Your task is to find the minimum total number of candies required to satisfy these conditions.

Use a two-pass Greedy approach:

**First Pass:**

- Traverse the ratings from left to right.
- Give one candy to the first child.
- If the current child's rating is greater than the previous child's rating, give the current child one more candy than the previous child.
- Otherwise, give one candy.

**Second Pass:**

- Traverse from right to left.
- If the current child's rating is greater than the next child's rating, ensure that the current child has at least one more candy than the next child.
- Keep the larger of the existing candy count and the required candy count.

Finally, calculate the sum of all distributed candies.

### Input Format

- The first line contains an integer N, representing the number of children.
- The second line contains N integers representing the ratings of the children.

If N is 0, the second line is empty.

### Output Format

Print one integer representing the minimum total number of candies required.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ rating[i] ≤ 10^9
- The total number of candies fits in a signed 64-bit integer.

### Sample Input

```text
3
1 0 2
```

### Sample Output

```text
5
```

### Explanation

The ratings are:

`[1, 0, 2]`

A valid minimum candy distribution is:

`[2, 1, 2]`

- Child 0 has a higher rating than child 1 and receives 2 candies.
- Child 1 receives at least 1 candy.
- Child 2 has a higher rating than child 1 and receives 2 candies.

Total candies:

`2 + 1 + 2 = 5`

Therefore, the minimum number of candies required is 5.

### Hint

Use two passes over the array.

The left-to-right pass handles children whose ratings are higher than their left neighbours.

The right-to-left pass handles children whose ratings are higher than their right neighbours.

Use the maximum of the two requirements for each child.

### Test Cases

| No. | Input             | Expected Output |
| --- | ----------------- | --------------- |
| 1   | `0 /`             | `0`             |
| 2   | `1 / 5`           | `1`             |
| 3   | `3 / 1 0 2`       | `5`             |
| 4   | `3 / 1 2 2`       | `4`             |
| 5   | `5 / 1 2 3 4 5`   | `15`            |
| 6   | `5 / 5 4 3 2 1`   | `15`            |
| 7   | `5 / 1 3 2 2 1`   | `7`             |
| 8   | `5 / 1 2 3 2 1`   | `9`             |
| 9   | `4 / 2 2 2 2`     | `4`             |
| 10  | `6 / 1 3 2 4 3 5` | `9`             |

### Complexity Analysis

- **Time Complexity:** O(N), because the ratings are traversed twice.
- **Space Complexity:** O(N) for storing the candy distribution.

---

## Problem 4: Minimum Cost to Hire K Workers

**Difficulty:** Hard

**Topic:** Greedy Algorithms

**Tags:** Greedy, Sorting, Max Heap, Optimization

### Problem Statement

You are given N workers.

Each worker has:

- A quality value.
- A minimum wage expectation.

You need to hire exactly K workers.

Every hired worker must be paid according to the following rules:

1. Every worker must receive at least their minimum wage expectation.
2. All hired workers must receive the same wage per unit of quality.
3. A worker with quality q must receive payment equal to q multiplied by the common wage-to-quality ratio.

Your task is to find the minimum total cost required to hire exactly K workers.

Use the Greedy approach:

1. Calculate the minimum wage-to-quality ratio for every worker.
2. Sort workers by increasing ratio.
3. If two workers have the same ratio, process the worker appearing earlier in the input first.
4. Consider each worker's ratio as the common payment ratio.
5. Maintain a Max Heap containing the K smallest quality values among the workers considered so far.
6. Whenever the heap contains more than K workers, remove the worker with the largest quality.
7. When exactly K workers are available, calculate the total cost using the current ratio multiplied by the sum of their qualities.
8. Keep the minimum total cost.

### Input Format

- The first line contains two integers N and K.
- The second line contains N integers representing the quality values.
- The third line contains N integers representing the minimum wage expectations.

### Output Format

Print the minimum total hiring cost rounded to exactly two decimal places.

### Constraints

- 1 ≤ K ≤ N ≤ 10^5
- 1 ≤ quality[i] ≤ 10^4
- 1 ≤ wage[i] ≤ 10^9
- The answer fits in a floating-point number.

### Sample Input

```text
3 2
10 20 5
70 50 30
```

### Sample Output

```text
105.00
```

### Explanation

Calculate the wage-to-quality ratios:

- Worker 1: 70 / 10 = 7
- Worker 2: 50 / 20 = 2.5
- Worker 3: 30 / 5 = 6

Consider the workers in increasing order of ratio.

The best group consists of Worker 1 and Worker 3.

Their quality values are:

`10 + 5 = 15`

The common wage-to-quality ratio must be at least 7.

Total cost:

`15 × 7 = 105`

Therefore, the minimum hiring cost is `105.00`.

### Hint

Sort workers by wage-to-quality ratio.

Maintain the sum of the selected workers' quality values in a Max Heap.

When the heap contains more than K workers, remove the worker with the largest quality.

For each group of exactly K workers, calculate:

`Total Cost = Sum of Qualities × Current Ratio`

Keep the smallest cost found.

### Test Cases

| No. | Input                              | Expected Output |
| --- | ---------------------------------- | --------------- |
| 1   | `1 1 / 10 / 70`                    | `70.00`         |
| 2   | `2 1 / 10 20 / 70 50`              | `50.00`         |
| 3   | `3 2 / 10 20 5 / 70 50 30`         | `105.00`        |
| 4   | `3 3 / 10 20 30 / 10 50 60`        | `150.00`        |
| 5   | `5 3 / 3 1 10 10 1 / 4 8 2 2 7`    | `30.67`         |
| 6   | `4 2 / 5 10 3 8 / 20 20 15 24`     | `39.00`         |
| 7   | `4 2 / 1 2 3 4 / 10 18 24 28`      | `42.00`         |
| 8   | `3 2 / 100 1 1 / 100 50 50`        | `100.00`        |
| 9   | `4 1 / 2 5 10 4 / 20 25 50 12`     | `12.00`         |
| 10  | `5 3 / 2 3 4 5 6 / 20 30 40 50 60` | `60.00`         |

### Complexity Analysis

- **Time Complexity:** O(N log N), because sorting takes O(N log N) and each worker is inserted into and removed from the Max Heap at most once.
- **Space Complexity:** O(N) for storing workers and the Max Heap.

---

## Problem 5: Maximum Performance of a Team

**Difficulty:** Hard

**Topic:** Greedy Algorithms

**Tags:** Greedy, Sorting, Min Heap, Optimization

### Problem Statement

You are given N engineers.

Each engineer has:

- A speed value.
- An efficiency value.

You need to select at most K engineers to form a team.

The performance of a team is calculated using:

`Performance = Sum of Speeds × Minimum Efficiency`

Here:

- Sum of Speeds is the sum of the speeds of all selected engineers.
- Minimum Efficiency is the smallest efficiency value among the selected engineers.

Your task is to find the maximum possible team performance.

Since the result can be very large, print the answer modulo:

`10^9 + 7`

Use the Greedy approach:

1. Sort engineers by decreasing efficiency.
2. If two engineers have the same efficiency, process the engineer appearing earlier in the input first.
3. Maintain a Min Heap containing the speeds of selected engineers.
4. Maintain the sum of their speeds.
5. Add the current engineer to the team.
6. If the team contains more than K engineers, remove the engineer with the smallest speed.
7. Calculate performance using the current minimum efficiency multiplied by the sum of selected speeds.
8. Keep the maximum performance found.

The current engineer's efficiency is the minimum efficiency of the considered team because engineers are processed in decreasing order of efficiency.

### Input Format

- The first line contains two integers N and K.
- The second line contains N integers representing the speeds of engineers.
- The third line contains N integers representing the efficiencies of engineers.

### Output Format

Print one integer representing the maximum team performance modulo `10^9 + 7`.

### Constraints

- 1 ≤ K ≤ N ≤ 10^5
- 1 ≤ speed[i] ≤ 10^5
- 1 ≤ efficiency[i] ≤ 10^8
- All intermediate products are calculated using 64-bit integer arithmetic before taking the modulo.

### Sample Input

```text
6 2
2 10 3 1 5 8
5 4 3 9 7 2
```

### Sample Output

```text
60
```

### Explanation

The engineers are sorted by decreasing efficiency.

The best team consists of:

- Engineer with speed 2 and efficiency 5.
- Engineer with speed 10 and efficiency 4.

Total speed:

`2 + 10 = 12`

Minimum efficiency:

`4`

Performance:

`12 × 4 = 48`

However, consider the engineer with speed 5 and efficiency 7 along with the engineer with speed 2 and efficiency 5.

Their performance is:

`(5 + 2) × 5 = 35`

The maximum performance is actually 60, achieved by selecting:

- Engineer with speed 10 and efficiency 4.
- Engineer with speed 5 and efficiency 7.

Total speed = 15.

Minimum efficiency = 4.

Performance:

`15 × 4 = 60`

Therefore, the answer is 60.

### Hint

Sort engineers by decreasing efficiency.

Maintain a Min Heap of speeds so that when the number of selected engineers exceeds K, the smallest speed can be removed.

For every considered engineer, calculate:

`Performance = Current Speed Sum × Current Efficiency`

Keep the maximum result and apply the modulo at the end.

### Test Cases

| No. | Input                         | Expected Output |
| --- | ----------------------------- | --------------- |
| 1   | `1 1 / 5 / 10`                | `50`            |
| 2   | `3 1 / 2 10 3 / 5 4 3`        | `40`            |
| 3   | `3 2 / 2 10 3 / 5 4 3`        | `48`            |
| 4   | `3 3 / 2 8 2 / 2 7 1`         | `12`            |
| 5   | `4 2 / 5 4 3 2 / 3 2 4 1`     | `24`            |
| 6   | `4 1 / 5 10 3 8 / 4 2 5 3`    | `20`            |
| 7   | `4 2 / 1 2 3 4 / 10 9 8 7`    | `49`            |
| 8   | `3 2 / 100 1 1 / 1 100 100`   | `200`           |
| 9   | `5 3 / 5 6 7 8 9 / 1 2 3 4 5` | `72`            |
| 10  | `4 4 / 1 1 1 1 / 1 2 3 4`     | `4`             |

### Complexity Analysis

- **Time Complexity:** O(N log N), because sorting takes O(N log N) and each engineer is inserted into and removed from the Min Heap at most once.
- **Space Complexity:** O(N) for storing engineers and the Min Heap.

---

## Common Mistakes

- Using a Max Heap instead of a Min Heap when connecting ropes.
- Forgetting to add every connection cost to the total cost.
- Refueling at the nearest station without considering the available fuel at previously visited stations.
- Forgetting to store reachable fuel stations in a Max Heap.
- Confusing the number of refueling stops with the number of stations visited.
- Using only one traversal direction in the Candy Distribution problem.
- Forgetting that every child must receive at least one candy.
- Calculating the hiring cost without considering the common wage-to-quality ratio.
- Removing the smallest quality instead of the largest quality in the worker selection problem.
- Selecting more than K workers when calculating team performance.
- Removing the largest speed instead of the smallest speed in the Maximum Performance problem.
- Using a 32-bit integer for large intermediate products.
- Applying modulo too early during a calculation that still requires exact comparison.

## Next Level

After completing Greedy Algorithms – Hard, proceed to [Dynamic Programming – Easy](../16-dynamic-programming/easy.md) to learn how to solve optimization problems using overlapping subproblems and optimal substructure.
