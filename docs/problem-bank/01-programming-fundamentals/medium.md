# Programming Fundamentals – Medium

## Overview

Medium-level Programming Fundamentals problems focus on mathematical logic, loops, number properties, and problem-solving techniques.

These problems help improve logical thinking and the ability to convert mathematical concepts into programming solutions.

At this level, you will practice:

- Prime number checking.
- Finding GCD and LCM.
- Reversing and analyzing numbers.
- Checking special number properties.
- Generating mathematical sequences.
- Converting numbers between different number systems.
- Using loops and conditions together.

## Prerequisites

- Completed Programming Fundamentals – Easy.
- Variables and data types.
- Conditional statements.
- Loops and nested loops.
- Arithmetic and modulo operators.
- Basic mathematical concepts.
- Integer division and remainders.

## Problem List

| No. | Problem Title                   | Tags                             | Time             | Space    | Status  |
| --- | ------------------------------- | -------------------------------- | ---------------- | -------- | ------- |
| 1   | Check Whether a Number Is Prime | Mathematics, Loops               | O(√N)            | O(1)     | Pending |
| 2   | Find GCD of Two Numbers         | Mathematics, Euclidean Algorithm | O(log(min(A,B))) | O(1)     | Pending |
| 3   | Find LCM of Two Numbers         | Mathematics, GCD                 | O(log(min(A,B))) | O(1)     | Pending |
| 4   | Reverse a Number                | Mathematics, Loops               | O(D)             | O(1)     | Pending |
| 5   | Check Armstrong Number          | Mathematics, Digits              | O(D)             | O(1)     | Pending |
| 6   | Check Palindrome Number         | Mathematics, Number Manipulation | O(D)             | O(1)     | Pending |
| 7   | Find Factorial Using Iteration  | Loops, Mathematics               | O(N)             | O(1)     | Pending |
| 8   | Print Fibonacci Series          | Loops, Sequences                 | O(N)             | O(1)     | Pending |
| 9   | Count Digits in a Number        | Mathematics, Loops               | O(D)             | O(1)     | Pending |
| 10  | Convert Decimal to Binary       | Mathematics, Number Systems      | O(log N)         | O(log N) | Pending |

Here, D represents the number of digits in the given number.

---

## Problem 1: Check Whether a Number Is Prime

**Difficulty:** Medium

**Topic:** Programming Fundamentals

**Tags:** Mathematics, Loops, Prime Numbers

### Problem Statement

You are given a positive integer N.

Your task is to determine whether N is a prime number.

A prime number is a number greater than 1 that has exactly two positive divisors: 1 and itself.

Print `Prime` if the number is prime. Otherwise, print `Not Prime`.

### Input Format

A single integer N.

### Output Format

Print `Prime` if N is a prime number.

Otherwise, print `Not Prime`.

### Constraints

- 1 ≤ N ≤ 10^9

### Sample Input

```text
29
```

### Sample Output

```text
Prime
```

### Explanation

The positive divisors of 29 are 1 and 29.

Since it has exactly two positive divisors, 29 is a prime number.

### Hint

Check whether N is divisible by any integer from 2 to √N.

If a divisor is found, the number is not prime.

Remember that numbers less than 2 are not prime, although this problem's input is positive.

### Test Cases

| No. | Input        | Expected Output |
| --- | ------------ | --------------- |
| 1   | `2`          | `Prime`         |
| 2   | `3`          | `Prime`         |
| 3   | `4`          | `Not Prime`     |
| 4   | `17`         | `Prime`         |
| 5   | `25`         | `Not Prime`     |
| 6   | `97`         | `Prime`         |
| 7   | `100`        | `Not Prime`     |
| 8   | `1`          | `Not Prime`     |
| 9   | `999983`     | `Prime`         |
| 10  | `1000000000` | `Not Prime`     |

### Complexity Analysis

- **Time Complexity:** O(√N), because divisors are checked up to the square root of N.
- **Space Complexity:** O(1)

---

## Problem 2: Find GCD of Two Numbers

**Difficulty:** Medium

**Topic:** Programming Fundamentals

**Tags:** Mathematics, Euclidean Algorithm, Loops

### Problem Statement

You are given two non-negative integers A and B.

