# Strings – Easy

## Overview

Easy string problems build the basics: reading a string, looping over its characters, comparing characters, and counting letters. Most can be solved in a single pass.

## Prerequisites

- Variables, loops and conditionals
- Strings as arrays of characters (indexing, length)
- Basic input and output

## Problem List

| No. | Problem Title                     | Tags                  | Time | Space                                               | Status |
| --- | --------------------------------- | --------------------- | ---- | --------------------------------------------------- | ------ |
| 001 | Reverse a String                  | two-pointer, in-place | O(N) | O(1) auxiliary (in-place) or O(N) with a new string | Draft  |
| 002 | Check Palindrome String           | two-pointer           | O(N) | O(1)                                                | Draft  |
| 003 | Count Vowels and Consonants       | traversal, counting   | O(N) | O(1)                                                | Draft  |
| 004 | Check if Two Strings Are Anagrams | hashing, counting     | O(N) | O(1) (26 counters)                                  | Draft  |

---

## Problem 1: Reverse a String

**Difficulty:** Easy
**Topic:** Strings
**Tags:** two-pointer, in-place

### Problem Statement

Given a string S, print the string in reverse order.

### Input Format

- The first line contains the string S.

### Output Format

Print the reversed string.

### Constraints

- 1 ≤ |S| ≤ 100000
- S contains only lowercase English letters.

### Sample Input

```
hello
```

### Sample Output

```
olleh
```

### Explanation

The characters of `hello` read from the last to the first are `olleh`.

### Hint

Use two pointers, one at the start and one at the end, and swap characters while moving inwards.

### Test Cases

| #   | Type                   | Input                                     | Expected Output            |
| --- | ---------------------- | ----------------------------------------- | -------------------------- |
| 1   | Sample                 | `hello`                                   | olleh                      |
| 2   | Edge: single character | `a`                                       | a                          |
| 3   | Two characters         | `ab`                                      | ba                         |
| 4   | Palindrome             | `racecar`                                 | racecar                    |
| 5   | Full alphabet          | `abcdefghijklmnopqrstuvwxyz`              | zyxwvutsrqponmlkjihgfedcba |
| 6   | All equal              | `aaaa`                                    | aaaa                       |
| 7   | Mixed                  | `coding`                                  | gnidoc                     |
| 8   | Large                  | \|S\| = 100000, `ab` repeated 50000 times | `ba` repeated 50000 times  |

**Time Complexity:** O(N)
**Space Complexity:** O(1) auxiliary (in-place) or O(N) with a new string

---

## Problem 2: Check Palindrome String

**Difficulty:** Easy
**Topic:** Strings
**Tags:** two-pointer

### Problem Statement

A string is a palindrome if it reads the same forwards and backwards. Given a string S, determine whether it is a palindrome.

### Input Format

- The first line contains the string S.

### Output Format

Print `YES` if S is a palindrome, otherwise print `NO`.

### Constraints

- 1 ≤ |S| ≤ 100000
- S contains only lowercase English letters.

### Sample Input

```
madam
```

### Sample Output

```
YES
```

### Explanation

`madam` reads the same from left to right and right to left, so it is a palindrome.

### Hint

Compare S[i] with S[N-1-i] for every i up to the middle. Stop at the first mismatch.

### Test Cases

| #   | Type                           | Input                                                   | Expected Output |
| --- | ------------------------------ | ------------------------------------------------------- | --------------- |
| 1   | Sample                         | `madam`                                                 | YES             |
| 2   | Not a palindrome               | `hello`                                                 | NO              |
| 3   | Edge: single character         | `a`                                                     | YES             |
| 4   | Two different characters       | `ab`                                                    | NO              |
| 5   | Even length palindrome         | `abba`                                                  | YES             |
| 6   | Mismatch near the end          | `abca`                                                  | NO              |
| 7   | All equal                      | `aaaa`                                                  | YES             |
| 8   | Large, palindrome              | \|S\| = 100000, every character `a`                     | YES             |
| 9   | Large, one different character | \|S\| = 100000, `a` x 50000, then `b`, then `a` x 49999 | NO              |

**Time Complexity:** O(N)
**Space Complexity:** O(1)

---

## Problem 3: Count Vowels and Consonants

