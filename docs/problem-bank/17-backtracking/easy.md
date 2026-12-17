# Backtracking – Easy

## Overview

Backtracking is an algorithmic technique used to solve problems by exploring different possible choices and undoing a choice when it does not lead to a valid solution.

It follows a systematic process:

1. Choose an available option.
2. Explore the result of that choice.
3. Check whether the current solution is valid.
4. Undo the choice if necessary.
5. Try another option.

Easy-level Backtracking problems introduce recursive exploration, decision-making, and generating possible combinations.

## Prerequisites

- Programming fundamentals
- Arrays and strings
- Recursion
- Functions and parameters
- Basic understanding of recursion trees
- Conditional statements and loops
- Time and space complexity

## Common Convention

- Array indices start from 0.
- Strings are case-sensitive.
- All input values are valid unless stated otherwise.
- In test case notation, `/` separates consecutive input lines.
- Unless stated otherwise, generated combinations are printed in lexicographical order.
- Each problem defines its own output format and special conditions.

## Problem List

| No. | Problem Title                           | Tags                             | Time      | Space | Status  |
| --- | --------------------------------------- | -------------------------------- | --------- | ----- | ------- |
| 1   | Generate All Binary Strings of Length N | Backtracking, Recursion, Strings | O(2ᴺ × N) | O(N)  | Pending |
| 2   | Generate All Subsets of an Array        | Backtracking, Recursion, Arrays  | O(2ᴺ × N) | O(N)  | Pending |
| 3   | Generate All Permutations of a String   | Backtracking, Recursion, Strings | O(N! × N) | O(N)  | Pending |
| 4   | Find All Combinations with a Given Sum  | Backtracking, Recursion, Arrays  | O(2ᴺ × N) | O(N)  | Pending |
| 5   | Generate Parentheses                    | Backtracking, Recursion, Strings | O(Cₙ × N) | O(N)  | Pending |

---

## Problem 1: Generate All Binary Strings of Length N

**Difficulty:** Easy

**Topic:** Backtracking

**Tags:** Backtracking, Recursion, Strings

### Problem Statement

Given a positive integer N, generate all possible binary strings of length N.

A binary string contains only two characters:

- `0`
- `1`

Each position can contain either 0 or 1.

Print all possible binary strings in lexicographical order.

### Input Format

A single integer N representing the required length of each binary string.

### Output Format

Print all possible binary strings, one string per line, in lexicographical order.

### Constraints

- 1 ≤ N ≤ 15

### Sample Input

```text
2
```

### Sample Output

```text
00
01
10
11
```

### Explanation

For N = 2, each of the two positions can contain either 0 or 1.

The possible strings are:

- 00
- 01
- 10
- 11

Therefore, there are 2² = 4 binary strings.

### Hint

Use recursion to fill one position at a time.

At every position:

1. Place `0` and explore the next position.
2. Place `1` and explore the next position.
3. Stop when N positions have been filled.

### Test Cases

| No. | Input | Expected Output                                                                                                                                                                                                                  |
| --- | ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `1`   | `0; 1`                                                                                                                                                                                                                           |
| 2   | `2`   | `00; 01; 10; 11`                                                                                                                                                                                                                 |
| 3   | `3`   | `000; 001; 010; 011; 100; 101; 110; 111`                                                                                                                                                                                         |
| 4   | `4`   | `0000; 0001; 0010; 0011; 0100; 0101; 0110; 0111; 1000; 1001; 1010; 1011; 1100; 1101; 1110; 1111`                                                                                                                                 |
| 5   | `1`   | `0; 1`                                                                                                                                                                                                                           |
| 6   | `2`   | `00; 01; 10; 11`                                                                                                                                                                                                                 |
| 7   | `3`   | `000; 001; 010; 011; 100; 101; 110; 111`                                                                                                                                                                                         |
| 8   | `4`   | `0000; 0001; 0010; 0011; 0100; 0101; 0110; 0111; 1000; 1001; 1010; 1011; 1100; 1101; 1110; 1111`                                                                                                                                 |
| 9   | `5`   | `00000; 00001; 00010; 00011; 00100; 00101; 00110; 00111; 01000; 01001; 01010; 01011; 01100; 01101; 01110; 01111; 10000; 10001; 10010; 10011; 10100; 10101; 10110; 10111; 11000; 11001; 11010; 11011; 11100; 11101; 11110; 11111` |
| 10  | `2`   | `00; 01; 10; 11`                                                                                                                                                                                                                 |