Your task is to calculate their Greatest Common Divisor (GCD).

The GCD is the largest positive integer that divides both numbers exactly.

If both numbers are zero, print 0.

### Input Format

A single line containing two non-negative integers A and B.

### Output Format

Print the GCD of A and B.

### Constraints

- 0 ≤ A, B ≤ 10^18

### Sample Input

```text
48 18
```

### Sample Output

```text
6
```

### Explanation

The common positive divisors of 48 and 18 are:

1, 2, 3, 6

The largest common divisor is 6.

Therefore, the output is 6.

### Hint

Use the Euclidean algorithm.

Repeatedly replace:

- A with B.
- B with A % B.

Continue until B becomes 0.

The remaining value of A is the GCD.

### Test Cases

| No. | Input                  | Expected Output |
| --- | ---------------------- | --------------- |
| 1   | `12 18`                | `6`             |
| 2   | `100 25`               | `25`            |
| 3   | `17 13`                | `1`             |
| 4   | `0 5`                  | `5`             |
| 5   | `5 0`                  | `5`             |
| 6   | `0 0`                  | `0`             |
| 7   | `48 18`                | `6`             |
| 8   | `270 192`              | `6`             |
| 9   | `1000000000 500000000` | `500000000`     |
| 10  | `999999999999999999 3` | `3`             |

### Complexity Analysis

- **Time Complexity:** O(log(min(A, B))) for positive inputs using the Euclidean algorithm.
- **Space Complexity:** O(1) using an iterative implementation.

---

## Problem 3: Find LCM of Two Numbers

**Difficulty:** Medium

**Topic:** Programming Fundamentals

**Tags:** Mathematics, GCD, Arithmetic

### Problem Statement

You are given two non-negative integers A and B.

Your task is to calculate their Least Common Multiple (LCM).

The LCM is the smallest positive integer that is divisible by both numbers.

If either number is zero, print 0.

### Input Format

A single line containing two non-negative integers A and B.

### Output Format

Print the LCM of A and B.

### Constraints

- 0 ≤ A, B ≤ 10^9

### Sample Input

```text
12 18
```

### Sample Output

```text
36
```

### Explanation

The multiples of 12 are:

12, 24, 36, 48, ...

The multiples of 18 are:

18, 36, 54, ...

The smallest common multiple is 36.

### Hint

First calculate the GCD using the Euclidean algorithm.

Then use the formula:

LCM(A, B) = (A / GCD(A, B)) × B

If either number is zero, return 0.

### Test Cases

| No. | Input                  | Expected Output      |
| --- | ---------------------- | -------------------- |
| 1   | `4 6`                  | `12`                 |
| 2   | `5 7`                  | `35`                 |
| 3   | `12 18`                | `36`                 |
| 4   | `10 20`                | `20`                 |
| 5   | `7 7`                  | `7`                  |
| 6   | `0 5`                  | `0`                  |
| 7   | `15 25`                | `75`                 |
| 8   | `21 6`                 | `42`                 |
| 9   | `100 125`              | `500`                |
| 10  | `999999999 1000000000` | `999999999000000000` |

### Complexity Analysis

- **Time Complexity:** O(log(min(A, B))) using the Euclidean algorithm.
- **Space Complexity:** O(1)

---

## Problem 4: Reverse a Number

**Difficulty:** Medium

**Topic:** Programming Fundamentals

**Tags:** Mathematics, Number Manipulation, Loops

### Problem Statement

You are given a non-negative integer N.

Your task is to reverse its digits and print the resulting number.

Leading zeros in the reversed result must be removed automatically.

For example, reversing 1200 gives 21.

### Input Format

A single non-negative integer N.

### Output Format

Print the reversed number.

### Constraints

- 0 ≤ N ≤ 10^18

### Sample Input

```text
12340
```

### Sample Output

```text
4321
```

### Explanation

The digits of 12340 in reverse order are:

04321

Leading zeros are removed.

Therefore, the output is 4321.

### Hint

Extract the last digit using the modulo operator (`% 10`).

Add the digit to the reversed number after multiplying the current reversed number by 10.

Remove the last digit from the original number using integer division.

### Test Cases

