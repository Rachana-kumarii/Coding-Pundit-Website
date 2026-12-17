# Greedy Algorithms – Easy

## Overview

Easy-level Greedy problems introduce the idea of making the best possible choice at each step without reconsidering previous decisions.

These problems help develop an understanding of:

- Greedy Choice
- Sorting-Based Greedy Algorithms
- Activity Selection
- Resource Allocation
- Minimum Change
- Maximizing Profit or Value

Greedy algorithms are useful when a locally optimal choice can lead to a globally optimal solution.

## Prerequisites

- Arrays
- Sorting
- Loops and conditionals
- Basic mathematics
- Functions
- Basic understanding of time and space complexity

## Common Convention

- Array elements are indexed from 0.
- Unless stated otherwise, all inputs are valid.
- In test case notation, `/` separates consecutive input lines.
- Semicolons in expected output separate consecutive output lines.
- Each problem defines its own sorting and tie-breaking rules.

## Problem List

| No. | Problem Title              | Tags                          | Time                 | Space    | Status  |
| --- | -------------------------- | ----------------------------- | -------------------- | -------- | ------- |
| 1   | Activity Selection Problem | Greedy, Sorting, Intervals    | O(N log N)           | O(N)     | Pending |
| 2   | Assign Cookies             | Greedy, Sorting, Two Pointers | O(N log N + M log M) | O(N + M) | Pending |
| 3   | Lemonade Change            | Greedy, Arrays                | O(N)                 | O(1)     | Pending |
| 4   | Minimum Coins Using Greedy | Greedy, Mathematics           | O(N)                 | O(1)     | Pending |
| 5   | Maximum Units on a Truck   | Greedy, Sorting               | O(N log N)           | O(N)     | Pending |

---

## Problem 1: Activity Selection Problem

**Difficulty:** Easy

**Topic:** Greedy Algorithms

**Tags:** Greedy, Sorting, Intervals

### Problem Statement

You are given N activities. Each activity has a starting time and a finishing time.

Only one activity can be performed at a time.

Your task is to select the maximum number of activities that can be completed without overlapping.

An activity can be selected if its starting time is greater than or equal to the finishing time of the previously selected activity.

Use the Greedy approach:

1. Sort activities by increasing finishing time.
2. If finishing times are equal, sort by increasing starting time.
3. If both times are equal, use the original input order.
4. Select the first activity.
5. Continue selecting an activity whenever its starting time is greater than or equal to the finishing time of the last selected activity.

### Input Format

- The first line contains an integer N, representing the number of activities.
- The next N lines contain two integers start and finish, representing the starting and finishing times of each activity.

### Output Format

Print one integer representing the maximum number of non-overlapping activities that can be selected.

### Constraints

- 0 ≤ N ≤ 10^5
- 0 ≤ start < finish ≤ 10^9

### Sample Input

```text
6
1 3
2 5
4 6
6 7
5 8
8 9
```

### Sample Output

```text
4
```

### Explanation

Sort the activities by finishing time:

- (1, 3)
- (2, 5)
- (4, 6)
- (6, 7)
- (5, 8)
- (8, 9)

Select the following activities:

- (1, 3)
- (4, 6)
- (6, 7)
- (8, 9)

The maximum number of non-overlapping activities is 4.

### Hint

Sort activities according to their finishing times.

Always choose the activity that finishes earliest among the remaining compatible activities. This leaves the maximum possible time for future activities.

### Test Cases

| No. | Input                                    | Expected Output |
| --- | ---------------------------------------- | --------------- |
| 1   | `0`                                      | `0`             |
| 2   | `1 / 1 5`                                | `1`             |
| 3   | `3 / 1 2 / 2 3 / 3 4`                    | `3`             |
| 4   | `4 / 1 4 / 2 5 / 3 6 / 4 7`              | `2`             |
| 5   | `5 / 1 3 / 2 4 / 3 5 / 4 6 / 5 7`        | `3`             |
| 6   | `4 / 1 5 / 2 3 / 3 4 / 5 7`              | `3`             |
| 7   | `5 / 1 10 / 2 3 / 3 4 / 4 5 / 5 6`       | `4`             |
| 8   | `4 / 1 2 / 1 3 / 1 4 / 1 5`              | `1`             |
| 9   | `5 / 1 3 / 1 3 / 3 5 / 5 7 / 2 6`        | `3`             |
| 10  | `6 / 0 2 / 2 4 / 4 6 / 6 8 / 8 10 / 1 9` | `5`             |

