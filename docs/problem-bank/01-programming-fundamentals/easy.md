# Programming Fundamentals – Easy

## Overview

Easy-level Programming Fundamentals problems introduce the basic concepts of programming and logical thinking.

These problems help beginners understand how to write simple programs using variables, operators, conditional statements, and loops.

At this level, you will practice:

- Taking input and displaying output.
- Working with variables and data types.
- Using arithmetic and relational operators.
- Applying conditional statements.
- Using loops for repetitive tasks.
- Solving basic mathematical problems.

## Prerequisites

- Basic understanding of programming syntax.
- Variables and data types.
- Input and output statements.
- Arithmetic operators.
- Conditional statements (`if`, `else`).
- Loops (`for`, `while`).

## Problem List

| No. | Problem Title                       | Tags                           | Time | Space | Status  |
| --- | ----------------------------------- | ------------------------------ | ---- | ----- | ------- |
| 1   | Print Hello World                   | Basics, Output                 | O(1) | O(1)  | Pending |
| 2   | Add Two Numbers                     | Input/Output, Arithmetic       | O(1) | O(1)  | Pending |
| 3   | Check Even or Odd                   | Conditional Statements, Modulo | O(1) | O(1)  | Pending |
| 4   | Find the Largest of Two Numbers     | Conditional Statements         | O(1) | O(1)  | Pending |
| 5   | Check Positive, Negative or Zero    | Conditional Statements         | O(1) | O(1)  | Pending |
| 6   | Find the Largest of Three Numbers   | Conditions, Comparisons        | O(1) | O(1)  | Pending |
| 7   | Calculate Simple Interest           | Arithmetic                     | O(1) | O(1)  | Pending |
| 8   | Check Leap Year                     | Conditions, Mathematics        | O(1) | O(1)  | Pending |
| 9   | Print Multiplication Table          | Loops                          | O(1) | O(1)  | Pending |
| 10  | Find Sum of First N Natural Numbers | Loops, Mathematics             | O(N) | O(1)  | Pending |

---

## Problem 1: Print Hello World

**Difficulty:** Easy

**Topic:** Programming Fundamentals

**Tags:** Basics, Output

### Problem Statement

Write a program to print the message `Hello World` on the screen.

### Input Format

No input is required.

### Output Format

Print `Hello World` on a single line.

### Constraints

- No input is provided.

### Sample Input

```text
No input
```

### Sample Output

```text
Hello World
```

### Explanation

The program simply displays the given message using an output statement.

### Hint

Use the basic print or output statement available in your programming language.

### Test Cases

| No. | Input    | Expected Output |
| --- | -------- | --------------- |
| 1   | No input | `Hello World`   |
| 2   | No input | `Hello World`   |
| 3   | No input | `Hello World`   |
| 4   | No input | `Hello World`   |
| 5   | No input | `Hello World`   |
| 6   | No input | `Hello World`   |
| 7   | No input | `Hello World`   |
| 8   | No input | `Hello World`   |
| 9   | No input | `Hello World`   |
| 10  | No input | `Hello World`   |

### Complexity Analysis

- **Time Complexity:** O(1)
- **Space Complexity:** O(1)

---

## Problem 2: Add Two Numbers

**Difficulty:** Easy

**Topic:** Programming Fundamentals

**Tags:** Input/Output, Variables, Arithmetic

### Problem Statement

You are given two integers A and B.

Write a program to calculate and print their sum.

### Input Format

A single line containing two integers A and B.

### Output Format

Print the sum of A and B.

### Constraints

- -10^9 ≤ A, B ≤ 10^9

### Sample Input

```text
12 8
```

### Sample Output

```text
20
```

### Explanation

The sum of the two numbers is:

12 + 8 = 20

Therefore, the output is 20.

### Hint

Take two integer inputs and use the addition operator (`+`).

### Test Cases

| No. | Input           | Expected Output |
| --- | --------------- | --------------- |
| 1   | `5 3`           | `8`             |
| 2   | `10 20`         | `30`            |
| 3   | `-5 8`          | `3`             |
| 4   | `-10 -15`       | `-25`           |
| 5   | `0 0`           | `0`             |
| 6   | `100 200`       | `300`           |
| 7   | `-100 50`       | `-50`           |
| 8   | `999999999 1`   | `1000000000`    |
| 9   | `-999999999 -1` | `-1000000000`   |
| 10  | `123456 654321` | `777777`        |

### Complexity Analysis

- **Time Complexity:** O(1)
- **Space Complexity:** O(1)

---

## Problem 3: Check Even or Odd

**Difficulty:** Easy

