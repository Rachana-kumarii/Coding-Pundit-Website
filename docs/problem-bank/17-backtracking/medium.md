# Backtracking – Medium

## Overview

Medium-level Backtracking problems involve exploring multiple possibilities while maintaining specific conditions.

At this level, you will learn how to:

- Handle duplicate elements without generating duplicate answers.
- Explore paths in two-dimensional grids.
- Divide strings into valid partitions.
- Use recursion with constraints.
- Apply pruning to avoid unnecessary recursive calls.
- Generate unique permutations and combinations.

These problems help develop efficient recursive solutions for search and constraint-based problems.

## Prerequisites

- Completed Backtracking – Easy
- Recursion and backtracking
- Arrays and strings
- Two-dimensional arrays
- Sets and sorting
- Basic graph traversal
- Time and space complexity

## Common Convention

- Array indices start from 0.
- Strings are case-sensitive.
- All inputs are valid unless stated otherwise.
- In test case notation, `/` separates consecutive input lines.
- Generated combinations and permutations must not contain duplicates.
- Unless stated otherwise, results must be printed in lexicographical order.
- For grid problems, movement is allowed only in the directions specified by the problem.

## Problem List

| No. | Problem Title           | Tags                                      | Time          | Space | Status  |
| --- | ----------------------- | ----------------------------------------- | ------------- | ----- | ------- |
| 1   | Combination Sum II      | Backtracking, Sorting, Arrays             | Exponential   | O(N)  | Pending |
| 2   | Subsets II              | Backtracking, Arrays, Duplicate Handling  | O(2ᴺ × N)     | O(N)  | Pending |
| 3   | Permutations II         | Backtracking, Sorting, Duplicate Handling | O(N! × N)     | O(N)  | Pending |
| 4   | Word Search             | Backtracking, Matrix, DFS                 | O(M × N × 4ᴸ) | O(L)  | Pending |
| 5   | Palindrome Partitioning | Backtracking, Strings, Palindrome         | O(N × 2ᴺ)     | O(N)  | Pending |

---

## Problem 1: Combination Sum II

**Difficulty:** Medium

**Topic:** Backtracking

**Tags:** Backtracking, Sorting, Arrays, Combinations

### Problem Statement

You are given an array of N positive integers and a target value T.

Your task is to find all unique combinations of elements whose sum is exactly T.

The following rules apply:

1. Each array element can be used at most once.
2. The input array may contain duplicate values.
3. Two combinations are considered identical if they contain the same values with the same frequencies, regardless of their original indices.
4. Elements within each combination must be in non-decreasing order.

Print all unique combinations in lexicographical order.

If no valid combination exists, print `-1`.

### Input Format

- The first line contains two integers N and T.
- The second line contains N positive integers representing the array.

### Output Format

Print each unique combination on a separate line.

Print the elements of each combination in non-decreasing order, separated by spaces.

Print `-1` if no valid combination exists.

### Constraints

- 1 ≤ N ≤ 20
- 1 ≤ T ≤ 10^9
- 1 ≤ arr[i] ≤ 10^9
- Duplicate array elements are allowed.

### Sample Input

```text
7 8
10 1 2 7 6 1 5
```

### Sample Output

```text
1 1 6
1 2 5
1 7
2 6
```

### Explanation

The array is sorted:

`[1, 1, 2, 5, 6, 7, 10]`

The unique combinations whose sum equals 8 are:

- 1 + 1 + 6 = 8
- 1 + 2 + 5 = 8
- 1 + 7 = 8
- 2 + 6 = 8

Each element is used at most once.

Therefore, four unique combinations are printed.

### Hint

Sort the array before starting recursion.

While exploring the array:

1. Select an element.
2. Add it to the current combination.
3. Explore the remaining elements starting from the next index.
4. Skip an element if it has the same value as the previous element at the same recursion level.
5. Backtrack after exploring a choice.

Stop exploring a branch when the current element exceeds the remaining target.

### Test Cases

