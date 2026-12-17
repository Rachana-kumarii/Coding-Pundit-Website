# Recursion – Medium

## Overview

Medium recursion problems introduce recursive mathematical techniques and problems that require multiple recursive calls. You will practice mathematical recursion, divide-and-conquer thinking, and recursive generation of results.

## Prerequisites

- Completed the Easy [Recursion](./easy.md) problems
- Understanding of base cases and recursive calls
- Functions and return values
- Basic mathematical operations
- Understanding of arrays and strings

## Problem List

| No. | Problem Title                                     | Tags                             | Time            | Space           | Status |
| --- | ------------------------------------------------- | -------------------------------- | --------------- | --------------- | ------ |
| 001 | Calculate Power Using Recursion                   | recursion, mathematics           | O(N)            | O(N)            | Draft  |
| 002 | Find GCD Using Recursion                          | recursion, euclidean-algorithm   | O(log min(A,B)) | O(log min(A,B)) | Draft  |
| 003 | Generate All Subsequences of a String             | recursion, strings, subsequences | O(2^N × N)      | O(N)            | Draft  |
| 004 | Check if an Array is a Palindrome Using Recursion | recursion, arrays, two-pointers  | O(N)            | O(N)            | Draft  |

---

## Problem 1: Calculate Power Using Recursion

**Difficulty:** Medium  
**Topic:** Recursion  
**Tags:** recursion, mathematics

### Problem Statement

Given two integers X and N, calculate X raised to the power N using recursion.

Calculate:

X^N

Do not use a built-in power function.

For this problem, N is a non-negative integer.

### Input Format

- The first line contains two integers X and N.

### Output Format

Print the value of X raised to the power N.

### Constraints

- -10 ≤ X ≤ 10
- 0 ≤ N ≤ 15

### Sample Input

```text
2 5
```

### Sample Output

```text
32
```

### Explanation

2 raised to the power 5 is:

2 × 2 × 2 × 2 × 2 = 32.

The recursive relation is:

Power(X, N) = X × Power(X, N - 1)

The base case is Power(X, 0) = 1.

### Hint

Create a recursive function that multiplies X by the result of the same function with N reduced by 1.

When N becomes 0, return 1.

### Test Cases

| #   | Type                          | Input   | Expected Output    |
| --- | ----------------------------- | ------- | ------------------ |
| 1   | Sample                        | `2 5`   | `32`               |
| 2   | Zero exponent                 | `5 0`   | `1`                |
| 3   | Exponent one                  | `7 1`   | `7`                |
| 4   | Base zero                     | `0 5`   | `0`                |
| 5   | Base one                      | `1 10`  | `1`                |
| 6   | Negative base                 | `-2 3`  | `-8`               |
| 7   | Negative base, even exponent  | `-2 4`  | `16`               |
| 8   | Larger exponent               | `3 4`   | `81`               |
| 9   | Negative exponent not allowed | `2 0`   | `1`                |
| 10  | Maximum exponent              | `10 15` | `1000000000000000` |

**Time Complexity:** O(N) – One recursive call is made for each decrement of the exponent.  
**Space Complexity:** O(N) – Recursive calls require stack space.

---

## Problem 2: Find GCD Using Recursion

**Difficulty:** Medium  
**Topic:** Recursion  
**Tags:** recursion, mathematics, euclidean-algorithm

### Problem Statement

Given two non-negative integers A and B, find their Greatest Common Divisor (GCD) using recursion.

The GCD is the largest positive integer that divides both numbers exactly.

Use the Euclidean algorithm:

GCD(A, B) = GCD(B, A % B)

The recursion ends when B becomes 0.

### Input Format

- The first line contains two non-negative integers A and B.

### Output Format

Print the GCD of A and B.

### Constraints

- 0 ≤ A, B ≤ 10^18
- At least one of A and B must be positive.

### Sample Input

```text
48 18
```

### Sample Output

```text
6
```

### Explanation

The common divisors of 48 and 18 include 1, 2, 3 and 6.

The greatest common divisor is 6.

Using the Euclidean algorithm:

- GCD(48,18) = GCD(18,12)
- GCD(18,12) = GCD(12,6)
- GCD(12,6) = GCD(6,0)
- GCD(6,0) = 6

### Hint

Create a recursive function with two parameters A and B.

If B is 0, return A.

Otherwise, call the function again with B and A % B.

### Test Cases

| #   | Type                | Input                     | Expected Output |
| --- | ------------------- | ------------------------- | --------------- |
| 1   | Sample              | `48 18`                   | `6`             |
| 2   | Equal numbers       | `12 12`                   | `12`            |
| 3   | First number zero   | `0 5`                     | `5`             |
| 4   | Second number zero  | `7 0`                     | `7`             |
| 5   | Coprime numbers     | `8 15`                    | `1`             |
| 6   | One divides another | `20 5`                    | `5`             |
| 7   | Larger numbers      | `100 80`                  | `20`            |
| 8   | Consecutive numbers | `13 14`                   | `1`             |
| 9   | Large numbers       | `1000000000 500000000`    | `500000000`     |
| 10  | Large values        | `123456789012 9876543210` | `6`             |

**Time Complexity:** O(log(min(A,B))) – The Euclidean algorithm reduces the arguments quickly.  
**Space Complexity:** O(log(min(A,B))) – Recursive calls use stack memory.

---

## Problem 3: Generate All Subsequences of a String

