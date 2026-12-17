# Programming Fundamentals – Hard

## Overview

Hard-level Programming Fundamentals problems focus on advanced mathematical logic, number theory, and efficient problem-solving techniques.

These problems help develop the ability to solve computational problems using optimized algorithms instead of simple brute-force approaches.

At this level, you will practice:

- Generating prime numbers efficiently.
- Finding prime factors of large numbers.
- Working with special number properties.
- Applying the Euclidean algorithm to arrays.
- Using binary exponentiation.
- Finding prime numbers at specific positions.
- Calculating digital roots.
- Working with factorial properties.

## Prerequisites

- Completed Programming Fundamentals – Easy and Medium.
- Loops and nested loops.
- Conditional statements.
- Functions.
- Arrays.
- Prime numbers and divisibility.
- GCD and LCM.
- Mathematical formulas.
- Basic understanding of algorithm optimization.
- Time and space complexity.

## Problem List

| No. | Problem Title                               | Tags                                     | Time           | Space    | Status  |
| --- | ------------------------------------------- | ---------------------------------------- | -------------- | -------- | ------- |
| 1   | Print All Prime Numbers in a Given Range    | Mathematics, Sieve of Eratosthenes       | O(R log log R) | O(R)     | Pending |
| 2   | Find Prime Factorization of a Number        | Number Theory, Prime Factors             | O(√N)          | O(log N) | Pending |
| 3   | Check Strong Number                         | Mathematics, Factorial, Digits           | O(D)           | O(1)     | Pending |
| 4   | Check Perfect Number                        | Mathematics, Divisors                    | O(√N)          | O(1)     | Pending |
| 5   | Find All Armstrong Numbers in a Range       | Mathematics, Number Properties           | O(R × D)       | O(1)     | Pending |
| 6   | Find GCD of an Array                        | Arrays, Mathematics, Euclidean Algorithm | O(N log M)     | O(1)     | Pending |
| 7   | Calculate Power Using Binary Exponentiation | Mathematics, Optimization                | O(log B)       | O(1)     | Pending |
| 8   | Find the Nth Prime Number                   | Mathematics, Sieve of Eratosthenes       | O(L log log L) | O(L)     | Pending |
| 9   | Find the Digital Root of a Number           | Mathematics, Number Properties           | O(D)           | O(1)     | Pending |
| 10  | Count Trailing Zeros in a Factorial         | Mathematics, Number Theory               | O(log N)       | O(1)     | Pending |

Here:

- D represents the number of digits.
- R represents the size of the given range.
- M represents the maximum value in the array.
- L represents the sieve limit.

---

## Problem 1: Print All Prime Numbers in a Given Range

**Difficulty:** Hard

**Topic:** Programming Fundamentals

**Tags:** Mathematics, Prime Numbers, Sieve of Eratosthenes

### Problem Statement

You are given two integers L and R representing the starting and ending values of a range.

Your task is to print all prime numbers between L and R, including both endpoints.

A prime number is a number greater than 1 that has exactly two positive divisors: 1 and itself.

Print the prime numbers in increasing order.

If the range contains no prime numbers, print `-1`.

### Input Format

A single line containing two integers L and R.

### Output Format

Print all prime numbers in the given range in increasing order, separated by spaces.

Print `-1` if no prime number exists in the range.

### Constraints

- 1 ≤ L ≤ R ≤ 10^7
- R - L ≤ 10^6

### Sample Input

```text
10 30
```

### Sample Output

```text
11 13 17 19 23 29
```

### Explanation

The prime numbers between 10 and 30 are:

11, 13, 17, 19, 23, 29.

All other numbers in the range have more than two positive divisors or are less than 2.

Therefore, these six prime numbers are printed.

### Hint

For an efficient solution, use the Sieve of Eratosthenes.

1. Create a boolean array to mark numbers as prime.
2. Initially mark all numbers greater than or equal to 2 as prime.
3. Starting from 2, mark multiples of each prime number as non-prime.
4. Continue until the square root of R.
5. Print all unmarked numbers in the given range.

### Test Cases