**Topic:** Programming Fundamentals

**Tags:** Conditional Statements, Modulo Operator

### Problem Statement

You are given an integer N.

Write a program to determine whether the given number is even or odd.

A number is even if it is divisible by 2. Otherwise, it is odd.

### Input Format

A single integer N.

### Output Format

Print `Even` if the number is even.

Otherwise, print `Odd`.

### Constraints

- -10^9 ≤ N ≤ 10^9

### Sample Input

```text
17
```

### Sample Output

```text
Odd
```

### Explanation

17 is not divisible by 2 without a remainder.

Therefore, the number is odd.

### Hint

Use the modulo operator (`%`) to check the remainder when N is divided by 2.

### Test Cases

| No. | Input        | Expected Output |
| --- | ------------ | --------------- |
| 1   | `2`          | `Even`          |
| 2   | `7`          | `Odd`           |
| 3   | `0`          | `Even`          |
| 4   | `-4`         | `Even`          |
| 5   | `-9`         | `Odd`           |
| 6   | `100`        | `Even`          |
| 7   | `101`        | `Odd`           |
| 8   | `-100`       | `Even`          |
| 9   | `999999999`  | `Odd`           |
| 10  | `1000000000` | `Even`          |

### Complexity Analysis

- **Time Complexity:** O(1)
- **Space Complexity:** O(1)

---

## Problem 4: Find the Largest of Two Numbers

**Difficulty:** Easy

**Topic:** Programming Fundamentals

**Tags:** Conditional Statements, Comparisons

### Problem Statement

You are given two integers A and B.

Write a program to find and print the larger number.

If both numbers are equal, print `Equal`.

### Input Format

A single line containing two integers A and B.

### Output Format

Print the larger number.

If both numbers are equal, print `Equal`.

### Constraints

- -10^9 ≤ A, B ≤ 10^9

### Sample Input

```text
25 40
```

### Sample Output

```text
40
```

### Explanation

The first number is 25 and the second number is 40.

Since 40 is greater than 25, the output is 40.

### Hint

Use an `if-else` statement to compare the two numbers.

### Test Cases

| No. | Input                    | Expected Output |
| --- | ------------------------ | --------------- |
| 1   | `10 20`                  | `20`            |
| 2   | `50 30`                  | `50`            |
| 3   | `5 5`                    | `Equal`         |
| 4   | `-5 -2`                  | `-2`            |
| 5   | `-10 10`                 | `10`            |
| 6   | `0 -1`                   | `0`             |
| 7   | `100 200`                | `200`           |
| 8   | `-100 -200`              | `-100`          |
| 9   | `999999999 1000000000`   | `1000000000`    |
| 10  | `-1000000000 -999999999` | `-999999999`    |

### Complexity Analysis

- **Time Complexity:** O(1)
- **Space Complexity:** O(1)

---

## Problem 5: Check Positive, Negative or Zero

**Difficulty:** Easy

**Topic:** Programming Fundamentals

**Tags:** Conditional Statements, Comparisons

### Problem Statement

You are given an integer N.

Write a program to determine whether the number is positive, negative, or zero.

### Input Format

A single integer N.

### Output Format

Print:

- `Positive` if N is greater than zero.
- `Negative` if N is less than zero.
- `Zero` if N equals zero.

### Constraints

- -10^9 ≤ N ≤ 10^9

### Sample Input

```text
-15
```

### Sample Output

```text
Negative
```

### Explanation

The given number is -15.

Since it is less than zero, the output is `Negative`.

### Hint

Use `if`, `else if`, and `else` conditions to compare the number with zero.

### Test Cases

| No. | Input        | Expected Output |
| --- | ------------ | --------------- |
| 1   | `10`         | `Positive`      |
| 2   | `-10`        | `Negative`      |
| 3   | `0`          | `Zero`          |
| 4   | `1`          | `Positive`      |
| 5   | `-1`         | `Negative`      |
| 6   | `1000`       | `Positive`      |
| 7   | `-1000`      | `Negative`      |
| 8   | `999999999`  | `Positive`      |
| 9   | `-999999999` | `Negative`      |
| 10  | `0`          | `Zero`          |

### Complexity Analysis

- **Time Complexity:** O(1)
- **Space Complexity:** O(1)

---

## Problem 6: Find the Largest of Three Numbers

**Difficulty:** Easy

**Topic:** Programming Fundamentals

**Tags:** Conditional Statements, Comparisons

### Problem Statement

You are given three integers A, B, and C.

Write a program to find and print the largest among the three numbers.

If all three numbers are equal, print `Equal`.

### Input Format

A single line containing three integers A, B, and C.