### Complexity Analysis

- **Time Complexity:** O(2ᴺ × N), because there are 2ᴺ binary strings and printing each string requires O(N) time.
- **Space Complexity:** O(N) auxiliary space for the recursion and current string, excluding stored or printed output.

---

## Problem 2: Generate All Subsets of an Array

**Difficulty:** Easy

**Topic:** Backtracking

**Tags:** Backtracking, Recursion, Arrays, Subsets

### Problem Statement

You are given an array of N distinct integers.

Your task is to generate all possible subsets of the array.

A subset can contain:

- No elements (empty subset).
- One element.
- Multiple elements.
- All elements.

Every element can either be included or excluded.

Print each subset in increasing order of its elements.

Print the subsets in lexicographical order, where an empty subset comes first.

### Input Format

- The first line contains an integer N.
- The second line contains N distinct integers.

If N is 0, the second line is empty.

### Output Format

Print every subset on a separate line.

Print the elements of each subset in increasing order, separated by spaces.

Print `EMPTY` for the empty subset.

Print the subsets in lexicographical order.

### Constraints

- 0 ≤ N ≤ 15
- -10^4 ≤ arr[i] ≤ 10^4
- All array elements are distinct.

### Sample Input

```text
3
1 2 3
```

### Sample Output

```text
EMPTY
1
1 2
1 2 3
1 3
2
2 3
3
```

### Explanation

The array is:

`[1, 2, 3]`

The eight possible subsets are:

- EMPTY
- [1]
- [1, 2]
- [1, 2, 3]
- [1, 3]
- [2]
- [2, 3]
- [3]

Therefore, the total number of subsets is 2³ = 8.

### Hint

Sort the array first.

For each element, make two choices:

1. Include the element in the current subset.
2. Exclude the element from the current subset.

After processing all elements, print the current subset.

### Test Cases

| No. | Input        | Expected Output                            |
| --- | ------------ | ------------------------------------------ |
| 1   | `0 /`        | `EMPTY`                                    |
| 2   | `1 / 5`      | `EMPTY; 5`                                 |
| 3   | `2 / 1 2`    | `EMPTY; 1; 1 2; 2`                         |
| 4   | `3 / 1 2 3`  | `EMPTY; 1; 1 2; 1 2 3; 1 3; 2; 2 3; 3`     |
| 5   | `2 / 3 1`    | `EMPTY; 1; 1 3; 3`                         |
| 6   | `3 / 4 2 1`  | `EMPTY; 1; 1 2; 1 2 4; 1 4; 2; 2 4; 4`     |
| 7   | `2 / -2 3`   | `EMPTY; -2; -2 3; 3`                       |
| 8   | `3 / 0 5 10` | `EMPTY; 0; 0 5; 0 5 10; 0 10; 5; 5 10; 10` |
| 9   | `1 / -7`     | `EMPTY; -7`                                |
| 10  | `2 / -5 -1`  | `EMPTY; -5; -5 -1; -1`                     |

### Complexity Analysis

- **Time Complexity:** O(2ᴺ × N), because there are 2ᴺ subsets and printing each subset may require O(N) time.
- **Space Complexity:** O(N) auxiliary space for the recursion and current subset, excluding output storage.

---

## Problem 3: Generate All Permutations of a String

**Difficulty:** Easy

**Topic:** Backtracking

**Tags:** Backtracking, Recursion, Strings, Permutations

### Problem Statement

You are given a string containing N distinct lowercase English characters.

Your task is to generate all possible permutations of the string.

A permutation is an arrangement of all characters in a different order.

Every character must appear exactly once in each permutation.

Print all permutations in lexicographical order.

### Input Format

A single string S containing distinct lowercase English characters.

### Output Format

Print all possible permutations, one per line, in lexicographical order.

### Constraints

- 1 ≤ length(S) ≤ 8
- All characters are distinct lowercase English letters.

### Sample Input

```text
abc
```

### Sample Output

```text
abc
acb
bac
bca
cab
cba
```

### Explanation

The string contains three distinct characters.

The total number of permutations is:

`3! = 3 × 2 × 1 = 6`

All six permutations are printed in lexicographical order.

### Hint

Sort the characters first.

Use a boolean array to track which characters have already been used.

At every recursive step:

1. Select an unused character.
2. Add it to the current permutation.
3. Mark it as used.
4. Explore the next position.
5. Remove the character and mark it unused when returning.

### Test Cases

| No. | Input  | Expected Output                                                                                                                                  |
| --- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | `a`    | `a`                                                                                                                                              |
| 2   | `ab`   | `ab; ba`                                                                                                                                         |
| 3   | `abc`  | `abc; acb; bac; bca; cab; cba`                                                                                                                   |
| 4   | `ab`   | `ab; ba`                                                                                                                                         |
| 5   | `dog`  | `dgo; dog; gdo; god; odg; ogd`                                                                                                                   |
| 6   | `cat`  | `act; atc; cat; cta; tac; tca`                                                                                                                   |
| 7   | `xyz`  | `xyz; xzy; yxz; yzx; zxy; zyx`                                                                                                                   |
| 8   | `abcd` | `abcd; abdc; acbd; acdb; adbc; adcb; bacd; badc; bcad; bcda; bdac; bdca; cabd; cadb; cbad; cbda; cdab; cdba; dabc; dacb; dbac; dbca; dcab; dcba` |
| 9   | `bca`  | `abc; acb; bac; bca; cab; cba`                                                                                                                   |
| 10  | `ac`   | `ac; ca`                                                                                                                                         |

### Complexity Analysis

- **Time Complexity:** O(N! × N), because there are N! permutations and printing each requires O(N) time.
- **Space Complexity:** O(N) auxiliary space for the recursion, current permutation, and used array, excluding output storage.

---

## Problem 4: Find All Combinations with a Given Sum

**Difficulty:** Easy

**Topic:** Backtracking

**Tags:** Backtracking, Recursion, Arrays, Combinations

### Problem Statement

You are given an array of N distinct positive integers and a target value T.

Your task is to find all unique combinations of elements whose sum is exactly T.

You may select the same array element multiple times.

The order of elements within a combination does not matter.

Print every combination in non-decreasing order.

Print the combinations in lexicographical order.

If no valid combination exists, print `-1`.

### Input Format

- The first line contains two integers N and T.
- The second line contains N distinct positive integers.

### Output Format

Print every valid combination on a separate line.

Elements within each combination must be in non-decreasing order and separated by spaces.

Print `-1` if no combination exists.

### Constraints

- 1 ≤ N ≤ 15
- 1 ≤ T ≤ 100
- 1 ≤ arr[i] ≤ 100
- All array elements are distinct.

### Sample Input

```text
4 7
2 3 6 7
```

### Sample Output

```text
2 2 3
7
```

### Explanation

The available numbers are:

`[2, 3, 6, 7]`

The combinations whose sum equals 7 are:

- 2 + 2 + 3 = 7
- 7 = 7

The same element can be selected multiple times.

Therefore, the two valid combinations are printed.

### Hint

Sort the array before starting recursion.

At every recursive step:

1. Choose an element.
2. Add it to the current combination.
3. Reduce the remaining target.
4. Continue from the same index because repetition is allowed.
5. Backtrack when the remaining target becomes negative or no valid choice remains.

When the remaining target becomes 0, print the current combination.

### Test Cases

| No. | Input            | Expected Output                                               |
| --- | ---------------- | ------------------------------------------------------------- |
| 1   | `1 5 / 5`        | `5`                                                           |
| 2   | `1 5 / 2`        | `-1`                                                          |
| 3   | `2 4 / 1 2`      | `1 1 1 1; 1 1 2; 2 2`                                         |
| 4   | `3 7 / 2 3 6`    | `2 2 3`                                                       |
| 5   | `3 7 / 2 3 7`    | `2 2 3; 7`                                                    |
| 6   | `3 10 / 2 3 5`   | `2 2 2 2 2; 2 2 3 3; 2 3 5; 5 5`                              |
| 7   | `2 6 / 4 5`      | `-1`                                                          |
| 8   | `3 8 / 2 3 5`    | `2 2 2 2; 2 3 3; 3 5`                                         |
| 9   | `3 9 / 2 4 6`    | `-1`                                                          |
| 10  | `4 12 / 2 3 5 7` | `2 2 2 2 2 2; 2 2 2 3 3; 2 2 3 5; 2 3 7; 2 5 5; 3 3 3 3; 5 7` |

### Complexity Analysis