### Complexity Analysis

- **Time Complexity:** O(N log N), because sorting the activities takes O(N log N), followed by one linear traversal.
- **Space Complexity:** O(N) for storing the activities.

---

## Problem 2: Assign Cookies

**Difficulty:** Easy

**Topic:** Greedy Algorithms

**Tags:** Greedy, Sorting, Two Pointers

### Problem Statement

You are given N children and M cookies.

Each child has a greed factor, which represents the minimum cookie size required to satisfy that child.

Each cookie has a size.

A child can be satisfied only if the size of the assigned cookie is greater than or equal to the child's greed factor.

Each child can receive at most one cookie, and each cookie can be assigned to at most one child.

Your task is to maximize the number of satisfied children.

Use the Greedy approach:

1. Sort the greed factors in increasing order.
2. Sort the cookie sizes in increasing order.
3. Try to satisfy the child with the smallest greed factor using the smallest available suitable cookie.
4. Move to the next child and cookie after a successful assignment.
5. If a cookie is too small, discard it and try the next cookie.

### Input Format

- The first line contains two integers N and M.
- The second line contains N integers representing the greed factors of the children.
- The third line contains M integers representing the cookie sizes.

If N or M is 0, the corresponding array is empty.

### Output Format

Print one integer representing the maximum number of satisfied children.

### Constraints

- 0 ≤ N, M ≤ 10^5
- 1 ≤ greed[i] ≤ 10^9
- 1 ≤ cookie[i] ≤ 10^9

### Sample Input

```text
4 3
1 2 3 4
1 1 3
```

### Sample Output

```text
2
```

### Explanation

The greed factors are:

`[1, 2, 3, 4]`

The cookie sizes are:

`[1, 1, 3]`

Assign the cookies as follows:

- Child with greed 1 receives cookie 1.
- Child with greed 2 cannot receive the remaining cookie 1.
- Child with greed 2 receives cookie 3.

Two children are satisfied.

Therefore, the answer is 2.

### Hint

Sort both arrays and use two pointers.

If the current cookie can satisfy the current child, assign it and move both pointers.

Otherwise, move only the cookie pointer.

### Test Cases

| No. | Input                           | Expected Output |
| --- | ------------------------------- | --------------- |
| 1   | `0 0 / /`                       | `0`             |
| 2   | `3 0 / 1 2 3 /`                 | `0`             |
| 3   | `0 3 / / 1 2 3`                 | `0`             |
| 4   | `3 3 / 1 2 3 / 1 2 3`           | `3`             |
| 5   | `3 2 / 2 3 4 / 1 2`             | `1`             |
| 6   | `4 4 / 1 1 2 2 / 1 1 2 2`       | `4`             |
| 7   | `4 3 / 2 3 4 5 / 1 1 1`         | `0`             |
| 8   | `5 4 / 1 2 3 4 5 / 2 3 4 5`     | `4`             |
| 9   | `5 5 / 5 4 3 2 1 / 1 2 3 4 5`   | `5`             |
| 10  | `6 5 / 1 2 2 3 4 5 / 2 2 3 3 6` | `5`             |

### Complexity Analysis

- **Time Complexity:** O(N log N + M log M), because both arrays are sorted before the two-pointer traversal.
- **Space Complexity:** O(N + M) for storing the two arrays, excluding sorting implementation overhead.

---

## Problem 3: Lemonade Change

**Difficulty:** Easy

**Topic:** Greedy Algorithms

**Tags:** Greedy, Arrays, Simulation

### Problem Statement

You are running a lemonade stand where each lemonade costs 5 units.

Customers stand in a queue and each customer pays using one of the following denominations:

- 5
- 10
- 20

Initially, you have no change.

For each customer:

- If the customer pays 5, accept the payment.
- If the customer pays 10, return 5 as change.
- If the customer pays 20, return 15 as change using either one 10 and one 5, or three 5s.

You must provide the correct change to every customer.

Your task is to determine whether you can successfully serve all customers in the given order.

Use the Greedy approach:

- Prefer giving one 10 and one 5 as change for a 20-unit payment.
- If no 10-unit note is available, use three 5-unit notes.

### Input Format

- The first line contains an integer N, representing the number of customers.
- The second line contains N integers representing the bills paid by the customers.

If N is 0, the second line is empty.

### Output Format

Print `YES` if every customer can receive the correct change.

Otherwise, print `NO`.

### Constraints