| No. | Input                | Expected Output      |
| --- | -------------------- | -------------------- |
| 1   | `1 5 / 5`            | `5`                  |
| 2   | `1 3 / 5`            | `-1`                 |
| 3   | `4 5 / 1 1 2 3`      | `1 1 3; 2 3`         |
| 4   | `5 8 / 2 3 5 6 7`    | `2 6; 3 5`           |
| 5   | `6 10 / 1 1 1 2 2 5` | `1 1 1 2 5; 1 2 2 5` |
| 6   | `5 9 / 1 2 3 4 5`    | `1 3 5; 2 3 4; 4 5`  |
| 7   | `4 6 / 2 2 2 2`      | `2 2 2`              |
| 8   | `5 7 / 1 2 3 4 5`    | `1 2 4; 2 5; 3 4`    |
| 9   | `4 15 / 3 5 7 9`     | `3 5 7`              |
| 10  | `5 20 / 5 5 5 5 5`   | `5 5 5 5`            |

### Complexity Analysis

- **Time Complexity:** Exponential in the worst case because multiple subsets may need to be explored and generated.
- **Space Complexity:** O(N) auxiliary space for the recursion stack and current combination, excluding output storage.

---

## Problem 2: Subsets II

**Difficulty:** Medium

**Topic:** Backtracking

**Tags:** Backtracking, Arrays, Sorting, Duplicate Handling

### Problem Statement

You are given an array of N integers that may contain duplicate values.

Your task is to generate all possible unique subsets of the array.

A subset can contain any number of elements, including zero.

Two subsets are considered identical if they contain the same values with the same frequencies, regardless of the original indices.

The following rules apply:

1. Every array element can be selected at most once.
2. The elements inside each subset must be in non-decreasing order.
3. Duplicate subsets must not be printed.

Print all unique subsets in lexicographical order.

### Input Format

- The first line contains an integer N.
- The second line contains N integers representing the array.

If N is 0, the second line is empty.

### Output Format

Print every unique subset on a separate line.

Print the elements of each subset in non-decreasing order, separated by spaces.

Print `EMPTY` for the empty subset.

### Constraints

- 0 ≤ N ≤ 15
- -10^4 ≤ arr[i] ≤ 10^4

### Sample Input

```text
3
1 2 2
```

### Sample Output

```text
EMPTY
1
1 2
1 2 2
2
2 2
```

### Explanation

The input array is:

`[1, 2, 2]`

The unique subsets are:

- EMPTY
- [1]
- [1, 2]
- [1, 2, 2]
- [2]
- [2, 2]

The two occurrences of 2 can both be selected, but duplicate subsets are not printed.

Therefore, there are six unique subsets.

### Hint

Sort the array first.

At every recursive position:

1. Include the current element.
2. Explore the next position.
3. Remove the selected element when backtracking.
4. Skip duplicate values at the same recursion level.

Skipping duplicates prevents generating the same subset more than once.

### Test Cases

| No. | Input         | Expected Output                                     |
| --- | ------------- | --------------------------------------------------- |
| 1   | `0 /`         | `EMPTY`                                             |
| 2   | `1 / 5`       | `EMPTY; 5`                                          |
| 3   | `2 / 1 1`     | `EMPTY; 1; 1 1`                                     |
| 4   | `3 / 1 2 2`   | `EMPTY; 1; 1 2; 1 2 2; 2; 2 2`                      |
| 5   | `3 / 2 1 2`   | `EMPTY; 1; 1 2; 1 2 2; 2; 2 2`                      |
| 6   | `2 / -1 0`    | `EMPTY; -1; -1 0; 0`                                |
| 7   | `3 / 0 0 0`   | `EMPTY; 0; 0 0; 0 0 0`                              |
| 8   | `3 / 1 2 3`   | `EMPTY; 1; 1 2; 1 2 3; 1 3; 2; 2 3; 3`              |
| 9   | `2 / -2 -2`   | `EMPTY; -2; -2 -2`                                  |
| 10  | `4 / 1 1 2 2` | `EMPTY; 1; 1 1; 1 1 2; 1 1 2 2; 1 2; 1 2 2; 2; 2 2` |

### Complexity Analysis

- **Time Complexity:** O(2ᴺ × N), because there can be at most 2ᴺ subsets and printing each subset can require O(N) time.
- **Space Complexity:** O(N) auxiliary space for recursion and the current subset, excluding output storage.

---

## Problem 3: Permutations II

**Difficulty:** Medium

**Topic:** Backtracking

**Tags:** Backtracking, Strings, Sorting, Duplicate Handling

### Problem Statement

You are given a string S that may contain repeated characters.

Your task is to generate all unique permutations of the string.

A permutation is an arrangement of all characters in a different order.

The following rules apply:

1. Every character must appear exactly once in each permutation.
2. Duplicate permutations must not be printed.
3. Print all unique permutations in lexicographical order.

