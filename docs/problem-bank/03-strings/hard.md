# Strings – Hard

## Overview

Hard string problems need an optimized algorithm. A simple nested-loop solution is O(N²) or worse and will time out on the large tests. You will use sliding windows with counters, the KMP failure table, and Manacher's algorithm.

## Prerequisites

- Completed [Easy](./easy.md) and [Medium](./medium.md) string problems
- Sliding window technique
- Hash maps and frequency counting

## Problem List

| No. | Problem Title                                        | Tags                    | Time             | Space                         | Status |
| --- | ---------------------------------------------------- | ----------------------- | ---------------- | ----------------------------- | ------ |
| 001 | Minimum Window Substring                             | sliding-window, hashing | O(\|S\| + \|T\|) | O(1) (26 counters)            | Draft  |
| 002 | Pattern Search (All Occurrences)                     | kmp, string-matching    | O(\|S\| + \|P\|) | O(\|P\|)                      | Draft  |
| 003 | Longest Substring with At Most K Distinct Characters | sliding-window, hashing | O(N)             | O(1) (at most 27 map entries) | Draft  |
| 004 | Longest Palindromic Substring (Large Input)          | manacher, palindrome    | O(N)             | O(N)                          | Draft  |

---

## Problem 1: Minimum Window Substring

**Difficulty:** Hard
**Topic:** Strings
**Tags:** sliding-window, hashing

### Problem Statement

Given strings S and T, find the smallest substring of S that contains every character of T, including duplicates (if T has two `a` characters, the window must contain at least two `a` characters). If several windows have the same smallest length, print the leftmost one. If no such window exists, print -1.

### Input Format

- The first line contains the string S.
- The second line contains the string T.

### Output Format

Print the smallest window, or -1 if none exists.

### Constraints

- 1 ≤ |S|, |T| ≤ 100000
- Both strings contain only lowercase English letters.

### Sample Input

```
adobecodebanc
abc
```

### Sample Output

```
banc
```

### Explanation

`banc` contains `a`, `b` and `c`. No shorter substring of S contains all three.

### Hint

Count the characters needed from T. Expand the right end of the window until all needs are met, then shrink the left end as far as possible while still valid, and record the best window.

### Test Cases

| #   | Type                       | Input                                          | Expected Output           |
| --- | -------------------------- | ---------------------------------------------- | ------------------------- |
| 1   | Sample                     | `adobecodebanc` / `abc`                        | banc                      |
| 2   | Edge: exact match          | `a` / `a`                                      | a                         |
| 3   | T needs more than S has    | `a` / `aa`                                     | -1                        |
| 4   | Window of length 1         | `ab` / `b`                                     | b                         |
| 5   | Whole string               | `abc` / `cba`                                  | abc                       |
| 6   | Duplicates in T            | `aaflslflsldkalskaaa` / `aaa`                  | aaa                       |
| 7   | Character not present      | `xyz` / `a`                                    | -1                        |
| 8   | Last character             | `abcdef` / `f`                                 | f                         |
| 9   | Duplicates, small window   | `bba` / `ab`                                   | ba                        |
| 10  | Large, window at the end   | \|S\| = 100000, `a` x 99999 then `b`; T = `ab` | ab                        |
| 11  | Large, whole string needed | S = T = `a` repeated 100000 times              | `a` repeated 100000 times |

**Time Complexity:** O(|S| + |T|)
**Space Complexity:** O(1) (26 counters)

---

## Problem 2: Pattern Search (All Occurrences)

**Difficulty:** Hard
**Topic:** Strings
**Tags:** kmp, string-matching

### Problem Statement

Given a text S and a pattern P, find every starting index (0-based) at which P occurs in S. Occurrences may overlap.

### Input Format

- The first line contains the text S.
- The second line contains the pattern P.

### Output Format

Print all starting indices in increasing order, separated by spaces, on one line. If P does not occur in S, print -1.

### Constraints

- 1 ≤ |P| ≤ |S| ≤ 100000
- S and P contain only lowercase English letters.

### Sample Input

```
aabaacaadaabaaba
aaba
```

### Sample Output

```
0 9 12
```

### Explanation

The pattern `aaba` matches the text starting at indexes 0, 9 and 12.

### Hint

Build the KMP failure table (longest proper prefix of P that is also a suffix, for every prefix of P). When a mismatch happens, use the table to jump instead of restarting. A naive O(N × M) comparison will time out on the large tests.

### Test Cases

