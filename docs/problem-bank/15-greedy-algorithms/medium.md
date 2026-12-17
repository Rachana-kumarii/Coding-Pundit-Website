# Greedy Algorithms – Medium

## Overview

Medium-level Greedy problems focus on making optimal choices when resources, time, or opportunities are limited.

These problems help develop an understanding of:

- Fractional Knapsack
- Job Scheduling
- Interval and Time Management
- Greedy Array Traversal
- Circular Array Optimization

These concepts are useful in scheduling systems, resource allocation, transportation, and optimization problems.

## Prerequisites

- Completed Greedy Algorithms – Easy
- Arrays and sorting
- Two-pointer technique
- Basic mathematics
- Priority Queues
- Time and space complexity
- Understanding of greedy choice

## Common Convention

- Array indices start from 0.
- All inputs are valid unless stated otherwise.
- In test case notation, `/` separates consecutive input lines.
- Semicolons in expected output separate consecutive output lines.
- All monetary values and profits are non-negative unless stated otherwise.
- Each problem defines its own sorting and tie-breaking rules.

## Problem List

| No. | Problem Title                 | Tags                          | Time               | Space    | Status  |
| --- | ----------------------------- | ----------------------------- | ------------------ | -------- | ------- |
| 1   | Fractional Knapsack           | Greedy, Sorting, Optimization | O(N log N)         | O(N)     | Pending |
| 2   | Job Sequencing with Deadlines | Greedy, Sorting, Scheduling   | O(N log N + N × D) | O(N + D) | Pending |
| 3   | Minimum Number of Platforms   | Greedy, Sorting, Intervals    | O(N log N)         | O(N)     | Pending |
| 4   | Jump Game                     | Greedy, Arrays                | O(N)               | O(1)     | Pending |
| 5   | Gas Station                   | Greedy, Circular Array        | O(N)               | O(1)     | Pending |

---

## Problem 1: Fractional Knapsack

**Difficulty:** Medium

**Topic:** Greedy Algorithms

**Tags:** Greedy, Sorting, Knapsack, Optimization

### Problem Statement

You are given N items. Each item has:

- A value.
- A weight.

You are also given a knapsack with maximum capacity W.

Your task is to maximize the total value placed inside the knapsack.

You can take an entire item or a fraction of an item.

The value of a fraction of an item is proportional to the fraction of its weight taken.

Use the Greedy approach:

1. Calculate the value-to-weight ratio of every item.
2. Sort items in decreasing order of this ratio.
3. If two items have the same ratio, process the item appearing earlier in the input first.
4. Take the complete item if it fits.
5. Otherwise, take the fraction that fills the remaining capacity.
6. Stop when the knapsack becomes full or all items have been processed.

### Input Format

- The first line contains two integers N and W, representing the number of items and the knapsack capacity.
- The next N lines contain two integers value and weight for each item.

### Output Format

Print the maximum total value that can be obtained.

Print the answer rounded to exactly two decimal places.

### Constraints

- 0 ≤ N ≤ 10^5
- 0 ≤ W ≤ 10^9
- 0 ≤ value ≤ 10^9
- 1 ≤ weight ≤ 10^9
- The answer fits in a floating-point number.

### Sample Input

```text
3 50
60 10
100 20
120 30
```

### Sample Output

```text
240.00
```

### Explanation

Calculate the value-to-weight ratio:

- Item 1: 60 / 10 = 6
- Item 2: 100 / 20 = 5
- Item 3: 120 / 30 = 4

Select items in decreasing order of ratio.

- Take all of item 1: value = 60, weight = 10.
- Take all of item 2: value = 100, weight = 20.
- Remaining capacity = 20.
- Take 20/30 of item 3: value = 120 × 20/30 = 80.

Total value:

`60 + 100 + 80 = 240`

Therefore, the maximum value is `240.00`.

### Hint

Sort the items using their value-to-weight ratios.

For the last item, if the complete item cannot fit, calculate:

`fraction = remaining capacity / item weight`

Then add:

`fraction × item value`

Use floating-point arithmetic for the final answer.

### Test Cases

| No. | Input                                  | Expected Output |
| --- | -------------------------------------- | --------------- |
| 1   | `0 10`                                 | `0.00`          |
| 2   | `1 5 / 10 5`                           | `10.00`         |
| 3   | `1 3 / 10 5`                           | `6.00`          |
| 4   | `3 0 / 10 2 / 20 4 / 30 6`             | `0.00`          |
| 5   | `3 10 / 60 10 / 100 20 / 120 30`       | `60.00`         |
| 6   | `3 50 / 60 10 / 100 20 / 120 30`       | `240.00`        |
| 7   | `3 15 / 10 5 / 20 10 / 30 15`          | `30.00`         |
| 8   | `3 10 / 100 5 / 50 5 / 30 10`          | `150.00`        |
| 9   | `2 7 / 10 3 / 14 4`                    | `24.00`         |
| 10  | `4 10 / 100 10 / 100 10 / 50 5 / 60 3` | `130.00`        |

