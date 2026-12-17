# Recursion – Easy

## Overview

Easy recursion problems introduce the concept of solving a problem by calling the same function repeatedly with smaller inputs.

You will learn how to define a base case, reduce a problem into smaller subproblems, and return results from recursive calls.

## Prerequisites

- Completed the Easy [Arrays](../02-arrays/easy.md) problems
- Variables, loops and conditional statements
- Functions and function calls
- Basic understanding of mathematical operations

## Problem List

| No. | Problem Title                       | Tags                   | Time     | Space    | Status |
| --- | ----------------------------------- | ---------------------- | -------- | -------- | ------ |
| 001 | Sum of First N Natural Numbers      | recursion, mathematics | O(N)     | O(N)     | Draft  |
| 002 | Count Digits Using Recursion        | recursion, mathematics | O(log N) | O(log N) | Draft  |
| 003 | Reverse a Number Using Recursion    | recursion, mathematics | O(log N) | O(log N) | Draft  |
| 004 | Check if a Number is a Power of Two | recursion, mathematics | O(log N) | O(log N) | Draft  |

---

## Problem 1: Sum of First N Natural Numbers

**Difficulty:** Easy  
**Topic:** Recursion  
**Tags:** recursion, mathematics

### Problem Statement

Given a non-negative integer N, calculate the sum of the first N natural numbers using recursion.

The sum is calculated as:

1 + 2 + 3 + ... + N

You must solve the problem using a recursive function instead of a loop.

### Input Format

- The first line contains an integer N.

### Output Format

Print the sum of the first N natural numbers.

### Constraints

- 0 ≤ N ≤ 10000

### Sample Input

```text
5
```

### Sample Output

```text
15
```

### Explanation

The sum of the first five natural numbers is:

1 + 2 + 3 + 4 + 5 = 15.

The recursive function can calculate the result using:

Sum(N) = N + Sum(N - 1)

The base case is Sum(0) = 0.

### Hint

Define a recursive function that adds N to the sum of the first N - 1 natural numbers.

Stop the recursion when N becomes 0.

### Test Cases

| #   | Type               | Input   | Expected Output |
| --- | ------------------ | ------- | --------------- |
| 1   | Sample             | `5`     | `15`            |
| 2   | Edge: zero         | `0`     | `0`             |
| 3   | Edge: one          | `1`     | `1`             |
| 4   | Small number       | `3`     | `6`             |
| 5   | Even number        | `10`    | `55`            |
| 6   | Odd number         | `7`     | `28`            |
| 7   | Medium value       | `20`    | `210`           |
| 8   | Larger value       | `50`    | `1275`          |
| 9   | Boundary value     | `100`   | `5050`          |
| 10  | Maximum constraint | `10000` | `50005000`      |

**Time Complexity:** O(N) – The function makes one recursive call for each value from N to 0.  
**Space Complexity:** O(N) – Recursive calls require stack space.

---

## Problem 2: Count Digits Using Recursion

**Difficulty:** Easy  
**Topic:** Recursion  
**Tags:** recursion, mathematics

### Problem Statement

Given a non-negative integer N, count the total number of digits in the number using recursion.

You must not convert the number into a string or use a loop.

Consider the number 0 as having exactly one digit.

### Input Format

- The first line contains a non-negative integer N.

### Output Format

Print the total number of digits in N.

### Constraints

- 0 ≤ N ≤ 10^18

### Sample Input

```text
12345
```

### Sample Output

```text
5
```

### Explanation

The number 12345 contains five digits.

Using recursion, divide the number by 10 repeatedly until it becomes 0.

The base case handles a number smaller than 10.

### Hint

Create a recursive function that returns 1 when N is smaller than 10.

Otherwise, return 1 plus the number of digits in N divided by 10.

Remember to handle N = 0 separately.

### Test Cases

| #   | Type               | Input                 | Expected Output |
| --- | ------------------ | --------------------- | --------------- |
| 1   | Sample             | `12345`               | `5`             |
| 2   | Edge: zero         | `0`                   | `1`             |
| 3   | Single digit       | `7`                   | `1`             |
| 4   | Two digits         | `45`                  | `2`             |
| 5   | Three digits       | `123`                 | `3`             |
| 6   | Repeated digits    | `777777`              | `6`             |
| 7   | Trailing zeros     | `12000`               | `5`             |
| 8   | Power of ten       | `100000`              | `6`             |
| 9   | Large number       | `123456789012`        | `12`            |
| 10  | Maximum constraint | `1000000000000000000` | `19`            |

**Time Complexity:** O(log N) – The number is divided by 10 in each recursive call.  
**Space Complexity:** O(log N) – Recursive calls require stack space.

---

## Problem 3: Reverse a Number Using Recursion