**Difficulty:** Medium  
**Topic:** Recursion  
**Tags:** recursion, strings, subsequences

### Problem Statement

Given a string S of length N, generate all possible subsequences of the string using recursion.

A subsequence is a sequence that can be obtained by deleting zero or more characters without changing the order of the remaining characters.

Print all subsequences in the order obtained by first excluding and then including each character.

The empty subsequence must also be included.

### Input Format

- The first line contains a string S.

### Output Format

Print every subsequence on a separate line.

Print `EMPTY` for the empty subsequence.

### Constraints

- 1 ≤ N ≤ 15
- S contains lowercase English letters.

### Sample Input

```text
abc
```

### Sample Output

```text
EMPTY
c
b
bc
a
ac
ab
abc
```

### Explanation

For the string `abc`, each character has two choices:

- Exclude the character.
- Include the character.

Therefore, the total number of subsequences is 2^3 = 8, including the empty subsequence.

### Hint

Use a recursive function with two parameters:

- The current index.
- The subsequence formed so far.

For each character, make two recursive calls:

1. Exclude the current character.
2. Include the current character.

When the index reaches the length of the string, print the current subsequence.

### Test Cases

| #   | Type                      | Input             | Expected Output                   |
| --- | ------------------------- | ----------------- | --------------------------------- |
| 1   | Sample                    | `abc`             | `EMPTY, c, b, bc, a, ac, ab, abc` |
| 2   | Single character          | `a`               | `EMPTY, a`                        |
| 3   | Two characters            | `ab`              | `EMPTY, b, a, ab`                 |
| 4   | Repeated characters       | `aa`              | `EMPTY, a, a, aa`                 |
| 5   | Three repeated characters | `aaa`             | `EMPTY, a, a, aa, a, aa, aa, aaa` |
| 6   | Four characters           | `abcd`            | 16 subsequences                   |
| 7   | Different characters      | `xy`              | `EMPTY, y, x, xy`                 |
| 8   | Five characters           | `hello`           | 32 subsequences                   |
| 9   | One letter repeated       | `bbb`             | 8 subsequences                    |
| 10  | Maximum length            | `abcdefghijklmno` | 32768 subsequences                |

**Time Complexity:** O(2^N × N) – There are 2^N subsequences, and printing each can take up to O(N) time.  
**Space Complexity:** O(N) auxiliary recursion space, excluding the output.

---

## Problem 4: Check if an Array is a Palindrome Using Recursion

**Difficulty:** Medium  
**Topic:** Recursion  
**Tags:** recursion, arrays, two-pointers

### Problem Statement

Given an array of N integers, determine whether the array is a palindrome using recursion.

An array is a palindrome if it reads the same from left to right and right to left.

You must solve the problem without using loops.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers.

### Output Format

Print `YES` if the array is a palindrome; otherwise, print `NO`.

### Constraints

- 1 ≤ N ≤ 10000
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```text
5
1 2 3 2 1
```

### Sample Output

```text
YES
```

### Explanation

The array is `[1, 2, 3, 2, 1]`.

The first and last elements are equal. The second and fourth elements are also equal.

The middle element does not need to be compared with another element.

Therefore, the array is a palindrome.

### Hint

Create a recursive function with two indices:

- Start index = 0.
- End index = N - 1.

Compare the elements at both indices.

If they are different, return false.

Otherwise, move the start index forward and the end index backward.

Stop when the indices meet or cross.

### Test Cases

| #   | Type                   | Input                 | Expected Output |
| --- | ---------------------- | --------------------- | --------------- |
| 1   | Sample                 | `5` / `1 2 3 2 1`     | `YES`           |
| 2   | Single element         | `1` / `7`             | `YES`           |
| 3   | Two equal elements     | `2` / `5 5`           | `YES`           |
| 4   | Two different elements | `2` / `4 8`           | `NO`            |
| 5   | Even length palindrome | `4` / `1 2 2 1`       | `YES`           |
| 6   | Not a palindrome       | `4` / `1 2 3 4`       | `NO`            |
| 7   | All equal              | `5` / `3 3 3 3 3`     | `YES`           |
| 8   | Negative numbers       | `5` / `-1 2 0 2 -1`   | `YES`           |
| 9   | Negative case          | `5` / `1 2 3 2 4`     | `NO`            |
| 10  | Larger palindrome      | `7` / `1 2 3 4 3 2 1` | `YES`           |

**Time Complexity:** O(N) – Each recursive call compares one pair of elements.  
**Space Complexity:** O(N) – Recursive calls require stack space.

---

## Common Mistakes

- Forgetting the base case in recursive power calculation.
- Confusing multiplication with repeated addition.
- Not handling zero values in the GCD problem.
- Using the wrong order of arguments in the Euclidean algorithm.
- Generating only one choice for each character when generating subsequences.
- Forgetting to include the empty subsequence.
- Printing duplicate subsequences only once when repeated characters occur; every selection must be represented.
- Comparing the wrong array indices in the palindrome problem.
- Forgetting to move both indices toward the center.
- Ignoring recursion stack space in complexity analysis.

## Learning Outcomes

After completing these problems, learners should understand:

- Recursive mathematical calculations.
- The Euclidean algorithm using recursion.
- Generating subsequences through recursive choices.
- Recursive comparison of array elements.
- Multiple recursive calls and recursion trees.

## Next Level

Continue to [Hard](./hard.md).
