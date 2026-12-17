# Strings – Medium

## Overview

Medium string problems combine traversal with a technique: frequency counting, a sliding window, or expanding from a center. You will often need a hash map or a 26-size counter array.

## Prerequisites

- Completed [Easy](./easy.md) string problems
- Hash maps and frequency arrays
- Time complexity basics (why O(N²) can be too slow)

## Problem List

| No. | Problem Title                                  | Tags                    | Time                           | Space                | Status |
| --- | ---------------------------------------------- | ----------------------- | ------------------------------ | -------------------- | ------ |
| 001 | First Non-Repeating Character                  | hashing, counting       | O(N)                           | O(1) (26 counters)   | Draft  |
| 002 | Longest Substring Without Repeating Characters | sliding-window, hashing | O(N)                           | O(1) (26 characters) | Draft  |
| 003 | Longest Common Prefix                          | traversal, comparison   | O(total length of all strings) | O(1)                 | Draft  |
| 004 | Run-Length Encoding                            | traversal, two-pointer  | O(N)                           | O(N) for the output  | Draft  |
| 005 | Longest Palindromic Substring (Length)         | expand-around-center    | O(N²)                          | O(1)                 | Draft  |

---

## Problem 1: First Non-Repeating Character

**Difficulty:** Medium
**Topic:** Strings
**Tags:** hashing, counting

### Problem Statement

Given a string S, find the first character (the one with the smallest index) that appears exactly once in S. If every character repeats, print -1.

### Input Format

- The first line contains the string S.

### Output Format

Print the character, or -1 if there is no such character.

### Constraints

- 1 ≤ |S| ≤ 100000
- S contains only lowercase English letters.

### Sample Input

```
leetcode
```

### Sample Output

```
l
```

### Explanation

`l` appears only once and is the first such character. (`t`, `c`, `o`, `d` also appear once, but later.)

### Hint

First pass: count how many times each character appears. Second pass: return the first character whose count is 1.

### Test Cases

| #   | Type                        | Input                                        | Expected Output |
| --- | --------------------------- | -------------------------------------------- | --------------- |
| 1   | Sample                      | `leetcode`                                   | l               |
| 2   | Every character repeats     | `aabb`                                       | -1              |
| 3   | Edge: single character      | `a`                                          | a               |
| 4   | Unique near the middle      | `loveleetcode`                               | v               |
| 5   | Pattern repeated            | `abcabc`                                     | -1              |
| 6   | Several repeated characters | `abacabad`                                   | c               |
| 7   | Edge: two equal characters  | `zz`                                         | -1              |
| 8   | Unique at the end           | `aabbc`                                      | c               |
| 9   | Large, unique at the end    | \|S\| = 100000, `a` x 99999 then `b`         | b               |
| 10  | Large, none unique          | \|S\| = 100000, `a` x 50000 then `b` x 50000 | -1              |

**Time Complexity:** O(N)
**Space Complexity:** O(1) (26 counters)

---

## Problem 2: Longest Substring Without Repeating Characters

**Difficulty:** Medium
**Topic:** Strings
**Tags:** sliding-window, hashing

### Problem Statement

Given a string S, find the length of the longest substring (contiguous part of S) in which all characters are distinct.

### Input Format

- The first line contains the string S.

### Output Format

Print a single integer: the length of the longest such substring.

### Constraints

- 1 ≤ |S| ≤ 100000
- S contains only lowercase English letters.

### Sample Input

```
abcabcbb
```

### Sample Output

```
3
```

### Explanation

The substring `abc` has 3 distinct characters, and no longer substring without repeats exists.

### Hint

Keep a window [left, right]. Store the last position of each character. When the current character was seen inside the window, move `left` just after its previous position.

### Test Cases

| #   | Type                        | Input                                                                              | Expected Output |
| --- | --------------------------- | ---------------------------------------------------------------------------------- | --------------- |
| 1   | Sample                      | `abcabcbb`                                                                         | 3               |
| 2   | All equal                   | `bbbbb`                                                                            | 1               |
| 3   | Repeat inside, window moves | `pwwkew`                                                                           | 3               |
| 4   | Edge: single character      | `a`                                                                                | 1               |
| 5   | All distinct                | `abcdef`                                                                           | 6               |
| 6   | Repeat of an old character  | `abba`                                                                             | 2               |
| 7   | Trap case                   | `dvdf`                                                                             | 3               |
| 8   | Trap case 2                 | `tmmzuxt`                                                                          | 5               |
| 9   | Large, alphabet repeated    | \|S\| = 100000, `abcdefghijklmnopqrstuvwxyz` repeated and cut at 100000 characters | 26              |
| 10  | Large, all equal            | \|S\| = 100000, every character `a`                                                | 1               |

**Time Complexity:** O(N)
**Space Complexity:** O(1) (26 characters)

---

## Problem 3: Longest Common Prefix

**Difficulty:** Medium
**Topic:** Strings
**Tags:** traversal, comparison

### Problem Statement

Given N strings, find the longest string that is a prefix of all of them. If there is no common prefix, print -1.

### Input Format

- The first line contains an integer N.
- The next N lines each contain one string.

### Output Format

Print the longest common prefix, or -1 if it is empty.