### Complexity Analysis

- **Time Complexity:** O(N log N), because sorting the items takes O(N log N), followed by one traversal.
- **Space Complexity:** O(N) for storing the items.

---

## Problem 2: Job Sequencing with Deadlines

**Difficulty:** Medium

**Topic:** Greedy Algorithms

**Tags:** Greedy, Sorting, Job Scheduling, Optimization

### Problem Statement

You are given N jobs.

Each job has:

- A deadline.
- A profit.

Every job requires exactly one unit of time to complete.

Only one job can be performed at a time.

A job earns its profit only if it is completed on or before its deadline.

Your task is to maximize the total profit by selecting and scheduling jobs.

Use the Greedy approach:

1. Sort jobs by decreasing profit.
2. If two jobs have the same profit, process the job appearing earlier in the input first.
3. For each job, find the latest available time slot that is less than or equal to its deadline.
4. Schedule the job in that slot if it is available.
5. Otherwise, skip the job.

Time slots are numbered from 1 to the maximum deadline.

### Input Format

- The first line contains an integer N, representing the number of jobs.
- The next N lines contain two integers deadline and profit for each job.

### Output Format

Print two integers:

- The maximum number of jobs completed.
- The maximum total profit.

### Constraints

- 0 ≤ N ≤ 10^5
- 1 ≤ deadline ≤ 10^5
- 0 ≤ profit ≤ 10^9

### Sample Input

```text
4
4 20
1 10
1 40
1 30
```

### Sample Output

```text
2 60
```

### Explanation

Sort jobs by decreasing profit:

- Job 3: deadline 1, profit 40.
- Job 4: deadline 1, profit 30.
- Job 1: deadline 4, profit 20.
- Job 2: deadline 1, profit 10.

Schedule the jobs:

- Job 3 in time slot 1.
- Job 1 in time slot 4.

Job 4 and Job 2 cannot be scheduled because their only available slot is already occupied.

Total completed jobs = 2.

Total profit = 40 + 20 = 60.

### Hint

Sort the jobs by decreasing profit.

For every job, try to place it in the latest available slot not exceeding its deadline.

A Disjoint Set Union structure can optimize the process of finding available slots.

### Test Cases

| No. | Input                                   | Expected Output |
| --- | --------------------------------------- | --------------- |
| 1   | `0`                                     | `0 0`           |
| 2   | `1 / 1 50`                              | `1 50`          |
| 3   | `3 / 1 10 / 1 20 / 1 30`                | `1 30`          |
| 4   | `4 / 1 20 / 2 30 / 3 25 / 1 10`         | `3 75`          |
| 5   | `4 / 1 10 / 2 20 / 2 30 / 3 40`         | `3 90`          |
| 6   | `3 / 1 0 / 2 0 / 3 0`                   | `3 0`           |
| 7   | `5 / 2 100 / 1 19 / 2 27 / 1 25 / 3 15` | `3 142`         |
| 8   | `4 / 1 5 / 2 10 / 3 15 / 4 20`          | `4 50`          |
| 9   | `5 / 1 50 / 1 40 / 1 30 / 1 20 / 1 10`  | `1 50`          |
| 10  | `5 / 2 60 / 2 50 / 1 40 / 3 30 / 3 20`  | `3 140`         |

### Complexity Analysis

- **Time Complexity:** O(N log N + N × D) with a simple backward search for free slots, where D is the maximum deadline. With DSU optimization, the scheduling phase can be reduced to nearly O(N).
- **Space Complexity:** O(N + D) for storing jobs and tracking available time slots.

---

## Problem 3: Minimum Number of Platforms

**Difficulty:** Medium

**Topic:** Greedy Algorithms

**Tags:** Greedy, Sorting, Intervals, Scheduling

### Problem Statement

You are given the arrival and departure times of N trains at a railway station.

A platform is required for every train that is present at the station.

If a train arrives before another train has departed, an additional platform may be required.

Your task is to find the minimum number of platforms needed so that no train has to wait.

Use the Greedy approach:

1. Store arrival times in one array.
2. Store departure times in another array.
3. Sort both arrays independently in increasing order.
4. Process arrivals and departures using two pointers.
5. If the next arrival time is less than or equal to the next departure time, increase the platform count.
6. Otherwise, decrease the platform count because a train has departed.
7. Track the maximum number of platforms occupied at any time.

If an arrival and departure happen at the same time, the arrival is processed first because the departing train still occupies its platform at that instant.

### Input Format

- The first line contains an integer N, representing the number of trains.
- The second line contains N integers representing arrival times.
- The third line contains N integers representing departure times.