| No. | Input                | Expected Output      |
| --- | -------------------- | -------------------- |
| 1   | `123`                | `321`                |
| 2   | `1200`               | `21`                 |
| 3   | `7`                  | `7`                  |
| 4   | `1000`               | `1`                  |
| 5   | `98765`              | `56789`              |
| 6   | `0`                  | `0`                  |
| 7   | `1001`               | `1001`               |
| 8   | `456789`             | `987654`             |
| 9   | `900000000000000001` | `100000000000000009` |
| 10  | `123456789012345678` | `876543210987654321` |

### Complexity Analysis

- **Time Complexity:** O(D), where D is the number of digits in N.
- **Space Complexity:** O(1)

---

## Problem 5: Check Armstrong Number

**Difficulty:** Medium

**Topic:** Programming Fundamentals

**Tags:** Mathematics, Number Properties, Digits

### Problem Statement

You are given a non-negative integer N.

Your task is to determine whether N is an Armstrong number.

An Armstrong number is a number equal to the sum of its digits, where each digit is raised to the power of the total number of digits.

For example:

153 = 1³ + 5³ + 3³ = 153

Print `Armstrong` if the number satisfies this condition.

Otherwise, print `Not Armstrong`.

### Input Format

A single non-negative integer N.

### Output Format

Print `Armstrong` if N is an Armstrong number.

Otherwise, print `Not Armstrong`.

### Constraints

- 0 ≤ N ≤ 10^9

### Sample Input

```text
153
```

### Sample Output

```text
Armstrong
```

### Explanation

The number 153 contains three digits.

Calculate:

1³ + 5³ + 3³

= 1 + 125 + 27

= 153

Since the sum equals the original number, 153 is an Armstrong number.

### Hint

First count the number of digits.

Then extract each digit and raise it to the power of the total digit count.

Add all the results and compare the sum with the original number.

Treat 0 as a one-digit Armstrong number.

### Test Cases

| No. | Input        | Expected Output |
| --- | ------------ | --------------- |
| 1   | `0`          | `Armstrong`     |
| 2   | `1`          | `Armstrong`     |
| 3   | `153`        | `Armstrong`     |
| 4   | `370`        | `Armstrong`     |
| 5   | `371`        | `Armstrong`     |
| 6   | `407`        | `Armstrong`     |
| 7   | `123`        | `Not Armstrong` |
| 8   | `9474`       | `Armstrong`     |
| 9   | `9475`       | `Not Armstrong` |
| 10  | `1000000000` | `Not Armstrong` |

### Complexity Analysis

- **Time Complexity:** O(D), where D is the number of digits. Each digit is raised to a power no greater than D.
- **Space Complexity:** O(1)

---

## Problem 6: Check Palindrome Number

**Difficulty:** Medium

**Topic:** Programming Fundamentals

**Tags:** Mathematics, Number Manipulation, Loops

### Problem Statement

You are given a non-negative integer N.

Your task is to determine whether the number is a palindrome.

A palindrome number remains the same when its digits are reversed.

Print `Palindrome` if the number is a palindrome.

Otherwise, print `Not Palindrome`.

### Input Format

A single non-negative integer N.

### Output Format

Print `Palindrome` if the number is a palindrome.

Otherwise, print `Not Palindrome`.

### Constraints

- 0 ≤ N ≤ 10^18

### Sample Input

```text
121
```

### Sample Output

```text
Palindrome
```

### Explanation

Reversing 121 gives 121.

Since the reversed number is equal to the original number, it is a palindrome.

### Hint

Reverse the number using digit extraction and compare the reversed value with the original number.

Remember to store the original number before modifying it.

### Test Cases

| No. | Input               | Expected Output  |
| --- | ------------------- | ---------------- |
| 1   | `121`               | `Palindrome`     |
| 2   | `123`               | `Not Palindrome` |
| 3   | `0`                 | `Palindrome`     |
| 4   | `7`                 | `Palindrome`     |
| 5   | `1221`              | `Palindrome`     |
| 6   | `12321`             | `Palindrome`     |
| 7   | `1001`              | `Palindrome`     |
| 8   | `120`               | `Not Palindrome` |
| 9   | `987654321`         | `Not Palindrome` |
| 10  | `12345678987654321` | `Palindrome`     |

### Complexity Analysis