### Input Format

A single string S containing lowercase English letters.

### Output Format

Print every unique permutation on a separate line in lexicographical order.

### Constraints

- 1 ≤ length(S) ≤ 8
- S contains only lowercase English letters.

### Sample Input

```text
aab
```

### Sample Output

```text
aab
aba
baa
```

### Explanation

The string contains:

- Two occurrences of `a`.
- One occurrence of `b`.

The distinct permutations are:

- aab
- aba
- baa

The arrangements that only exchange the two identical `a` characters are not considered different.

Therefore, three unique permutations are printed.

### Hint

Sort the characters first.

Use a boolean array to track which character positions have been selected.

While generating permutations:

1. Select an unused character.
2. Add it to the current permutation.
3. Mark its position as used.
4. Explore the next position.
5. Undo the selection when backtracking.

If a character is equal to the previous character and the previous occurrence has not been used in the current recursion path, skip it.

### Test Cases

| No. | Input   | Expected Output                                                                                                                                                                                                    |
| --- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | `a`     | `a`                                                                                                                                                                                                                |
| 2   | `aa`    | `aa`                                                                                                                                                                                                               |
| 3   | `ab`    | `ab; ba`                                                                                                                                                                                                           |
| 4   | `aab`   | `aab; aba; baa`                                                                                                                                                                                                    |
| 5   | `aabb`  | `aabb; abab; abba; baab; baba; bbaa`                                                                                                                                                                               |
| 6   | `abc`   | `abc; acb; bac; bca; cab; cba`                                                                                                                                                                                     |
| 7   | `aba`   | `aab; aba; baa`                                                                                                                                                                                                    |
| 8   | `aabc`  | `aabc; aacb; abac; abca; acab; acba; baac; baca; bcaa; caab; caba; cbaa`                                                                                                                                           |
| 9   | `aaa`   | `aaa`                                                                                                                                                                                                              |
| 10  | `aabbc` | `aabbc; aabcb; aacbb; ababc; abacb; abbac; abbca; abcab; abcba; acabb; acbab; acbba; baabc; baacb; babac; babca; bacab; bacba; bbaac; bbaca; bbcaa; bcaab; bcaba; bcbaa; caabb; cabab; cabba; cbaab; cbaba; cbbaa` |

### Complexity Analysis

Let N be the length of the string.

- **Time Complexity:** O(N! × N) as an upper bound, because permutations are generated recursively and each permutation requires O(N) time to print.
- **Space Complexity:** O(N) auxiliary space for the recursion stack, current permutation, and used array, excluding output storage.

---

## Problem 4: Word Search

**Difficulty:** Medium

**Topic:** Backtracking

**Tags:** Backtracking, Matrix, DFS, Strings

### Problem Statement

You are given an M × N character grid and a word.

Your task is to determine whether the given word exists in the grid.

The word can be formed by connecting adjacent cells.

You can move in four directions:

- Up
- Down
- Left
- Right

The following rules apply:

1. Each next character must be in a horizontally or vertically adjacent cell.
2. A cell cannot be used more than once in the same word search path.
3. The characters must match the word in the given order.
4. Diagonal movement is not allowed.

Print `YES` if the word exists in the grid; otherwise, print `NO`.

### Input Format

- The first line contains two integers M and N.
- The next M lines contain N lowercase English characters each, without spaces.
- The final line contains the word to search for.

### Output Format

Print `YES` if the word exists in the grid.

Otherwise, print `NO`.

### Constraints

- 1 ≤ M, N ≤ 10
- 1 ≤ length(word) ≤ 15
- The grid contains only lowercase English letters.
- The word contains only lowercase English letters.

### Sample Input

```text
3 4
abce
sfcs
adee
abcced
```

### Sample Output

```text
YES
```

### Explanation

The word `abcced` can be formed using the following path:

- Start at `a` at position (0, 0).
- Move right to `b`.
- Move right to `c`.
- Move down to `c`.
- Move down to `e`.
- Move left to `d`.

All characters are matched in order, and no cell is visited more than once.

Therefore, the output is `YES`.

### Hint

Try starting from every cell that matches the first character of the word.

Use DFS to explore the four possible directions.

Mark a cell as visited before exploring its neighbours and unmark it when backtracking.

If all characters are matched, return `YES`.

### Test Cases