- **Time Complexity:** Exponential in the target and input values, because multiple combinations may need to be explored and generated.
- **Space Complexity:** O(T / min(arr)) for the recursion depth and current combination, where min(arr) is the smallest array element.

---

## Problem 5: Generate Parentheses

**Difficulty:** Easy

**Topic:** Backtracking

**Tags:** Backtracking, Recursion, Strings, Parentheses

### Problem Statement

You are given an integer N representing the number of pairs of parentheses.

Your task is to generate all combinations of N pairs of parentheses that are valid.

A parentheses combination is valid if:

1. Every opening parenthesis has a matching closing parenthesis.
2. At every position, the number of closing parentheses must never exceed the number of opening parentheses.
3. The total number of opening and closing parentheses must both be N.

Print all valid combinations in lexicographical order, where `(` comes before `)`.

### Input Format

A single integer N representing the number of pairs of parentheses.

### Output Format

Print all valid parentheses combinations, one per line, in lexicographical order.

If N = 0, print an empty string as the only valid combination.

### Constraints

- 0 ≤ N ≤ 8

### Sample Input

```text
3
```

### Sample Output

```text
((()))
(()())
(())()
()(())
()()()
```

### Explanation

For N = 3, five valid combinations exist:

- ((()))
- (()())
- (())()
- ()(())
- ()()()

Each combination contains three opening and three closing parentheses.

At every point, the number of closing parentheses never exceeds the number of opening parentheses.

Therefore, there are five valid combinations.

### Hint

Maintain two counters:

- `open`: Number of opening parentheses used.
- `close`: Number of closing parentheses used.

You can add an opening parenthesis if `open < N`.

You can add a closing parenthesis if `close < open`.

Stop when both counters become N.

### Test Cases

| No. | Input | Expected Output                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --- | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | `0`   | `EMPTY STRING`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 2   | `1`   | `()`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 3   | `2`   | `(()); ()()`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 4   | `3`   | `((())); (()()); (())(); ()(()); ()()()`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 5   | `4`   | `(((()))); ((()())); ((())()); ((()))(); (()(())); (()()()); (()())(); (())(()); (())()(); ()((())); ()(()()); ()(())(); ()()(()); ()()()()`                                                                                                                                                                                                                                                                                                                                                                             |
| 6   | `1`   | `()`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 7   | `2`   | `(()); ()()`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 8   | `3`   | `((())); (()()); (())(); ()(()); ()()()`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 9   | `4`   | `(((()))); ((()())); ((())()); ((()))(); (()(())); (()()()); (()())(); (())(()); (())()(); ()((())); ()(()()); ()(())(); ()()(()); ()()()()`                                                                                                                                                                                                                                                                                                                                                                             |
| 10  | `5`   | `((((())))); (((()()))); (((())())); (((()))()); (((())))(); ((()(()))); ((()()())); ((()())()); ((()()))(); ((())(())); ((())()()); ((())())(); ((()))(()); ((()))()(); (()((()))); (()(()())); (()(())()); (()(()))(); (()()(())); (()()()()); (()()())(); (()())(()); (()())()(); (())((())); (())(()()); (())(())(); (())()(()); (())()()(); ()(((()))); ()((()())); ()((())()); ()((()))(); ()(()(())); ()(()()()); ()(()())(); ()(())(()); ()(())()(); ()()((())); ()()(()()); ()()(())(); ()()()(()); ()()()()()` |

### Complexity Analysis

Let C(N) be the Nth Catalan number, representing the number of valid parentheses combinations.

- **Time Complexity:** O(C(N) × N), because all valid combinations are generated and each has length 2N.
- **Space Complexity:** O(N) auxiliary space for the recursion and current string, excluding output storage.

---

## Common Mistakes

- Forgetting to undo a choice while returning from a recursive call.
- Not defining a proper base case.
- Generating duplicate combinations.
- Confusing combinations with permutations.
- Reusing an element when repetition is not allowed.
- Not reusing an element when repetition is allowed.
- Forgetting to sort the input when lexicographical output is required.
- Generating invalid parentheses sequences.
- Not checking whether the current sum exceeds the target.
- Forgetting to include the empty subset.
- Using unnecessary global variables that are not reset between recursive calls.
- Not considering the recursion depth and output size.

## Next Level

After completing Backtracking – Easy, proceed to [Backtracking – Medium](./medium.md) to practice problems involving constrained search, duplicate handling, path exploration, and pruning.