Times are represented in 24-hour HHMM format.

### Output Format

Print one integer representing the minimum number of platforms required.

For N = 0, print 0.

### Constraints

- 0 ≤ N ≤ 10^5
- 0000 ≤ arrival[i] ≤ 2359
- 0000 ≤ departure[i] ≤ 2359
- Every time must be a valid 24-hour HHMM time.
- arrival[i] < departure[i] for every train.
- All trains operate on the same day.

### Sample Input

```text
6
900 940 950 1100 1500 1800
910 1200 1120 1130 1900 2000
```

### Sample Output

```text
3
```

### Explanation

The maximum number of trains present at the station simultaneously is 3.

For example, around 11:00, the trains arriving at 9:40, 9:50, and 11:00 overlap in their platform occupancy.

Therefore, at least 3 platforms are required.

### Hint

Sort the arrival and departure arrays separately.

Use two pointers:

- One pointer for the next arrival.
- One pointer for the next departure.

Increase the current platform count when a train arrives before or at the next departure.

Otherwise, decrease it when a train departs.

Keep track of the maximum platform count.

### Test Cases

| No. | Input                                                     | Expected Output |
| --- | --------------------------------------------------------- | --------------- |
| 1   | `0 / /`                                                   | `0`             |
| 2   | `1 / 900 / 1000`                                          | `1`             |
| 3   | `3 / 900 1000 1100 / 930 1030 1130`                       | `1`             |
| 4   | `3 / 900 910 920 / 1000 1010 1020`                        | `3`             |
| 5   | `4 / 900 940 950 1100 / 910 1200 1120 1130`               | `3`             |
| 6   | `3 / 900 1000 1100 / 1000 1100 1200`                      | `2`             |
| 7   | `4 / 800 900 1000 1100 / 850 950 1050 1150`               | `1`             |
| 8   | `5 / 900 900 900 900 900 / 1000 1010 1020 1030 1040`      | `5`             |
| 9   | `4 / 800 830 900 1000 / 900 930 1000 1100`                | `3`             |
| 10  | `5 / 1000 1010 1020 1030 1040 / 1050 1060 1070 1080 1090` | `5`             |

### Complexity Analysis

- **Time Complexity:** O(N log N), because sorting the arrival and departure arrays takes O(N log N), followed by a linear traversal.
- **Space Complexity:** O(N) for storing the arrival and departure arrays.

---

## Problem 4: Jump Game

**Difficulty:** Medium

**Topic:** Greedy Algorithms

**Tags:** Greedy, Arrays, Reachability

### Problem Statement

You are given an array of N non-negative integers.

Each element represents the maximum number of steps you can jump forward from that position.

You start at index 0.

Your task is to determine whether you can reach the last index.

You can jump any distance from 1 up to the maximum value at your current position.

For an array containing only one element, you are already at the last index.

Use the Greedy approach:

1. Maintain the farthest index that can currently be reached.
2. Traverse the array from left to right.
3. If the current index is greater than the farthest reachable index, you cannot continue.
4. Otherwise, update the farthest reachable index.
5. If the farthest reachable index becomes greater than or equal to the last index, return `YES`.

### Input Format

- The first line contains an integer N, representing the size of the array.
- The second line contains N non-negative integers representing the maximum jump length at each index.

### Output Format

Print `YES` if the last index can be reached.

Otherwise, print `NO`.

### Constraints

- 1 ≤ N ≤ 10^5
- 0 ≤ arr[i] ≤ 10^9

### Sample Input

```text
5
2 3 1 1 4
```

### Sample Output

```text
YES
```

### Explanation

Start at index 0.

- At index 0, the maximum jump is 2.
- Jump to index 1.
- At index 1, the maximum jump is 3.
- From index 1, the last index can be reached.

Therefore, the answer is `YES`.

### Hint

Maintain a variable called `farthest` to store the maximum reachable index.

For every reachable index i, update:

`farthest = max(farthest, i + arr[i])`

If i becomes greater than farthest, return `NO`.

### Test Cases

| No. | Input                 | Expected Output |
| --- | --------------------- | --------------- |
| 1   | `1 / 0`               | `YES`           |
| 2   | `1 / 5`               | `YES`           |
| 3   | `2 / 0 1`             | `NO`            |
| 4   | `2 / 1 0`             | `YES`           |
| 5   | `5 / 2 3 1 1 4`       | `YES`           |
| 6   | `5 / 3 2 1 0 4`       | `NO`            |
| 7   | `6 / 1 1 1 1 1 0`     | `YES`           |
| 8   | `6 / 2 0 0 0 0 1`     | `NO`            |
| 9   | `7 / 4 0 0 0 0 0 1`   | `NO`            |
| 10  | `8 / 2 0 2 0 1 0 1 0` | `NO`            |

### Complexity Analysis