- 0 ≤ N ≤ 10^5
- Each bill is one of 5, 10, or 20.

### Sample Input

```text
5
5 5 5 10 20
```

### Sample Output

```text
YES
```

### Explanation

Process each customer:

1. Customer pays 5. Keep one 5-unit note.
2. Customer pays 5. Keep two 5-unit notes.
3. Customer pays 5. Keep three 5-unit notes.
4. Customer pays 10. Return one 5-unit note.
5. Customer pays 20. Return one 10-unit note and one 5-unit note.

Every customer receives the correct change.

Therefore, the answer is `YES`.

### Hint

Maintain two counters:

- Count of 5-unit notes.
- Count of 10-unit notes.

For a 20-unit payment, use a 10 and a 5 whenever possible. Otherwise, use three 5-unit notes.

If neither option is possible, print `NO`.

### Test Cases

| No. | Input                  | Expected Output |
| --- | ---------------------- | --------------- |
| 1   | `0 /`                  | `YES`           |
| 2   | `1 / 5`                | `YES`           |
| 3   | `1 / 10`               | `NO`            |
| 4   | `1 / 20`               | `NO`            |
| 5   | `3 / 5 5 5`            | `YES`           |
| 6   | `4 / 5 5 10 20`        | `YES`           |
| 7   | `4 / 5 10 10 20`       | `NO`            |
| 8   | `5 / 5 5 10 10 20`     | `NO`            |
| 9   | `6 / 5 5 5 10 20 20`   | `NO`            |
| 10  | `7 / 5 5 5 5 10 20 20` | `YES`           |

### Complexity Analysis

- **Time Complexity:** O(N), because each customer's payment is processed exactly once.
- **Space Complexity:** O(1), because only two counters are maintained.

---

## Problem 4: Minimum Coins Using Greedy

**Difficulty:** Easy

**Topic:** Greedy Algorithms

**Tags:** Greedy, Mathematics, Coin Change

### Problem Statement

You are given an amount A.

Find the minimum number of coins required to make exactly that amount using the following fixed Indian currency denominations:

`[1, 2, 5, 10, 20, 50, 100, 500, 2000]`

You can use an unlimited number of coins of each denomination.

Use the Greedy approach:

1. Start with the largest denomination.
2. Take as many coins of that denomination as possible without exceeding the remaining amount.
3. Move to the next smaller denomination.
4. Continue until the remaining amount becomes 0.

For this specified denomination system, the greedy method gives a minimum-coin solution.

### Input Format

The first line contains an integer A, representing the amount.

### Output Format

- Print the minimum number of coins required.
- Print the number of coins used for each denomination in decreasing order, in a second line.

The denomination order in the second line must be:

`2000 500 100 50 20 10 5 2 1`

### Constraints

- 0 ≤ A ≤ 10^9

### Sample Input

```text
2758
```

### Sample Output

```text
7
1 1 2 1 0 0 1 1 0
```

### Explanation

The amount is 2758.

Using the largest denominations:

- One 2000 coin.
- One 500 coin.
- Two 100 coins.
- One 50 coin.
- One 5 coin.
- One 2 coin.

Total:

`2000 + 500 + 100 + 100 + 50 + 5 + 2 = 2757`

This leaves 1 remaining, so one 1 coin is also required.

The correct minimum-coin combination is:

- One 2000 coin.
- One 500 coin.
- Two 100 coins.
- One 50 coin.
- One 5 coin.
- One 2 coin.
- One 1 coin.

Total:

`2000 + 500 + 200 + 50 + 5 + 2 + 1 = 2758`

Therefore, the minimum number of coins is 8.

### Hint

Use integer division to calculate how many coins of each denomination can be taken.

For each denomination:

`count = amount / denomination`

Then update:

`amount = amount % denomination`

Add the count to the total number of coins.

### Test Cases

| No. | Input  | Expected Output         |
| --- | ------ | ----------------------- |
| 1   | `0`    | `0 / 0 0 0 0 0 0 0 0 0` |
| 2   | `1`    | `1 / 0 0 0 0 0 0 0 0 1` |
| 3   | `2`    | `1 / 0 0 0 0 0 0 0 1 0` |
| 4   | `5`    | `1 / 0 0 0 0 0 0 1 0 0` |
| 5   | `18`   | `4 / 0 0 0 0 0 1 1 1 1` |
| 6   | `50`   | `1 / 0 0 0 1 0 0 0 0 0` |
| 7   | `99`   | `8 / 0 0 0 1 2 0 1 2 0` |
| 8   | `125`  | `3 / 0 0 1 0 1 0 1 0 0` |
| 9   | `1000` | `1 / 0 2 0 0 0 0 0 0 0` |
| 10  | `2758` | `8 / 1 1 2 1 0 0 1 1 1` |