| No. | Input       | Expected Output       |
| --- | ----------- | --------------------- |
| 1   | `1 10`      | `2 3 5 7`             |
| 2   | `14 20`     | `17 19`               |
| 3   | `1 1`       | `-1`                  |
| 4   | `20 30`     | `23 29`               |
| 5   | `100 120`   | `101 103 107 109 113` |
| 6   | `50 50`     | `-1`                  |
| 7   | `90 110`    | `97 101 103 107 109`  |
| 8   | `2 2`       | `2`                   |
| 9   | `1000 1020` | `1009 1013 1019`      |
| 10  | `999 1030`  | `1009 1013 1019 1021` |

### Complexity Analysis

Let R be the upper limit of the range.

- **Time Complexity:** O(R log log R) using the Sieve of Eratosthenes.
- **Space Complexity:** O(R) for the sieve array.

---

## Problem 2: Find Prime Factorization of a Number

**Difficulty:** Hard

**Topic:** Programming Fundamentals

**Tags:** Mathematics, Number Theory, Prime Factors

### Problem Statement

You are given an integer N greater than 1.

Your task is to find the prime factorization of N.

Prime factorization means expressing a number as a product of its prime factors.

For example:

60 = 2² × 3¹ × 5¹

Print the prime factors in increasing order along with their respective exponents.

### Input Format

A single integer N.

### Output Format

Print each prime factor in the following format:

`prime^exponent`

Separate the factors using spaces.

Every factor must include its exponent, even when the exponent is 1.

### Constraints

- 2 ≤ N ≤ 10^12

### Sample Input

```text
360
```

### Sample Output

```text
2^3 3^2 5^1
```

### Explanation

Prime factorization of 360:

360 = 2 × 2 × 2 × 3 × 3 × 5

Therefore:

- 2 appears 3 times.
- 3 appears 2 times.
- 5 appears 1 time.

The output is `2^3 3^2 5^1`.

### Hint

1. Start checking divisibility from 2.
2. Divide N by the current number as long as it is divisible.
3. Count how many times the division succeeds.
4. Print the prime factor and its exponent.
5. Continue checking possible factors until the square root of the remaining number.
6. If the remaining number is greater than 1, it is also a prime factor with exponent 1.

### Test Cases

| No. | Input           | Expected Output          |
| --- | --------------- | ------------------------ |
| 1   | `2`             | `2^1`                    |
| 2   | `12`            | `2^2 3^1`                |
| 3   | `60`            | `2^2 3^1 5^1`            |
| 4   | `100`           | `2^2 5^2`                |
| 5   | `360`           | `2^3 3^2 5^1`            |
| 6   | `1024`          | `2^10`                   |
| 7   | `999`           | `3^3 37^1`               |
| 8   | `2310`          | `2^1 3^1 5^1 7^1 11^1`   |
| 9   | `999999`        | `3^3 7^1 11^1 13^1 37^1` |
| 10  | `1000000000000` | `2^12 5^12`              |

### Complexity Analysis

- **Time Complexity:** O(√N) for trial division.
- **Space Complexity:** O(log N) for storing the prime factors, excluding the output representation.

---

## Problem 3: Check Strong Number

**Difficulty:** Hard

**Topic:** Programming Fundamentals

**Tags:** Mathematics, Factorial, Number Properties

### Problem Statement

You are given a non-negative integer N.

Your task is to determine whether N is a Strong Number.

A Strong Number is a number whose sum of the factorials of its digits is equal to the original number.

For example:

145 = 1! + 4! + 5!

145 = 1 + 24 + 120

145 = 145

Print `Strong` if the number satisfies this condition.

Otherwise, print `Not Strong`.

### Input Format

A single non-negative integer N.

### Output Format

Print `Strong` if N is a Strong Number.

Otherwise, print `Not Strong`.

### Constraints

- 0 ≤ N ≤ 10^9

### Sample Input

```text
145
```

### Sample Output

```text
Strong
```

### Explanation

The digits of 145 are 1, 4, and 5.

Calculate their factorials:

1! = 1

4! = 24

5! = 120

Sum = 1 + 24 + 120 = 145

Since the sum equals the original number, 145 is a Strong Number.

### Hint