- **Time Complexity:** O(D), where D is the number of digits.
- **Space Complexity:** O(1)

---

## Problem 7: Find Factorial Using Iteration

**Difficulty:** Medium

**Topic:** Programming Fundamentals

**Tags:** Loops, Mathematics, Factorial

### Problem Statement

You are given a non-negative integer N.

Your task is to calculate its factorial using iteration.

The factorial of N is the product of all positive integers from 1 to N.

It is represented as N!.

By definition:

0! = 1

### Input Format

A single non-negative integer N.

### Output Format

Print the factorial of N.

### Constraints

- 0 ≤ N ≤ 20
- Use a 64-bit integer to store the result.

### Sample Input

```text
5
```

### Sample Output

```text
120
```

### Explanation

5! = 5 × 4 × 3 × 2 × 1

= 120

Therefore, the output is 120.

### Hint

Initialize a variable with 1.

Use a loop from 1 to N and multiply the variable by the current loop value.

For N = 0, the result must remain 1.

### Test Cases

| No. | Input | Expected Output       |
| --- | ----- | --------------------- |
| 1   | `0`   | `1`                   |
| 2   | `1`   | `1`                   |
| 3   | `2`   | `2`                   |
| 4   | `3`   | `6`                   |
| 5   | `5`   | `120`                 |
| 6   | `7`   | `5040`                |
| 7   | `10`  | `3628800`             |
| 8   | `12`  | `479001600`           |
| 9   | `15`  | `1307674368000`       |
| 10  | `20`  | `2432902008176640000` |

### Complexity Analysis

- **Time Complexity:** O(N), because the loop executes N times.
- **Space Complexity:** O(1)

---

## Problem 8: Print Fibonacci Series

**Difficulty:** Medium

**Topic:** Programming Fundamentals

**Tags:** Loops, Mathematics, Number Sequences

### Problem Statement

You are given an integer N.

Your task is to print the first N terms of the Fibonacci sequence.

The Fibonacci sequence starts with:

0, 1

Every next term is the sum of the previous two terms.

For example:

0, 1, 1, 2, 3, 5, 8, 13, ...

### Input Format

A single non-negative integer N representing the number of terms.

### Output Format

Print the first N Fibonacci terms in a single line separated by spaces.

If N is 0, print an empty line.

### Constraints

- 0 ≤ N ≤ 93
- The sequence starts with 0 and 1.
- Use a 64-bit integer for the terms.

### Sample Input

```text
7
```

### Sample Output

```text
0 1 1 2 3 5 8
```

### Explanation

The first seven Fibonacci terms are:

0, 1, 1, 2, 3, 5, 8

Each term after the first two is obtained by adding the previous two terms.

### Hint

Initialize two variables:

- First = 0
- Second = 1

Print the first two terms when required.

Then repeatedly calculate the next term as their sum and update both variables.

### Test Cases

| No. | Input | Expected Output                                                   |
| --- | ----- | ----------------------------------------------------------------- |
| 1   | `0`   | Empty line                                                        |
| 2   | `1`   | `0`                                                               |
| 3   | `2`   | `0 1`                                                             |
| 4   | `3`   | `0 1 1`                                                           |
| 5   | `5`   | `0 1 1 2 3`                                                       |
| 6   | `8`   | `0 1 1 2 3 5 8 13`                                                |
| 7   | `10`  | `0 1 1 2 3 5 8 13 21 34`                                          |
| 8   | `12`  | `0 1 1 2 3 5 8 13 21 34 55 89`                                    |
| 9   | `15`  | `0 1 1 2 3 5 8 13 21 34 55 89 144 233 377`                        |
| 10  | `20`  | `0 1 1 2 3 5 8 13 21 34 55 89 144 233 377 610 987 1597 2584 4181` |

### Complexity Analysis

- **Time Complexity:** O(N), because each term is calculated once.
- **Space Complexity:** O(1), because only two previous terms are stored.

---

## Problem 9: Count Digits in a Number

**Difficulty:** Medium

**Topic:** Programming Fundamentals

**Tags:** Mathematics, Loops, Number Manipulation

### Problem Statement

You are given an integer N.

Your task is to count the total number of digits in the number.

The sign of a negative number is not counted as a digit.

For example:

- 12345 contains 5 digits.
- -789 contains 3 digits.
- 0 contains 1 digit.

### Input Format

A single integer N.

### Output Format

Print the total number of digits in N.

### Constraints

- -10^18 ≤ N ≤ 10^18

### Sample Input

```text
-12345
```

### Sample Output

```text
5
```

### Explanation

The absolute value of the given number is 12345.

It contains five digits.

Therefore, the output is 5.

### Hint

Repeatedly divide the number by 10 and count the number of divisions.

Handle zero separately because it contains one digit.

Be careful when converting a negative number to its absolute value if using a fixed-width integer type.

### Test Cases

| No. | Input                  | Expected Output |
| --- | ---------------------- | --------------- |
| 1   | `0`                    | `1`             |
| 2   | `5`                    | `1`             |
| 3   | `123`                  | `3`             |
| 4   | `-789`                 | `3`             |
| 5   | `1000`                 | `4`             |
| 6   | `-10000`               | `5`             |
| 7   | `987654321`            | `9`             |
| 8   | `1000000000000000000`  | `19`            |
| 9   | `-1000000000000000000` | `19`            |
| 10  | `999999999999999999`   | `18`            |

### Complexity Analysis

- **Time Complexity:** O(D), where D is the number of digits.
- **Space Complexity:** O(1)

---

## Problem 10: Convert Decimal to Binary

**Difficulty:** Medium

**Topic:** Programming Fundamentals

**Tags:** Mathematics, Number Systems, Loops

### Problem Statement

You are given a non-negative decimal integer N.

Your task is to convert it into its binary representation.

Binary is a number system that uses only two digits:

0 and 1.

The binary representation must not contain unnecessary leading zeros.

For example:

- Decimal 10 = Binary 1010
- Decimal 5 = Binary 101

### Input Format

A single non-negative integer N.

### Output Format

Print the binary representation of N as a sequence of digits.

For N = 0, print 0.

### Constraints

- 0 ≤ N ≤ 10^9

### Sample Input

```text
10
```

### Sample Output

```text
1010
```

### Explanation

Repeatedly divide 10 by 2 and collect the remainders:

| Division | Quotient | Remainder |
| -------- | -------: | --------: |
| 10 / 2   |        5 |         0 |
| 5 / 2    |        2 |         1 |
| 2 / 2    |        1 |         0 |
| 1 / 2    |        0 |         1 |

Read the remainders from bottom to top.

The binary representation is 1010.

### Hint

Repeatedly divide the decimal number by 2.

Store each remainder.

Reverse the collected remainders to obtain the binary representation.

Handle zero separately.

### Test Cases

| No. | Input        | Expected Output                  |
| --- | ------------ | -------------------------------- |
| 1   | `0`          | `0`                              |
| 2   | `1`          | `1`                              |
| 3   | `2`          | `10`                             |
| 4   | `5`          | `101`                            |
| 5   | `8`          | `1000`                           |
| 6   | `10`         | `1010`                           |
| 7   | `15`         | `1111`                           |
| 8   | `16`         | `10000`                          |
| 9   | `100`        | `1100100`                        |
| 10  | `1000000000` | `111011100110101100101000000000` |

### Complexity Analysis

- **Time Complexity:** O(log N), because the number is divided by 2 in every iteration.
- **Space Complexity:** O(log N) for storing the binary digits.

---

## Common Mistakes

- Treating 1 as a prime number.
- Checking all numbers up to N instead of stopping at √N.
- Forgetting special cases such as GCD(0, 0).
- Dividing before multiplying while calculating LCM without considering overflow.
- Losing digits while reversing a number.
- Forgetting that leading zeros disappear in a reversed number.
- Using the wrong power while checking Armstrong numbers.
- Not treating zero as an Armstrong number.
- Modifying the original number before saving it for palindrome checking.
- Forgetting that 0! equals 1.
- Printing an incorrect number of Fibonacci terms.
- Counting the negative sign as a digit.
- Forgetting to reverse the collected remainders when converting decimal to binary.
- Using a data type that cannot store large results.

## Next Level

After completing Programming Fundamentals – Medium, proceed to [Programming Fundamentals – Hard](./hard.md) to practice advanced mathematical logic, number theory, prime generation, and efficient algorithms.