### Output Format

Print the largest number.

If all three numbers are equal, print `Equal`.

### Constraints

- -10^9 ≤ A, B, C ≤ 10^9

### Sample Input

```text
10 25 15
```

### Sample Output

```text
25
```

### Explanation

The three numbers are 10, 25, and 15.

Since 25 is greater than both 10 and 15, it is the largest number.

### Hint

Compare the three numbers using conditional statements.

Handle the case where all three numbers are equal separately.

### Test Cases

| No. | Input                                | Expected Output |
| --- | ------------------------------------ | --------------- |
| 1   | `10 20 30`                           | `30`            |
| 2   | `50 20 10`                           | `50`            |
| 3   | `5 40 15`                            | `40`            |
| 4   | `7 7 7`                              | `Equal`         |
| 5   | `-5 -2 -10`                          | `-2`            |
| 6   | `0 -1 1`                             | `1`             |
| 7   | `100 100 50`                         | `100`           |
| 8   | `-100 -100 -50`                      | `-50`           |
| 9   | `999999999 1000000000 999999998`     | `1000000000`    |
| 10  | `-1000000000 -999999999 -1000000000` | `-999999999`    |

### Complexity Analysis

- **Time Complexity:** O(1)
- **Space Complexity:** O(1)

---

## Problem 7: Calculate Simple Interest

**Difficulty:** Easy

**Topic:** Programming Fundamentals

**Tags:** Arithmetic, Mathematical Formula

### Problem Statement

You are given the principal amount P, annual rate of interest R, and time T in years.

Write a program to calculate simple interest using the formula:

Simple Interest = (P × R × T) / 100

Print the result with exactly two digits after the decimal point.

### Input Format

A single line containing three numbers P, R, and T.

### Output Format

Print the calculated simple interest with exactly two digits after the decimal point.

### Constraints

- 0 ≤ P ≤ 10^6
- 0 ≤ R ≤ 100
- 0 ≤ T ≤ 100

### Sample Input

```text
1000 5 2
```

### Sample Output

```text
100.00
```

### Explanation

Using the formula:

Simple Interest = (1000 × 5 × 2) / 100

Simple Interest = 100

Therefore, the output is 100.00.

### Hint

Take the three inputs and apply the simple interest formula.

Use floating-point arithmetic to calculate the result and format it to two decimal places.

### Test Cases

| No. | Input         | Expected Output |
| --- | ------------- | --------------- |
| 1   | `1000 5 2`    | `100.00`        |
| 2   | `5000 10 1`   | `500.00`        |
| 3   | `2000 4 3`    | `240.00`        |
| 4   | `10000 7.5 2` | `1500.00`       |
| 5   | `500 0 5`     | `0.00`          |
| 6   | `1000 5 0`    | `0.00`          |
| 7   | `2500 2.5 4`  | `250.00`        |
| 8   | `15000 6 3`   | `2700.00`       |
| 9   | `100 12 5`    | `60.00`         |
| 10  | `100000 8 10` | `80000.00`      |

### Complexity Analysis

- **Time Complexity:** O(1)
- **Space Complexity:** O(1)

---

## Problem 8: Check Leap Year

**Difficulty:** Easy

**Topic:** Programming Fundamentals

**Tags:** Conditional Statements, Mathematics

### Problem Statement

You are given a year Y.

Write a program to determine whether the given year is a leap year.

A year is a leap year if:

1. It is divisible by 400, or
2. It is divisible by 4 but not divisible by 100.

Otherwise, it is not a leap year.

### Input Format

A single integer Y representing the year.

### Output Format

Print `Leap Year` if the given year is a leap year.

Otherwise, print `Not Leap Year`.

### Constraints

- 1 ≤ Y ≤ 9999

### Sample Input

```text
2024
```

### Sample Output

```text
Leap Year
```

### Explanation

2024 is divisible by 4 but not divisible by 100.

Therefore, 2024 is a leap year.

### Hint

Check divisibility using the modulo operator (`%`).

First check divisibility by 400, then check divisibility by 100 and 4.

### Test Cases

| No. | Input  | Expected Output |
| --- | ------ | --------------- |
| 1   | `2024` | `Leap Year`     |
| 2   | `2023` | `Not Leap Year` |
| 3   | `2000` | `Leap Year`     |
| 4   | `1900` | `Not Leap Year` |
| 5   | `2020` | `Leap Year`     |
| 6   | `2100` | `Not Leap Year` |
| 7   | `2400` | `Leap Year`     |
| 8   | `1996` | `Leap Year`     |
| 9   | `1800` | `Not Leap Year` |
| 10  | `1`    | `Not Leap Year` |