1. Extract each digit using the modulo operator.
2. Calculate the factorial of the digit.
3. Add the factorial to a running sum.
4. Remove the last digit using integer division.
5. Compare the final sum with the original number.

Remember that 0! = 1.

### Test Cases

| No. | Input   | Expected Output |
| --- | ------- | --------------- |
| 1   | `0`     | `Not Strong`    |
| 2   | `1`     | `Strong`        |
| 3   | `2`     | `Not Strong`    |
| 4   | `145`   | `Strong`        |
| 5   | `40585` | `Strong`        |
| 6   | `123`   | `Not Strong`    |
| 7   | `40586` | `Not Strong`    |
| 8   | `10`    | `Not Strong`    |
| 9   | `1450`  | `Not Strong`    |
| 10  | `999`   | `Not Strong`    |

### Complexity Analysis

- **Time Complexity:** O(D), where D is the number of digits, because the factorial of each digit is calculated using a fixed number of operations.
- **Space Complexity:** O(1)

---

## Problem 4: Check Perfect Number

**Difficulty:** Hard

**Topic:** Programming Fundamentals

**Tags:** Mathematics, Divisors, Number Theory

### Problem Statement

You are given a positive integer N.

Your task is to determine whether N is a Perfect Number.

A Perfect Number is a positive integer that is equal to the sum of all its positive proper divisors.

Proper divisors are the positive divisors of a number excluding the number itself.

For example:

6 = 1 + 2 + 3

Therefore, 6 is a Perfect Number.

Print `Perfect` if the number is perfect.

Otherwise, print `Not Perfect`.

### Input Format

A single positive integer N.

### Output Format

Print `Perfect` if N is a Perfect Number.

Otherwise, print `Not Perfect`.

### Constraints

- 1 ≤ N ≤ 10^12

### Sample Input

```text
28
```

### Sample Output

```text
Perfect
```

### Explanation

The proper divisors of 28 are:

1, 2, 4, 7, 14

Their sum is:

1 + 2 + 4 + 7 + 14 = 28

Therefore, 28 is a Perfect Number.

### Hint

Check possible divisors only up to the square root of N.

Whenever a divisor is found:

1. Add the divisor to the sum.
2. Add its corresponding quotient if it is different from the divisor.
3. Do not include N itself.

Finally, compare the sum with N.

### Test Cases

| No. | Input        | Expected Output |
| --- | ------------ | --------------- |
| 1   | `1`          | `Not Perfect`   |
| 2   | `6`          | `Perfect`       |
| 3   | `28`         | `Perfect`       |
| 4   | `12`         | `Not Perfect`   |
| 5   | `496`        | `Perfect`       |
| 6   | `100`        | `Not Perfect`   |
| 7   | `8128`       | `Perfect`       |
| 8   | `1000`       | `Not Perfect`   |
| 9   | `33550336`   | `Perfect`       |
| 10  | `1000000000` | `Not Perfect`   |

### Complexity Analysis

- **Time Complexity:** O(√N), because possible divisors are checked only up to the square root of N.
- **Space Complexity:** O(1)

---

## Problem 5: Find All Armstrong Numbers in a Range

**Difficulty:** Hard

**Topic:** Programming Fundamentals

**Tags:** Mathematics, Number Properties, Loops

### Problem Statement

You are given two non-negative integers L and R.

Your task is to find all Armstrong numbers in the inclusive range [L, R].

An Armstrong number is a number equal to the sum of its digits, where every digit is raised to the power of the total number of digits.

For example:

153 = 1³ + 5³ + 3³

153 = 153

Print all Armstrong numbers in increasing order.

If no Armstrong number exists in the range, print `-1`.

### Input Format

A single line containing two integers L and R.

### Output Format

Print all Armstrong numbers in the given range in increasing order, separated by spaces.

Print `-1` if no Armstrong number exists.

### Constraints

- 0 ≤ L ≤ R ≤ 100000
- R - L ≤ 100000

### Sample Input

```text
100 500
```

### Sample Output

```text
153 370 371 407
```

### Explanation

The Armstrong numbers between 100 and 500 are:

153, 370, 371, and 407.

For example:

153 = 1³ + 5³ + 3³ = 153