| No. | Input                               | Expected Output |
| --- | ----------------------------------- | --------------- |
| 1   | `1 1 / a / a`                       | `YES`           |
| 2   | `1 1 / a / b`                       | `NO`            |
| 3   | `2 2 / ab / cd / ab`                | `YES`           |
| 4   | `2 2 / ab / cd / ac`                | `YES`           |
| 5   | `3 3 / abc / def / ghi / abe`       | `YES`           |
| 6   | `3 4 / abce / sfcs / adee / abcced` | `YES`           |
| 7   | `3 4 / abce / sfcs / adee / see`    | `YES`           |
| 8   | `2 3 / aaa / aaa / aaaaa`           | `YES`           |
| 9   | `2 3 / abc / def / abf`             | `NO`            |
| 10  | `3 3 / abc / def / ghi / abcf`      | `YES`           |

### Complexity Analysis

Let M and N be the grid dimensions and L be the word length.

- **Time Complexity:** O(M × N × 4ᴸ) as an upper bound, because DFS can explore up to four directions at each character position.
- **Space Complexity:** O(L) for the recursion stack and visited-path tracking.

---

## Problem 5: Palindrome Partitioning

**Difficulty:** Medium

**Topic:** Backtracking

**Tags:** Backtracking, Strings, Palindrome, Partitioning

### Problem Statement

You are given a string S.

Your task is to divide the string into substrings such that every substring is a palindrome.

A palindrome is a string that reads the same forward and backward.

You must generate all possible valid palindrome partitions.

The following rules apply:

1. Every character must belong to exactly one substring.
2. The order of characters must remain unchanged.
3. Every selected substring must be a palindrome.
4. Print all valid partitions in lexicographical order.

### Input Format

A single string S containing lowercase English letters.

### Output Format

Print every valid partition on a separate line.

Separate the substrings in each partition using spaces.

### Constraints

- 1 ≤ length(S) ≤ 15
- S contains only lowercase English letters.

### Sample Input

```text
aab
```

### Sample Output

```text
a a b
aa b
```

### Explanation

The string is `aab`.

The possible palindrome partitions are:

1. `a | a | b`
2. `aa | b`

The substring `ab` is not a palindrome, so it cannot be included as one part.

Therefore, two valid partitions are printed.

### Hint

Start from the first unprocessed character.

Try every possible substring beginning at the current position.

If the substring is a palindrome:

1. Add it to the current partition.
2. Recursively process the remaining string.
3. Remove the substring when backtracking.

When the entire string has been processed, print the current partition.

### Test Cases

| No. | Input     | Expected Output                                  |
| --- | --------- | ------------------------------------------------ |
| 1   | `a`       | `a`                                              |
| 2   | `aa`      | `a a; aa`                                        |
| 3   | `ab`      | `a b`                                            |
| 4   | `aab`     | `a a b; aa b`                                    |
| 5   | `aba`     | `a b a; aba`                                     |
| 6   | `aaa`     | `a a a; a aa; aa a; aaa`                         |
| 7   | `abba`    | `a b b a; a bb a; abba`                          |
| 8   | `abc`     | `a b c`                                          |
| 9   | `racecar` | `r a c e c a r; r a cec a r; r aceca r; racecar` |
| 10  | `aabb`    | `a a b b; a a bb; aa b b; aa bb`                 |

### Complexity Analysis

Let N be the length of the string.

- **Time Complexity:** O(N × 2ᴺ), as there can be up to 2ᴺ possible partitions and checking each partition requires examining its substrings.
- **Space Complexity:** O(N) auxiliary space for the recursion stack and current partition, excluding output storage.

---

## Common Mistakes

- Forgetting to sort the array before generating lexicographical combinations.
- Generating duplicate subsets when the input contains repeated values.
- Skipping all repeated values instead of skipping duplicates only at the same recursion level.
- Reusing an array element when it can be selected only once.
- Forgetting to mark a grid cell as visited during Word Search.
- Allowing diagonal movement when only four directions are permitted.
- Forgetting to unmark a visited cell while backtracking.
- Checking only one possible starting cell in Word Search.
- Treating a substring as a subsequence in Palindrome Partitioning.
- Not checking whether every selected substring is a palindrome.
- Forgetting to undo the current choice before exploring another branch.
- Not defining clear base cases for recursive functions.

## Next Level

After completing Backtracking – Medium, proceed to [Backtracking – Hard](./hard.md) to practice advanced constraint-solving problems such as N-Queens, Sudoku Solver, and other complex search problems.