### Complexity Analysis

- **Time Complexity:** O(1)
- **Space Complexity:** O(1)

---

## Problem 9: Print Multiplication Table

**Difficulty:** Easy

**Topic:** Programming Fundamentals

**Tags:** Loops, Arithmetic

### Problem Statement

You are given an integer N.

Write a program to print the multiplication table of N from 1 to 10.

### Input Format

A single integer N.

### Output Format

Print 10 lines.

Each line must follow this format:

`N x i = result`

where i ranges from 1 to 10.

### Constraints

- -10^4 ≤ N ≤ 10^4

### Sample Input

```text
5
```

### Sample Output

```text
5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
5 x 4 = 20
5 x 5 = 25
5 x 6 = 30
5 x 7 = 35
5 x 8 = 40
5 x 9 = 45
5 x 10 = 50
```

### Explanation

The program multiplies 5 by every integer from 1 to 10 and prints each result on a separate line.

### Hint

Use a `for` loop that starts at 1 and ends at 10.

Multiply N by the loop variable in each iteration.

### Test Cases

| No. | Input | Expected Output                           |
| --- | ----- | ----------------------------------------- |
| 1   | `1`   | `1 x 1 = 1` through `1 x 10 = 10`         |
| 2   | `2`   | `2 x 1 = 2` through `2 x 10 = 20`         |
| 3   | `5`   | `5 x 1 = 5` through `5 x 10 = 50`         |
| 4   | `10`  | `10 x 1 = 10` through `10 x 10 = 100`     |
| 5   | `0`   | `0 x 1 = 0` through `0 x 10 = 0`          |
| 6   | `-3`  | `-3 x 1 = -3` through `-3 x 10 = -30`     |
| 7   | `7`   | `7 x 1 = 7` through `7 x 10 = 70`         |
| 8   | `12`  | `12 x 1 = 12` through `12 x 10 = 120`     |
| 9   | `100` | `100 x 1 = 100` through `100 x 10 = 1000` |
| 10  | `-10` | `-10 x 1 = -10` through `-10 x 10 = -100` |

### Complexity Analysis

- **Time Complexity:** O(1), because exactly 10 iterations are performed.
- **Space Complexity:** O(1)

---

## Problem 10: Find Sum of First N Natural Numbers

**Difficulty:** Easy

**Topic:** Programming Fundamentals

**Tags:** Loops, Mathematics, Arithmetic

### Problem Statement

You are given a non-negative integer N.

Write a program to calculate the sum of the first N natural numbers.

The first N natural numbers are:

`1, 2, 3, ..., N`

If N is 0, the sum is 0.

### Input Format

A single non-negative integer N.

### Output Format

Print the sum of the first N natural numbers.

### Constraints

- 0 ≤ N ≤ 10^9

### Sample Input

```text
5
```

### Sample Output

```text
15
```

### Explanation

The first five natural numbers are:

1, 2, 3, 4, 5

Their sum is:

1 + 2 + 3 + 4 + 5 = 15

Therefore, the output is 15.

### Hint

You can solve this problem using a loop or the mathematical formula:

Sum = N × (N + 1) / 2

Use a 64-bit integer to store the result.

### Test Cases

| No. | Input        | Expected Output      |
| --- | ------------ | -------------------- |
| 1   | `0`          | `0`                  |
| 2   | `1`          | `1`                  |
| 3   | `5`          | `15`                 |
| 4   | `10`         | `55`                 |
| 5   | `100`        | `5050`               |
| 6   | `1000`       | `500500`             |
| 7   | `10000`      | `50005000`           |
| 8   | `100000`     | `5000050000`         |
| 9   | `100000000`  | `5000000050000000`   |
| 10  | `1000000000` | `500000000500000000` |

### Complexity Analysis

- **Time Complexity:** O(N) using a loop, or O(1) using the mathematical formula.
- **Space Complexity:** O(1)

---

## Common Mistakes

- Forgetting to take input before performing calculations.
- Using incorrect data types for large numbers.
- Confusing assignment (`=`) with comparison (`==`).
- Forgetting to handle zero and negative numbers.
- Using incorrect conditions while comparing multiple numbers.
- Forgetting that years divisible by 100 are not always leap years.
- Using integer division when decimal calculations are required.
- Writing incorrect loop boundaries.
- Forgetting to initialize variables before using them.
- Not following the required output format.

## Next Level

After completing Programming Fundamentals – Easy, proceed to [Programming Fundamentals – Medium](./medium.md) to practice problems involving loops, number properties, mathematical operations, and logical conditions.