370 = 3³ + 7³ + 0³ = 370

Therefore, these four numbers are printed.

### Hint

For every number in the given range:

1. Count its digits.
2. Extract each digit.
3. Raise each digit to the power of the total digit count.
4. Add the results.
5. Compare the sum with the original number.

Remember that 0 is an Armstrong number.

### Test Cases

| No. | Input          | Expected Output     |
| --- | -------------- | ------------------- |
| 1   | `0 0`          | `0`                 |
| 2   | `1 9`          | `1 2 3 4 5 6 7 8 9` |
| 3   | `10 100`       | `-1`                |
| 4   | `100 500`      | `153 370 371 407`   |
| 5   | `1000 10000`   | `1634 8208 9474`    |
| 6   | `150 160`      | `153`               |
| 7   | `370 371`      | `370 371`           |
| 8   | `400 410`      | `407`               |
| 9   | `10000 50000`  | `1634 8208 9474`    |
| 10  | `50000 100000` | `54748 92727 93084` |

### Complexity Analysis

Let R - L + 1 be the number of integers in the range and D be the maximum number of digits.

- **Time Complexity:** O((R - L + 1) × D), assuming digit powers are computed with a bounded number of operations.
- **Space Complexity:** O(1)

---

## Problem 6: Find GCD of an Array

**Difficulty:** Hard

**Topic:** Programming Fundamentals

**Tags:** Arrays, Mathematics, Euclidean Algorithm

### Problem Statement

You are given an array of N non-negative integers.

Your task is to calculate the Greatest Common Divisor (GCD) of all elements in the array.

The GCD of an array is the largest non-negative integer that divides every element exactly.

If all elements are zero, print 0.

### Input Format

- The first line contains an integer N.
- The second line contains N non-negative integers.

### Output Format

Print the GCD of all elements in the array.

### Constraints

- 1 ≤ N ≤ 10^5
- 0 ≤ arr[i] ≤ 10^9

### Sample Input

```text
5
12 18 24 30 36
```

### Sample Output

```text
6
```

### Explanation

The GCD of the given elements is:

GCD(12, 18, 24, 30, 36)

= GCD(6, 24, 30, 36)

= 6

Therefore, the output is 6.

### Hint

1. Initialize the result with the first array element.
2. Calculate the GCD of the current result and the next array element.
3. Update the result.
4. Repeat until all elements have been processed.

Use the Euclidean algorithm to calculate each pairwise GCD efficiently.

### Test Cases

| No. | Input                               | Expected Output |
| --- | ----------------------------------- | --------------- |
| 1   | `1 / 10`                            | `10`            |
| 2   | `3 / 12 18 24`                      | `6`             |
| 3   | `4 / 5 10 15 20`                    | `5`             |
| 4   | `3 / 7 13 29`                       | `1`             |
| 5   | `5 / 0 0 0 0 0`                     | `0`             |
| 6   | `4 / 0 12 18 30`                    | `6`             |
| 7   | `5 / 100 200 300 400 500`           | `100`           |
| 8   | `4 / 81 27 9 3`                     | `3`             |
| 9   | `3 / 999999999 999999999 999999999` | `999999999`     |
| 10  | `5 / 48 64 80 96 112`               | `16`            |

### Complexity Analysis

Let M be the maximum array element.

- **Time Complexity:** O(N log M), because the Euclidean algorithm is applied to each array element.
- **Space Complexity:** O(1), excluding the input array.

---

## Problem 7: Calculate Power Using Binary Exponentiation

**Difficulty:** Hard

**Topic:** Programming Fundamentals

**Tags:** Mathematics, Binary Exponentiation, Optimization

### Problem Statement

You are given three integers A, B, and M.

Your task is to calculate:

(A^B) % M

where:

- A is the base.
- B is a non-negative exponent.
- M is a positive modulo value.

The result must be calculated efficiently using binary exponentiation.

For negative values of A, use the standard non-negative remainder between 0 and M-1.

### Input Format

A single line containing three integers A, B, and M.

### Output Format

Print the value of (A^B) % M.

### Constraints

- -10^9 ≤ A ≤ 10^9
- 0 ≤ B ≤ 10^18
- 1 ≤ M ≤ 10^9

