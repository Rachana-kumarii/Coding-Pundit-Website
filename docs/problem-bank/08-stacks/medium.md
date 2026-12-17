# Stacks – Medium

## Overview

Medium-level stack problems focus on using stacks to solve expression evaluation, bracket validation, and sequence-processing problems efficiently.

## Prerequisites

- Basic stack operations
- Arrays and strings
- Loops and conditionals
- Basic mathematical operations
- Understanding of LIFO

## Problem List

| No. | Problem Title               | Tags              | Time | Space | Status  |
| --- | --------------------------- | ----------------- | ---- | ----- | ------- |
| 1   | Valid Parentheses           | Stack, String     | O(N) | O(N)  | Pending |
| 2   | Next Greater Element        | Stack, Array      | O(N) | O(N)  | Pending |
| 3   | Evaluate Postfix Expression | Stack, Expression | O(N) | O(N)  | Pending |
| 4   | Remove Adjacent Duplicates  | Stack, String     | O(N) | O(N)  | Pending |
| 5   | Stock Span Problem          | Stack, Array      | O(N) | O(N)  | Pending |

---

## Problem 1: Valid Parentheses

**Difficulty:** Medium

**Topic:** Stack

**Tags:** Stack, String, Parentheses

### Problem Statement

You are given a string containing only the following bracket characters: `(`, `)`, `{`, `}`, `[` and `]`.

Determine whether the brackets are balanced.

A string is balanced if:

- Every opening bracket has a corresponding closing bracket.
- Brackets are closed in the correct order.
- Every closing bracket matches the most recent unmatched opening bracket.

Print `YES` if the string is balanced; otherwise, print `NO`.

### Input Format

A single string S containing bracket characters.

### Output Format

Print `YES` if the brackets are balanced; otherwise, print `NO`.

### Constraints

- 1 ≤ |S| ≤ 10^5
- S contains only `()`, `{}`, and `[]`.

### Sample Input

```text
{[()]}
```

### Sample Output

```text
YES
```

### Explanation

Each opening bracket has a matching closing bracket in the correct order. Therefore, the string is balanced.

### Hint

Push every opening bracket onto a stack. For each closing bracket, check whether it matches the top element.

### Test Cases

| No. | Input      | Expected Output |
| --- | ---------- | --------------- |
| 1   | `()`       | `YES`           |
| 2   | `{[]}`     | `YES`           |
| 3   | `([)]`     | `NO`            |
| 4   | `(((`      | `NO`            |
| 5   | `)))`      | `NO`            |
| 6   | `{[()()]}` | `YES`           |
| 7   | `{[(])}`   | `NO`            |
| 8   | `[]{}()`   | `YES`           |
| 9   | `((()))`   | `YES`           |
| 10  | `{[}`      | `NO`            |

### Complexity Analysis

- **Time Complexity:** O(N), because every character is processed once.
- **Space Complexity:** O(N), in the worst case when all characters are opening brackets.

---

## Problem 2: Next Greater Element

**Difficulty:** Medium

**Topic:** Stack

**Tags:** Stack, Array, Monotonic Stack

### Problem Statement

You are given an array of N integers.

For every element, find the first element to its right that is strictly greater than it.

If no greater element exists to its right, print `-1` for that position.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers.

### Output Format

Print N space-separated integers representing the next greater element for each array element.

### Constraints

- 1 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```text
5
4 5 2 25 7
```

### Sample Output

```text
5 25 25 -1 -1
```

### Explanation

- The next greater element of 4 is 5.
- The next greater element of 5 is 25.
- The next greater element of 2 is 25.
- No element is greater than 25 or 7 to their right.

### Hint

Traverse the array from right to left and maintain a stack of possible next greater elements.

### Test Cases

| No. | Input                         | Expected Output  |
| --- | ----------------------------- | ---------------- |
| 1   | `1` followed by `5`           | `-1`             |
| 2   | `4` followed by `1 2 3 4`     | `2 3 4 -1`       |
| 3   | `4` followed by `4 3 2 1`     | `-1 -1 -1 -1`    |
| 4   | `5` followed by `2 2 2 2 2`   | `-1 -1 -1 -1 -1` |
| 5   | `5` followed by `1 5 3 6 4`   | `5 6 6 -1 -1`    |
| 6   | `3` followed by `-5 -2 -3`    | `-2 -1 -1`       |
| 7   | `4` followed by `10 20 30 40` | `20 30 40 -1`    |
| 8   | `5` followed by `5 1 4 2 3`   | `-1 4 -1 3 -1`   |
| 9   | `3` followed by `100 50 150`  | `150 150 -1`     |
| 10  | `4` followed by `3 1 2 5`     | `5 2 5 -1`       |

### Complexity Analysis

- **Time Complexity:** O(N), because each element is pushed and popped at most once.
- **Space Complexity:** O(N), for the stack and result array.

---

## Problem 3: Evaluate Postfix Expression

**Difficulty:** Medium

**Topic:** Stack

**Tags:** Stack, Expression Evaluation, Mathematics

### Problem Statement

A postfix expression is an expression in which operators appear after their operands.

You are given a valid postfix expression containing non-negative integers and the operators `+`, `-`, `*`, and `/`, separated by spaces.

Evaluate the expression using a stack.

For division, use integer division truncated towards zero.

### Input Format

A single line containing a valid postfix expression.

### Output Format

Print the integer result of the expression.

### Constraints

- 1 ≤ Number of tokens ≤ 10^5
- Each operand is between 0 and 10^9.
- Division by zero will not occur.
- Every intermediate result fits in a signed 64-bit integer.

### Sample Input

```text
2 3 1 * + 9 -
```

### Sample Output

```text
-4
```

### Explanation

The expression represents:

2 + (3 × 1) - 9 = -4.

### Hint

Push operands onto the stack. Whenever an operator appears, pop two operands, perform the operation, and push the result back.

For subtraction and division, remember that the second popped value is the left operand.

### Test Cases

| No. | Input                            | Expected Output |
| --- | -------------------------------- | --------------- |
| 1   | `2 3 +`                          | `5`             |
| 2   | `5 2 -`                          | `3`             |
| 3   | `4 3 *`                          | `12`            |
| 4   | `8 2 /`                          | `4`             |
| 5   | `2 3 4 * +`                      | `14`            |
| 6   | `10 2 3 * -`                     | `4`             |
| 7   | `15 7 1 1 + - / 3 * 2 1 1 + + -` | `5`             |
| 8   | `-8 3 /`                         | `-2`            |
| 9   | `10 3 /`                         | `3`             |
| 10  | `20 5 - 3 *`                     | `45`            |

### Complexity Analysis

- **Time Complexity:** O(N), where N is the number of tokens.
- **Space Complexity:** O(N), for the stack.

---

## Problem 4: Remove Adjacent Duplicates

**Difficulty:** Medium

**Topic:** Stack

**Tags:** Stack, String, String Processing

### Problem Statement

You are given a string S containing lowercase English letters.

Repeatedly remove pairs of adjacent equal characters until no such pair remains.

Print the final string after all possible removals.

If the final string is empty, print `EMPTY`.

### Input Format

A single string S.

### Output Format

Print the resulting string after removing all adjacent duplicate pairs. Print `EMPTY` if no characters remain.

### Constraints

- 1 ≤ |S| ≤ 10^5
- S contains only lowercase English letters.

### Sample Input

```text
abbaca
```

### Sample Output

```text
ca
```

### Explanation

- Remove `bb` from `abbaca` to get `aaca`.
- Remove `aa` from `aaca` to get `ca`.
- No adjacent duplicates remain.

### Hint

Traverse the string and use a stack. If the current character matches the stack top, remove the top; otherwise, push the current character.

### Test Cases

| No. | Input       | Expected Output |
| --- | ----------- | --------------- |
| 1   | `aabb`      | `EMPTY`         |
| 2   | `azxxzy`    | `ay`            |
| 3   | `a`         | `a`             |
| 4   | `aaaa`      | `EMPTY`         |
| 5   | `abc`       | `abc`           |
| 6   | `abbaca`    | `ca`            |
| 7   | `abccba`    | `EMPTY`         |
| 8   | `aabccdd`   | `b`             |
| 9   | `abbaa`     | `a`             |
| 10  | `aaabccddd` | `abd`           |

### Complexity Analysis

- **Time Complexity:** O(N), because every character is processed once.
- **Space Complexity:** O(N), for the stack.

---

## Problem 5: Stock Span Problem

**Difficulty:** Medium

**Topic:** Stack

**Tags:** Stack, Array, Monotonic Stack

### Problem Statement

You are given the daily stock prices for N consecutive days.

The stock span for a day is the maximum number of consecutive days ending on that day for which the stock price was less than or equal to the price on the current day.

For each day, calculate its stock span and print all spans.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers representing daily stock prices.

### Output Format

Print N space-separated integers representing the stock span for each day.

### Constraints

- 1 ≤ N ≤ 10^5
- 1 ≤ Price[i] ≤ 10^9

### Sample Input

```text
7
100 80 60 70 60 75 85
```

### Sample Output

```text
1 1 1 2 1 4 6
```

### Explanation

- Day 1: Span is 1.
- Day 2: Span is 1 because 100 is greater than 80.
- Day 3: Span is 1 because 80 is greater than 60.
- Day 4: Span is 2 because 60 is less than or equal to 70.
- Day 5: Span is 1 because 70 is greater than 60.
- Day 6: Span is 4 because the previous three prices (60, 70, 60) and the current price are less than or equal to 75.
- Day 7: Span is 6 because the previous five prices are less than or equal to 85.

### Hint

Maintain a stack of indices whose corresponding stock prices are in decreasing order. Remove indices while their prices are less than or equal to the current price.

### Test Cases

| No. | Input                                   | Expected Output |
| --- | --------------------------------------- | --------------- |
| 1   | `1` followed by `100`                   | `1`             |
| 2   | `5` followed by `10 20 30 40 50`        | `1 2 3 4 5`     |
| 3   | `5` followed by `50 40 30 20 10`        | `1 1 1 1 1`     |
| 4   | `5` followed by `10 10 10 10 10`        | `1 2 3 4 5`     |
| 5   | `7` followed by `100 80 60 70 60 75 85` | `1 1 1 2 1 4 6` |
| 6   | `4` followed by `20 30 25 40`           | `1 2 1 4`       |
| 7   | `5` followed by `5 4 3 4 5`             | `1 1 1 3 5`     |
| 8   | `4` followed by `100 90 100 110`        | `1 1 3 4`       |
| 9   | `3` followed by `7 7 8`                 | `1 2 3`         |
| 10  | `5` followed by `3 1 2 1 4`             | `1 1 2 1 5`     |

### Complexity Analysis

- **Time Complexity:** O(N), because every index is pushed and popped at most once.
- **Space Complexity:** O(N), for the stack of indices.

---

## Common Mistakes

- Checking only the number of opening and closing brackets instead of their order.
- Popping elements in the wrong order while evaluating postfix expressions.
- Forgetting that the next greater element must be strictly greater.
- Not removing all possible adjacent duplicate pairs.
- Using nested loops instead of an efficient monotonic stack for stock span.

## Next Level

Proceed to [Stacks – Hard](./hard.md) for advanced problems involving histogram areas, sliding windows, and stack-based optimization.