### Constraints

- 1 ≤ N ≤ 1000
- 1 ≤ length of each string ≤ 1000
- Every string contains only lowercase English letters.

### Sample Input

```
3
flower
flow
flight
```

### Sample Output

```
fl
```

### Explanation

All three strings start with `fl`, but the third character differs (`o`, `o`, `i`).

### Hint

Take the first string as the candidate prefix and shorten it until every other string starts with it. Or compare character by character, column by column.

### Test Cases

| #   | Type                          | Input                                           | Expected Output         |
| --- | ----------------------------- | ----------------------------------------------- | ----------------------- |
| 1   | Sample                        | `3` / `flower` / `flow` / `flight`              | fl                      |
| 2   | No common prefix              | `3` / `dog` / `racecar` / `car`                 | -1                      |
| 3   | Edge: single string           | `1` / `alone`                                   | alone                   |
| 4   | All identical                 | `3` / `abc` / `abc` / `abc`                     | abc                     |
| 5   | One is a prefix of another    | `2` / `ab` / `a`                                | a                       |
| 6   | Longer common prefix          | `3` / `interview` / `internet` / `internal`     | inter                   |
| 7   | Different first letters       | `2` / `a` / `b`                                 | -1                      |
| 8   | Shorter string is the prefix  | `2` / `prefix` / `pre`                          | pre                     |
| 9   | Large, identical long strings | N = 100, each string is `a` repeated 1000 times | `a` repeated 1000 times |

**Time Complexity:** O(total length of all strings)
**Space Complexity:** O(1)

---

## Problem 4: Run-Length Encoding

**Difficulty:** Medium
**Topic:** Strings
**Tags:** traversal, two-pointer

### Problem Statement

Run-length encoding replaces each group of equal consecutive characters by the character followed by the size of the group. Given a string S, print its run-length encoding. Every group is written with its count, even when the count is 1.

### Input Format

- The first line contains the string S.

### Output Format

Print the encoded string.

### Constraints

- 1 ≤ |S| ≤ 100000
- S contains only lowercase English letters.

### Sample Input

```
aaabbc
```

### Sample Output

```
a3b2c1
```

### Explanation

`aaa` becomes `a3`, `bb` becomes `b2`, and `c` becomes `c1`.

### Hint

Walk through the string with an index i. For each i, move a second index j forward while S[j] equals S[i]. The group size is j - i.

### Test Cases

| #   | Type                   | Input                                     | Expected Output             |
| --- | ---------------------- | ----------------------------------------- | --------------------------- |
| 1   | Sample                 | `aaabbc`                                  | a3b2c1                      |
| 2   | Edge: single character | `a`                                       | a1                          |
| 3   | All different          | `abc`                                     | a1b1c1                      |
| 4   | All equal              | `aaaa`                                    | a4                          |
| 5   | Groups repeat          | `aabbaa`                                  | a2b2a2                      |
| 6   | Count has two digits   | `zzzzzzzzzzzz`                            | z12                         |
| 7   | Large, one group       | \|S\| = 100000, every character `a`       | a100000                     |
| 8   | Large, no groups       | \|S\| = 100000, `ab` repeated 50000 times | `a1b1` repeated 50000 times |

**Time Complexity:** O(N)
**Space Complexity:** O(N) for the output

---

## Problem 5: Longest Palindromic Substring (Length)

**Difficulty:** Medium
**Topic:** Strings
**Tags:** expand-around-center

### Problem Statement

Given a string S, find the length of the longest substring of S that is a palindrome.

### Input Format

- The first line contains the string S.

### Output Format

Print a single integer: the length of the longest palindromic substring.

### Constraints

- 1 ≤ |S| ≤ 1000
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

Every palindrome has a center (a character, or the gap between two characters). Try every center and expand left and right while the characters match.

### Test Cases

| #   | Type                       | Input                             | Expected Output |
| --- | -------------------------- | --------------------------------- | --------------- |
| 1   | Sample                     | `babad`                           | 3               |
| 2   | Even length palindrome     | `cbbd`                            | 2               |
| 3   | Edge: single character     | `a`                               | 1               |
| 4   | No repeated letters        | `abc`                             | 1               |
| 5   | All equal                  | `aaaa`                            | 4               |
| 6   | Long palindrome inside     | `forgeeksskeegfor`                | 10              |
| 7   | Palindrome in the middle   | `abacdfgdcaba`                    | 3               |
| 8   | Even palindrome at the end | `abb`                             | 2               |
| 9   | Large (max N)              | \|S\| = 1000, every character `a` | 1000            |

**Time Complexity:** O(N²)
**Space Complexity:** O(1)

---

## Common Mistakes

- First Non-Repeating Character: returning the character with the smallest count instead of the first one in the string order (use a second pass over the string)
- Sliding window: moving the left pointer backwards when a repeated character is found far outside the window
- Longest Common Prefix: forgetting the case where one string is shorter than the others
- Run-Length Encoding: forgetting to write the last group after the loop ends
- Palindromes: checking only odd centers and forgetting even-length palindromes
- Using `+=` to build big strings in a loop (use a StringBuilder in Java)

## Next Level

Continue to [Hard](./hard.md).