### Sample Input

```text
2 10 1000
```

### Sample Output

```text
24
```

### Explanation

Calculate:

2^10 = 1024

Now take the modulo:

1024 % 1000 = 24

Therefore, the output is 24.

### Hint

Use binary exponentiation to avoid multiplying A by itself B times.

1. Initialize the result as 1 % M.
2. Reduce the base modulo M.
3. If the exponent is odd, multiply the result by the base and take modulo M.
4. Square the base and take modulo M.
5. Divide the exponent by 2.
6. Repeat until the exponent becomes zero.

Use a sufficiently wide integer type for intermediate multiplication.

### Test Cases

| No. | Input                    | Expected Output |
| --- | ------------------------ | --------------- |
| 1   | `2 10 1000`              | `24`            |
| 2   | `3 4 5`                  | `1`             |
| 3   | `10 0 7`                 | `1`             |
| 4   | `-2 3 5`                 | `2`             |
| 5   | `7 2 1`                  | `0`             |
| 6   | `2 100 1000000007`       | `976371285`     |
| 7   | `5 3 13`                 | `8`             |
| 8   | `-3 2 11`                | `9`             |
| 9   | `0 100 17`               | `0`             |
| 10  | `999999999 2 1000000000` | `1`             |

### Complexity Analysis

- **Time Complexity:** O(log B), because the exponent is divided by 2 in every iteration.
- **Space Complexity:** O(1) using an iterative implementation.

---

## Problem 8: Find the Nth Prime Number

**Difficulty:** Hard

**Topic:** Programming Fundamentals

**Tags:** Mathematics, Prime Numbers, Sieve of Eratosthenes

### Problem Statement

You are given a positive integer N.

Your task is to find the Nth prime number.

Prime numbers are numbers greater than 1 that have exactly two positive divisors: 1 and themselves.

The sequence of prime numbers starts with:

2, 3, 5, 7, 11, 13, 17, 19, ...

For example:

- The 1st prime number is 2.
- The 2nd prime number is 3.
- The 5th prime number is 11.

### Input Format

A single positive integer N.

### Output Format

Print the Nth prime number.

### Constraints

- 1 ≤ N ≤ 100000

### Sample Input

```text
5
```

### Sample Output

```text
11
```

### Explanation

The first five prime numbers are:

2, 3, 5, 7, 11

Therefore, the 5th prime number is 11.

### Hint

Use the Sieve of Eratosthenes to generate prime numbers efficiently.

1. Choose an upper limit large enough to contain at least N prime numbers.
2. Mark all numbers as prime initially.
3. Remove multiples of each prime number.
4. Count the remaining prime numbers in increasing order.
5. Print the Nth prime number.
6. If the limit is insufficient, increase it and repeat.

### Test Cases

| No. | Input    | Expected Output |
| --- | -------- | --------------- |
| 1   | `1`      | `2`             |
| 2   | `2`      | `3`             |
| 3   | `5`      | `11`            |
| 4   | `10`     | `29`            |
| 5   | `25`     | `97`            |
| 6   | `100`    | `541`           |
| 7   | `1000`   | `7919`          |
| 8   | `10000`  | `104729`        |
| 9   | `100000` | `1299709`       |
| 10  | `3`      | `5`             |

### Complexity Analysis

Let L be the sieve limit required to find the Nth prime.

- **Time Complexity:** O(L log log L) using the Sieve of Eratosthenes.
- **Space Complexity:** O(L) for the sieve array.

---

## Problem 9: Find the Digital Root of a Number

**Difficulty:** Hard

**Topic:** Programming Fundamentals

**Tags:** Mathematics, Number Properties, Digit Sum

### Problem Statement

You are given a non-negative integer N.

Your task is to calculate its digital root.

The digital root is obtained by repeatedly adding the digits of a number until only one digit remains.

For example:

9875

= 9 + 8 + 7 + 5

= 29

= 2 + 9

= 11

= 1 + 1

= 2

Therefore, the digital root of 9875 is 2.

### Input Format

A single non-negative integer N.

### Output Format

Print the digital root of N.

### Constraints