**Difficulty:** Easy
**Topic:** Strings
**Tags:** traversal, counting

### Problem Statement

Given a string S, count the number of vowels (`a`, `e`, `i`, `o`, `u`) and the number of consonants in it.

### Input Format

- The first line contains the string S.

### Output Format

Print two integers separated by a space: the number of vowels, then the number of consonants.

### Constraints

- 1 ≤ |S| ≤ 100000
- S contains only lowercase English letters.

### Sample Input

```
hello
```

### Sample Output

```
2 3
```

### Explanation

`e` and `o` are vowels (2). `h`, `l`, `l` are consonants (3).

### Hint

Loop through the string once and check whether each character is one of the five vowels.

### Test Cases

| #   | Type                   | Input                                     | Expected Output |
| --- | ---------------------- | ----------------------------------------- | --------------- |
| 1   | Sample                 | `hello`                                   | 2 3             |
| 2   | All vowels             | `aeiou`                                   | 5 0             |
| 3   | All consonants         | `bcdfg`                                   | 0 5             |
| 4   | Edge: single vowel     | `a`                                       | 1 0             |
| 5   | Edge: single consonant | `z`                                       | 0 1             |
| 6   | Longer word            | `programming`                             | 3 8             |
| 7   | Large, all vowels      | \|S\| = 100000, every character `a`       | 100000 0        |
| 8   | Large, half and half   | \|S\| = 100000, `ab` repeated 50000 times | 50000 50000     |

**Time Complexity:** O(N)
**Space Complexity:** O(1)

---

## Problem 4: Check if Two Strings Are Anagrams

**Difficulty:** Easy
**Topic:** Strings
**Tags:** hashing, counting

### Problem Statement

Two strings are anagrams if one can be rearranged to form the other, using every character exactly once. Given strings S1 and S2, determine whether they are anagrams.

### Input Format

- The first line contains the string S1.
- The second line contains the string S2.

### Output Format

Print `YES` if S1 and S2 are anagrams, otherwise print `NO`.

### Constraints

- 1 ≤ |S1|, |S2| ≤ 100000
- Both strings contain only lowercase English letters.

### Sample Input

```
listen
silent
```

### Sample Output

```
YES
```

### Explanation

Both strings contain the same letters with the same counts: `e`, `i`, `l`, `n`, `s`, `t`.

### Hint

If the lengths differ, the answer is `NO`. Otherwise count the frequency of each letter in S1, subtract the frequencies of S2, and check that all counts are zero.

### Test Cases

| #   | Type                              | Input                                                                                            | Expected Output |
| --- | --------------------------------- | ------------------------------------------------------------------------------------------------ | --------------- |
| 1   | Sample                            | `listen` / `silent`                                                                              | YES             |
| 2   | Different words                   | `hello` / `world`                                                                                | NO              |
| 3   | Edge: same single character       | `a` / `a`                                                                                        | YES             |
| 4   | Edge: different single characters | `a` / `b`                                                                                        | NO              |
| 5   | Different lengths                 | `abc` / `ab`                                                                                     | NO              |
| 6   | Repeated letters                  | `aabb` / `abab`                                                                                  | YES             |
| 7   | Same length, different counts     | `aab` / `abb`                                                                                    | NO              |
| 8   | No common letters                 | `rat` / `car`                                                                                    | NO              |
| 9   | Large, anagrams                   | \|S1\| = \|S2\| = 100000, S1 is `a` x 50000 then `b` x 50000, S2 is `b` x 50000 then `a` x 50000 | YES             |
| 10  | Large, not anagrams               | \|S1\| = \|S2\| = 100000, S1 is all `a`, S2 is `a` x 99999 then `b`                              | NO              |

**Time Complexity:** O(N)
**Space Complexity:** O(1) (26 counters)

---

## Common Mistakes

- Off-by-one errors in loop bounds (`<` vs `<=`)
- Forgetting that a string has indexes 0 to N-1
- Comparing strings of different lengths without checking length first
- Treating uppercase and lowercase as the same when the problem only uses lowercase
- Building a new string inside a loop with `+` in languages where this is slow (use a StringBuilder in Java)

## Next Level

Continue to [Medium](./medium.md).