| #   | Type                            | Input                                                             | Expected Output                               |
| --- | ------------------------------- | ----------------------------------------------------------------- | --------------------------------------------- |
| 1   | Sample                          | `aabaacaadaabaaba` / `aaba`                                       | 0 9 12                                        |
| 2   | Overlapping matches             | `aaaaa` / `aa`                                                    | 0 1 2 3                                       |
| 3   | Pattern not found               | `abc` / `d`                                                       | -1                                            |
| 4   | Pattern equals text             | `abc` / `abc`                                                     | 0                                             |
| 5   | Edge: single character          | `a` / `a`                                                         | 0                                             |
| 6   | Pattern at start only           | `abcabd` / `abc`                                                  | 0                                             |
| 7   | Repeating pattern               | `abababab` / `abab`                                               | 0 2 4                                         |
| 8   | Match in the middle             | `mississippi` / `issi`                                            | 1 4                                           |
| 9   | Matches near the end            | `abcabcabc` / `cab`                                               | 2 5                                           |
| 10  | Large, no match                 | \|S\| = 100000, every character `a`; P = `b`                      | -1                                            |
| 11  | Large, many overlapping matches | \|S\| = 100000, every character `a`; P = `a` repeated 50000 times | 0 1 2 ... 50000 (every index from 0 to 50000) |

**Time Complexity:** O(|S| + |P|)
**Space Complexity:** O(|P|)

---

## Problem 3: Longest Substring with At Most K Distinct Characters

**Difficulty:** Hard
**Topic:** Strings
**Tags:** sliding-window, hashing

### Problem Statement

Given a string S and an integer K, find the length of the longest substring of S that contains at most K distinct characters.

### Input Format

- The first line contains the string S.
- The second line contains the integer K.

### Output Format

Print a single integer: the length of the longest such substring.

### Constraints

- 1 ≤ |S| ≤ 100000
- 1 ≤ K ≤ 26
- S contains only lowercase English letters.

### Sample Input

```
eceba
2
```

### Sample Output

```
3
```

### Explanation

The substring `ece` has 2 distinct characters (`e` and `c`) and length 3. No longer substring has at most 2 distinct characters.

### Hint

Use a sliding window with a map of character counts. Expand the right end. While the map has more than K distinct characters, shrink the left end.

### Test Cases

| #   | Type                                | Input                                     | Expected Output |
| --- | ----------------------------------- | ----------------------------------------- | --------------- |
| 1   | Sample                              | `eceba` / `2`                             | 3               |
| 2   | Whole string                        | `aa` / `1`                                | 2               |
| 3   | Edge: single character              | `a` / `1`                                 | 1               |
| 4   | K = 1, all different                | `abc` / `1`                               | 1               |
| 5   | K equals number of distinct letters | `abcabc` / `3`                            | 6               |
| 6   | Window in the middle                | `abaccc` / `2`                            | 4               |
| 7   | K larger than distinct letters      | `abc` / `5`                               | 3               |
| 8   | Two groups                          | `aabbcc` / `2`                            | 4               |
| 9   | Large, K = 26                       | \|S\| = 100000, alphabet repeated; K = 26 | 100000          |
| 10  | Large, K = 1                        | \|S\| = 100000, alphabet repeated; K = 1  | 1               |

**Time Complexity:** O(N)
**Space Complexity:** O(1) (at most 27 map entries)

---

## Problem 4: Longest Palindromic Substring (Large Input)

**Difficulty:** Hard
**Topic:** Strings
**Tags:** manacher, palindrome

### Problem Statement

Given a string S, find the length of the longest substring of S that is a palindrome. This is the same task as the Medium version, but the string can be much longer, so an O(N²) solution will time out.

### Input Format

- The first line contains the string S.

### Output Format

Print a single integer: the length of the longest palindromic substring.

### Constraints

- 1 ≤ |S| ≤ 100000
- S contains only lowercase English letters.

### Sample Input

```
babad
```

### Sample Output

```
3
```

### Explanation

Both `bab` and `aba` are palindromes of length 3, and nothing longer exists.

### Hint

Use Manacher's algorithm: insert a separator between characters so all palindromes have odd length, then reuse the palindrome radii computed earlier using the current rightmost palindrome.

### Test Cases

| #   | Type                     | Input                                     | Expected Output |
| --- | ------------------------ | ----------------------------------------- | --------------- |
| 1   | Sample                   | `babad`                                   | 3               |
| 2   | Even length palindrome   | `cbbd`                                    | 2               |
| 3   | Edge: single character   | `a`                                       | 1               |
| 4   | No repeated letters      | `abc`                                     | 1               |
| 5   | All equal                | `aaaa`                                    | 4               |
| 6   | Long palindrome inside   | `forgeeksskeegfor`                        | 10              |
| 7   | Palindrome in the middle | `abacdfgdcaba`                            | 3               |
| 8   | Large, all equal         | \|S\| = 100000, every character `a`       | 100000          |
| 9   | Large, alternating       | \|S\| = 100000, `ab` repeated 50000 times | 99999           |

**Time Complexity:** O(N)
**Space Complexity:** O(N)

---

## Common Mistakes

- Minimum Window Substring: not handling duplicate characters in T, or shrinking the window before it is valid
- Pattern Search: restarting from the beginning after a mismatch instead of using the failure table; also skipping overlapping matches
- At Most K Distinct: forgetting to remove a character from the map when its count reaches 0
- Longest Palindromic Substring: using an O(N²) solution on the 100000-length tests
- Printing the wrong format when there is no answer (the problems ask for -1)

## Next Level

Continue to [04_Searching](../04-searching/easy.md).