- 0 ≤ N ≤ 10^18

### Sample Input

```text
9875
```

### Sample Output

```text
2
```

### Explanation

First calculate the sum of the digits:

9 + 8 + 7 + 5 = 29

Then calculate the sum again:

2 + 9 = 11

Finally:

1 + 1 = 2

The digital root is 2.

### Hint

You can solve this problem using repeated digit sums.

You can also use the mathematical property:

- If N = 0, the digital root is 0.
- Otherwise, the digital root is 1 + ((N - 1) % 9).

### Test Cases

| No. | Input                 | Expected Output |
| --- | --------------------- | --------------- |
| 1   | `0`                   | `0`             |
| 2   | `1`                   | `1`             |
| 3   | `9`                   | `9`             |
| 4   | `10`                  | `1`             |
| 5   | `38`                  | `2`             |
| 6   | `123`                 | `6`             |
| 7   | `9875`                | `2`             |
| 8   | `99999`               | `9`             |
| 9   | `1000000000000000000` | `1`             |
| 10  | `999999999999999999`  | `9`             |

### Complexity Analysis

- **Time Complexity:** O(D) using repeated digit addition, where D is the number of digits.
- **Space Complexity:** O(1)

---

## Problem 10: Count Trailing Zeros in a Factorial

**Difficulty:** Hard

**Topic:** Programming Fundamentals

**Tags:** Mathematics, Number Theory, Factorial

### Problem Statement

You are given a non-negative integer N.

Your task is to calculate the number of trailing zeros in N!.

A trailing zero is a zero at the end of a number.

For example:

10! = 3628800

The number contains two trailing zeros.

### Input Format

A single non-negative integer N.

### Output Format

Print the total number of trailing zeros in N!.

### Constraints

- 0 ≤ N ≤ 10^9

### Sample Input

```text
100
```

### Sample Output

```text
24
```

### Explanation

The number of trailing zeros in a factorial depends on the number of pairs of factors 2 and 5.

Since factorials contain more factors of 2 than factors of 5, count the total number of factors of 5.

For 100!:

- floor(100 / 5) = 20
- floor(100 / 25) = 4
- floor(100 / 125) = 0

Total trailing zeros:

20 + 4 = 24

Therefore, the output is 24.

### Hint

Do not calculate the complete factorial because it becomes extremely large.

Instead, repeatedly divide N by 5.

Add each quotient to the answer until the quotient becomes zero.

The formula is:

Trailing Zeros = floor(N/5) + floor(N/25) + floor(N/125) + ...

### Test Cases

| No. | Input        | Expected Output |
| --- | ------------ | --------------- |
| 1   | `0`          | `0`             |
| 2   | `4`          | `0`             |
| 3   | `5`          | `1`             |
| 4   | `10`         | `2`             |
| 5   | `24`         | `4`             |
| 6   | `25`         | `6`             |
| 7   | `100`        | `24`            |
| 8   | `125`        | `31`            |
| 9   | `500`        | `124`           |
| 10  | `1000000000` | `249999998`     |

### Complexity Analysis

- **Time Complexity:** O(log N), because N is repeatedly divided by 5.
- **Space Complexity:** O(1)

---

## Common Mistakes

- Treating 1 as a prime number.
- Forgetting to include both endpoints while checking a range.
- Marking a prime number itself as non-prime in the sieve.
- Forgetting to handle the remaining prime factor after trial division.
- Calculating factorials repeatedly for every digit without considering the fixed digit range.
- Including the number itself while calculating proper divisors.
- Forgetting to handle zero in special-number problems.
- Calculating the GCD of only two array elements instead of the entire array.
- Using ordinary exponentiation for very large powers.
- Forgetting to normalize negative modulo results.
- Generating too small a sieve limit while finding the Nth prime.
- Repeatedly calculating digit sums when a mathematical formula is available.
- Calculating the complete factorial to count trailing zeros.
- Using an integer type that cannot store the required result.

## Next Level

Programming Fundamentals – Hard completes the Programming Fundamentals section.

After completing all three difficulty levels, proceed to [Arrays – Easy](../02-arrays/easy.md) to begin practicing array-based programming problems.