**Difficulty:** Easy  
**Topic:** Recursion  
**Tags:** recursion, mathematics

### Problem Statement

Given a non-negative integer N, reverse its digits using recursion.

You must solve the problem without converting the number into a string or using a loop.

If the reversed number contains leading zeros, ignore those zeros when printing the result.

For example, reversing 1200 gives 21.

### Input Format

- The first line contains a non-negative integer N.

### Output Format

Print the reversed number.

### Constraints

- 0 ≤ N ≤ 10^9

### Sample Input

```text
1234
```

### Sample Output

```text
4321
```

### Explanation

The digits of 1234 are:

1, 2, 3, 4

After reversing their order, the result becomes 4321.

A recursive function can extract the last digit using N % 10 and remove it using N / 10.

### Hint

Use a helper recursive function with an additional parameter to store the reversed number.

In each recursive call:

- Extract the last digit using N % 10.
- Add it to the reversed number after multiplying the current result by 10.
- Remove the last digit using N / 10.

Stop when N becomes 0.

Handle the input 0 separately.

### Test Cases

| #   | Type               | Input        | Expected Output |
| --- | ------------------ | ------------ | --------------- |
| 1   | Sample             | `1234`       | `4321`          |
| 2   | Edge: zero         | `0`          | `0`             |
| 3   | Single digit       | `7`          | `7`             |
| 4   | Two digits         | `12`         | `21`            |
| 5   | Trailing zero      | `1200`       | `21`            |
| 6   | Repeated digits    | `5555`       | `5555`          |
| 7   | Palindromic number | `1221`       | `1221`          |
| 8   | Mixed digits       | `9087`       | `7809`          |
| 9   | Large number       | `123456789`  | `987654321`     |
| 10  | Maximum constraint | `1000000000` | `1`             |

**Time Complexity:** O(log N) – Each recursive call processes one digit.  
**Space Complexity:** O(log N) – The recursion stack stores one call per digit.

---

## Problem 4: Check if a Number is a Power of Two

**Difficulty:** Easy  
**Topic:** Recursion  
**Tags:** recursion, mathematics, bitwise-concepts

### Problem Statement

Given a non-negative integer N, determine whether it is a power of two using recursion.

A number is a power of two if it can be expressed as:

2^k

where k is a non-negative integer.

For example:

- 1 = 2^0
- 2 = 2^1
- 4 = 2^2
- 8 = 2^3

You must solve the problem using recursion instead of a loop.

### Input Format

- The first line contains a non-negative integer N.

### Output Format

Print `YES` if N is a power of two; otherwise, print `NO`.

### Constraints

- 0 ≤ N ≤ 10^18

### Sample Input

```text
16
```

### Sample Output

```text
YES
```

### Explanation

16 can be expressed as:

16 = 2 × 2 × 2 × 2 = 2^4

Therefore, 16 is a power of two.

### Hint

Use the following recursive approach:

- If N is 1, return YES.
- If N is 0 or N is odd, return NO.
- Otherwise, divide N by 2 and check recursively.

The base case N = 1 represents 2^0.

### Test Cases

| #   | Type               | Input        | Expected Output |
| --- | ------------------ | ------------ | --------------- |
| 1   | Sample             | `16`         | `YES`           |
| 2   | Edge: one          | `1`          | `YES`           |
| 3   | Edge: zero         | `0`          | `NO`            |
| 4   | Smallest power     | `2`          | `YES`           |
| 5   | Power of two       | `8`          | `YES`           |
| 6   | Not a power        | `6`          | `NO`            |
| 7   | Odd number         | `15`         | `NO`            |
| 8   | Large power        | `1024`       | `YES`           |
| 9   | Just above a power | `17`         | `NO`            |
| 10  | Large power        | `1073741824` | `YES`           |

**Time Complexity:** O(log N) – The number is divided by 2 in each recursive call.  
**Space Complexity:** O(log N) – Recursive calls require stack space.

---

## Common Mistakes

- Forgetting to define a base case, which can cause infinite recursion.
- Not reducing the problem size in every recursive call.
- Confusing the base case with the recursive case.
- Forgetting that N = 0 has one digit.
- Losing trailing-digit information while reversing a number.
- Not handling leading zeros in the reversed result.
- Forgetting that 1 is a power of two.
- Treating 0 as a power of two.
- Using loops or string conversion when the problem specifically requires recursion.
- Ignoring the recursion stack space while calculating complexity.

## Learning Outcomes

After completing these problems, learners should understand:

- How recursive functions work.
- How to identify base cases.
- How to reduce a problem into smaller subproblems.
- How to process numbers recursively.
- How recursive calls use stack memory.
- How to calculate time and space complexity of recursive algorithms.

## Next Level

Continue to [Medium](./medium.md).