- **Time Complexity:** O(N), because every array element is processed at most once.
- **Space Complexity:** O(1), because only the farthest reachable index is maintained.

---

## Problem 5: Gas Station

**Difficulty:** Medium

**Topic:** Greedy Algorithms

**Tags:** Greedy, Circular Array, Arrays

### Problem Statement

There are N gas stations arranged in a circular route.

You are given two arrays:

- `gas[i]`: The amount of gas available at station i.
- `cost[i]`: The amount of gas required to travel from station i to the next station.

You start with an empty tank.

Your task is to find the smallest starting station index from which you can complete the entire circular journey in the given order.

You must visit every station exactly once and return to the starting station.

If no starting station allows you to complete the journey, print `-1`.

Use the Greedy approach:

1. Calculate the total available gas and total travel cost.
2. If total gas is less than total cost, completing the journey is impossible.
3. Otherwise, start checking from station 0.
4. Maintain the current fuel balance.
5. If the fuel balance becomes negative at station i, none of the stations from the current candidate start through i can be a valid starting point.
6. Set the next station as the new candidate starting point and reset the current fuel balance.
7. Return the final candidate starting index.

If multiple starting stations are valid, return the smallest index.

### Input Format

- The first line contains an integer N, representing the number of gas stations.
- The second line contains N integers representing the gas available at each station.
- The third line contains N integers representing the travel cost from each station to the next station.

### Output Format

Print the smallest valid starting station index.

Print `-1` if completing the journey is impossible.

### Constraints

- 1 ≤ N ≤ 10^5
- 0 ≤ gas[i] ≤ 10^9
- 0 ≤ cost[i] ≤ 10^9

### Sample Input

```text
5
1 2 3 4 5
3 4 5 1 2
```

### Sample Output

```text
3
```

### Explanation

Start at station 3.

- Station 3 provides 4 units of gas. Travel to station 4 costs 1. Remaining gas = 3.
- Station 4 provides 5 units. Travel to station 0 costs 2. Remaining gas = 6.
- Station 0 provides 1 unit. Travel to station 1 costs 3. Remaining gas = 4.
- Station 1 provides 2 units. Travel to station 2 costs 4. Remaining gas = 2.
- Station 2 provides 3 units. Travel back to station 3 costs 5. Remaining gas = 0.

The entire circular journey can be completed.

Therefore, the answer is 3.

### Hint

Calculate:

`totalGas = sum(gas)`

`totalCost = sum(cost)`

If `totalGas < totalCost`, return `-1`.

Otherwise, maintain a current fuel balance and reset the candidate starting station whenever the balance becomes negative.

To guarantee the smallest valid index, process stations in increasing order and retain the first valid candidate.

### Test Cases

| No. | Input                       | Expected Output |
| --- | --------------------------- | --------------- |
| 1   | `1 / 5 / 4`                 | `0`             |
| 2   | `1 / 2 / 3`                 | `-1`            |
| 3   | `3 / 1 2 3 / 3 2 1`         | `1`             |
| 4   | `3 / 2 2 2 / 3 3 3`         | `-1`            |
| 5   | `5 / 1 2 3 4 5 / 3 4 5 1 2` | `3`             |
| 6   | `4 / 3 3 4 1 / 2 2 3 4`     | `0`             |
| 7   | `4 / 0 0 5 0 / 1 2 2 0`     | `2`             |
| 8   | `5 / 4 0 0 0 0 / 2 1 1 0 0` | `0`             |
| 9   | `4 / 1 2 3 4 / 2 2 2 4`     | `1`             |
| 10  | `5 / 2 0 3 0 0 / 1 2 2 1 1` | `-1`            |

### Complexity Analysis

- **Time Complexity:** O(N), because the gas and cost arrays are traversed a constant number of times.
- **Space Complexity:** O(1), because only a few variables are maintained.

---

## Common Mistakes

- Assuming every locally optimal choice works for every optimization problem.
- Sorting fractional knapsack items by value instead of value-to-weight ratio.
- Forgetting to handle fractional portions of the last item.
- Scheduling jobs in increasing order of profit.
- Placing a job after its deadline.
- Counting a job as completed even when no time slot is available.
- Processing a train departure before an arrival when both occur at the same time under the specified platform convention.
- Forgetting to sort arrival and departure arrays separately.
- Updating the farthest reachable index using an unreachable position in Jump Game.
- Confusing the maximum jump length with the exact jump distance.
- Forgetting that the gas station journey is circular.
- Assuming a valid starting station exists whenever total gas is greater than or equal to total cost without identifying the correct index.
- Returning a valid starting index without checking whether it is the smallest one.

## Next Level

After completing Greedy Algorithms – Medium, proceed to [Greedy Algorithms – Hard](./hard.md) to practise more complex optimization problems and advanced greedy strategies.