### Complexity Analysis

- **Time Complexity:** O(1), because the number of fixed denominations is constant.
- **Space Complexity:** O(1), because only a fixed number of counters is maintained.

---

## Problem 5: Maximum Units on a Truck

**Difficulty:** Easy

**Topic:** Greedy Algorithms

**Tags:** Greedy, Sorting, Optimization

### Problem Statement

You are given N types of boxes.

Each box type has:

- A number of available boxes.
- A number of units contained in each box.

You are also given an integer truckSize, representing the maximum number of boxes that can be loaded onto the truck.

Your task is to maximize the total number of units loaded onto the truck.

You can select boxes from different types, but the total number of boxes cannot exceed truckSize.

Use the Greedy approach:

1. Sort box types by decreasing units per box.
2. If two types have equal units per box, process the type appearing earlier in the input first.
3. Load as many boxes as possible from the current type.
4. Continue until the truck is full or no boxes remain.

### Input Format

- The first line contains two integers N and truckSize.
- The next N lines contain two integers boxes and units, representing the number of available boxes and units per box for each type.

### Output Format

Print one integer representing the maximum total number of units that can be loaded onto the truck.

### Constraints

- 0 ≤ N ≤ 10^5
- 0 ≤ truckSize ≤ 10^9
- 0 ≤ boxes ≤ 10^9
- 0 ≤ units ≤ 10^4
- The total number of units fits in a signed 64-bit integer.

### Sample Input

```text
3 4
1 3
2 2
3 1
```

### Sample Output

```text
8
```

### Explanation

The truck can carry 4 boxes.

Sort the box types by units per box:

- Type 1: 1 box with 3 units.
- Type 2: 2 boxes with 2 units each.
- Type 3: 3 boxes with 1 unit each.

Load:

- One box from Type 1 = 3 units.
- Two boxes from Type 2 = 4 units.
- One box from Type 3 = 1 unit.

Total units:

`3 + 4 + 1 = 8`

Therefore, the maximum number of units is 8.

### Hint

Sort the box types by decreasing units per box.

For every type, take:

`take = min(available boxes, remaining truck capacity)`

Add:

`take × units per box`

Stop when the truck is full.

### Test Cases

| No. | Input                           | Expected Output |
| --- | ------------------------------- | --------------- |
| 1   | `0 5`                           | `0`             |
| 2   | `1 0 / 5 10`                    | `0`             |
| 3   | `1 3 / 5 4`                     | `12`            |
| 4   | `2 3 / 2 5 / 3 2`               | `12`            |
| 5   | `3 4 / 1 3 / 2 2 / 3 1`         | `8`             |
| 6   | `3 10 / 2 5 / 3 4 / 1 3`        | `25`            |
| 7   | `3 2 / 5 1 / 5 10 / 5 100`      | `200`           |
| 8   | `4 5 / 1 10 / 1 10 / 2 5 / 3 1` | `35`            |
| 9   | `3 100 / 2 7 / 3 4 / 5 1`       | `31`            |
| 10  | `3 4 / 0 100 / 2 0 / 5 3`       | `6`             |

### Complexity Analysis

- **Time Complexity:** O(N log N), because sorting the box types takes O(N log N), followed by a linear traversal.
- **Space Complexity:** O(N) for storing the box types.

---

## Common Mistakes

- Assuming every problem can be solved using a Greedy approach.
- Sorting activities by starting time instead of finishing time.
- Forgetting that an activity can start exactly when the previous activity finishes.
- Assigning a cookie smaller than a child's greed factor.
- Assigning the same cookie to multiple children.
- Forgetting to maintain the available change while processing customers.
- Giving three 5-unit notes when a 10-unit and a 5-unit note are available.
- Assuming the Greedy coin strategy works for every possible coin denomination system.
- Sorting box types in increasing rather than decreasing order of units per box.
- Loading more boxes than the remaining truck capacity.
- Using a 32-bit integer when the total value can exceed its range.

## Next Level

After completing Greedy Algorithms – Easy, proceed to [Greedy Algorithms – Medium](./medium.md) to practise interval scheduling, optimization, and advanced greedy strategies.
