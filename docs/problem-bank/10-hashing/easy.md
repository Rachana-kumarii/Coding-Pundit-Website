# Hashing – Easy

## Overview

Easy-level hashing problems introduce the use of hash maps and hash sets to store and retrieve information efficiently.

These problems focus on frequency counting, checking duplicates, finding elements, and understanding how hashing improves searching compared to simple nested loops.

## Prerequisites

- Arrays
- Strings
- Loops and conditionals
- Basic searching
- Hash Maps
- Hash Sets
- Time and space complexity

## Problem List

| No. | Problem Title                              | Tags                                  | Time | Space | Status  |
| --- | ------------------------------------------ | ------------------------------------- | ---- | ----- | ------- |
| 1   | Count Frequency of Each Element            | Hash Map, Frequency Counting          | O(N) | O(N)  | Pending |
| 2   | Check Whether an Array Contains Duplicates | Hash Set, Arrays                      | O(N) | O(N)  | Pending |
| 3   | Find the First Repeating Element           | Hash Set, Arrays                      | O(N) | O(N)  | Pending |
| 4   | Find the First Non-Repeating Character     | Hash Map, Strings, Frequency Counting | O(N) | O(K)  | Pending |
| 5   | Check Whether Two Strings Are Anagrams     | Hash Map, Strings, Frequency Counting | O(N) | O(K)  | Pending |

---

## Problem 1: Count Frequency of Each Element

**Difficulty:** Easy

**Topic:** Hashing

**Tags:** Hash Map, Frequency Counting, Arrays

### Problem Statement

You are given an array of N integers.

Count how many times each distinct element appears in the array.

Print each distinct element along with its frequency in the order in which the element first appears in the original array.

Each distinct element must be printed exactly once.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers.

If N is 0, the second line is omitted.

### Output Format

For each distinct element, print its value and frequency on a separate line.

If N is 0, print `EMPTY`.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```text
7
2 3 2 5 3 2 5
```

### Sample Output

```text
2 3
3 2
5 2
```

### Explanation

- Element 2 appears 3 times.
- Element 3 appears 2 times.
- Element 5 appears 2 times.

The elements are printed in the order of their first appearance.

### Hint

Use a hash map to store the frequency of each element.

To preserve the order of first appearance, maintain a separate list of elements when they are encountered for the first time.

### Test Cases

| No. | Input                   | Expected Output                                   |
| --- | ----------------------- | ------------------------------------------------- |
| 1   | `0`                     | `EMPTY`                                           |
| 2   | `1 / 5`                 | `5 1`                                             |
| 3   | `5 / 1 1 1 1 1`         | `1 5`                                             |
| 4   | `5 / 1 2 3 4 5`         | `1 1` then `2 1` then `3 1` then `4 1` then `5 1` |
| 5   | `6 / 2 3 2 3 2 3`       | `2 3` then `3 3`                                  |
| 6   | `6 / -1 -2 -1 -3 -2 -1` | `-1 3` then `-2 2` then `-3 1`                    |
| 7   | `4 / 0 0 5 0`           | `0 3` then `5 1`                                  |
| 8   | `5 / 10 20 10 30 20`    | `10 2` then `20 2` then `30 1`                    |
| 9   | `7 / 4 4 2 4 2 3 3`     | `4 3` then `2 2` then `3 2`                       |
| 10  | `5 / -5 5 -5 5 0`       | `-5 2` then `5 2` then `0 1`                      |

### Complexity Analysis

- **Time Complexity:** O(N) average, using a hash map.
- **Space Complexity:** O(N), for storing distinct elements and their frequencies.

---

## Problem 2: Check Whether an Array Contains Duplicates

**Difficulty:** Easy

**Topic:** Hashing

**Tags:** Hash Set, Arrays, Duplicate Detection

### Problem Statement

You are given an array of N integers.

Determine whether the array contains at least one duplicate element.

An array contains a duplicate if the same value appears two or more times.

Print `YES` if any element appears more than once. Otherwise, print `NO`.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers.

If N is 0, the second line is omitted.

### Output Format

Print `YES` if the array contains at least one duplicate.

Otherwise, print `NO`.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```text
6
1 2 3 4 2 5
```

### Sample Output

```text
YES
```

### Explanation

The element 2 appears twice in the array.

Therefore, the array contains a duplicate, and the answer is `YES`.

### Hint

Use a hash set to store elements that have already been visited.

Before inserting an element, check whether it is already present in the set.

### Test Cases

| No. | Input                   | Expected Output |
| --- | ----------------------- | --------------- |
| 1   | `0`                     | `NO`            |
| 2   | `1 / 10`                | `NO`            |
| 3   | `5 / 1 2 3 4 5`         | `NO`            |
| 4   | `5 / 1 1 2 3 4`         | `YES`           |
| 5   | `6 / 1 2 3 4 5 1`       | `YES`           |
| 6   | `5 / -1 -2 -3 -4 -5`    | `NO`            |
| 7   | `4 / 0 0 0 0`           | `YES`           |
| 8   | `6 / 10 20 30 40 50 60` | `NO`            |
| 9   | `7 / 5 3 8 2 8 1 4`     | `YES`           |
| 10  | `5 / -10 10 -10 20 30`  | `YES`           |

### Complexity Analysis

- **Time Complexity:** O(N) average, for inserting and searching in a hash set.
- **Space Complexity:** O(N), for storing the elements in the hash set.

---

## Problem 3: Find the First Repeating Element

**Difficulty:** Easy

**Topic:** Hashing

**Tags:** Hash Set, Arrays, Searching

### Problem Statement

You are given an array of N integers.

Find the first repeating element while scanning the array from left to right.

An element is considered repeating if it appears at least twice in the array.

Return the element whose second occurrence appears earliest.

If no element repeats, print `-1`.

### Input Format

- The first line contains an integer N.
- The second line contains N space-separated integers.

If N is 0, the second line is omitted.

### Output Format

Print the first repeating element.

Print `-1` if no element repeats.

### Constraints

- 0 ≤ N ≤ 10^5
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```text
7
10 5 3 4 3 5 6
```

### Sample Output

```text
3
```

### Explanation

The element 3 repeats at index 4.

The element 5 also repeats, but its second occurrence appears later, at index 5.

Therefore, 3 is the first repeating element.

### Hint

Traverse the array from left to right using a hash set.

If an element is already present in the set, it is the first repeating element. Otherwise, insert it into the set.

### Test Cases

| No. | Input                     | Expected Output |
| --- | ------------------------- | --------------- |
| 1   | `0`                       | `-1`            |
| 2   | `1 / 5`                   | `-1`            |
| 3   | `5 / 1 2 3 4 5`           | `-1`            |
| 4   | `5 / 1 2 3 1 2`           | `1`             |
| 5   | `7 / 10 5 3 4 3 5 6`      | `3`             |
| 6   | `6 / 2 2 3 3 4 4`         | `2`             |
| 7   | `5 / -1 -2 -3 -2 -1`      | `-2`            |
| 8   | `6 / 7 8 9 10 7 8`        | `7`             |
| 9   | `4 / 0 1 0 1`             | `0`             |
| 10  | `5 / 100 200 300 400 100` | `100`           |

### Complexity Analysis

- **Time Complexity:** O(N) average, using a hash set.
- **Space Complexity:** O(N), for storing visited elements.

---

## Problem 4: Find the First Non-Repeating Character

**Difficulty:** Easy

**Topic:** Hashing

**Tags:** Hash Map, Strings, Frequency Counting

### Problem Statement

You are given a string S containing English alphabet characters (both uppercase and lowercase).

Find the first character that appears exactly once in the string.

The search must be performed from left to right.

If every character appears more than once, print `-1`.

Character comparison is case-sensitive. For example, `A` and `a` are treated as different characters.

### Input Format

A single line containing the string S.

### Output Format

Print the first non-repeating character.

Print `-1` if no such character exists.

### Constraints

- 1 ≤ |S| ≤ 10^5
- S contains only English alphabet characters, `a-z` and `A-Z`.

### Sample Input

```text
swiss
```

### Sample Output

```text
w
```

### Explanation

The frequencies are:

- `s` appears 3 times.
- `w` appears 1 time.
- `i` appears 1 time.

The first character with frequency 1 is `w`.

### Hint

Use a hash map to count the frequency of each character.

After counting, traverse the string again and print the first character whose frequency is 1.

### Test Cases

| No. | Input       | Expected Output |
| --- | ----------- | --------------- |
| 1   | `a`         | `a`             |
| 2   | `aabb`      | `-1`            |
| 3   | `swiss`     | `w`             |
| 4   | `leetcode`  | `l`             |
| 5   | `aabbc`     | `c`             |
| 6   | `abcabcde`  | `d`             |
| 7   | `aAbA`      | `b`             |
| 8   | `zxyzzx`    | `y`             |
| 9   | `abcd`      | `a`             |
| 10  | `aabbccdde` | `e`             |

### Complexity Analysis

Let N be the length of the string and K be the number of possible characters.

- **Time Complexity:** O(N), for counting frequencies and finding the first unique character.
- **Space Complexity:** O(K), for storing character frequencies.

---

## Problem 5: Check Whether Two Strings Are Anagrams

**Difficulty:** Easy

**Topic:** Hashing

**Tags:** Hash Map, Strings, Frequency Counting

### Problem Statement

You are given two strings S1 and S2.

Determine whether the two strings are anagrams of each other.

Two strings are anagrams if they contain exactly the same characters with the same frequencies, but the characters may appear in a different order.

Character comparison is case-sensitive.

For example, `listen` and `silent` are anagrams, but `Listen` and `silent` are not.

### Input Format

- The first line contains string S1.
- The second line contains string S2.

Both strings contain only English alphabet characters, `a-z` and `A-Z`.

### Output Format

Print `YES` if the strings are anagrams.

Otherwise, print `NO`.

### Constraints

- 1 ≤ |S1|, |S2| ≤ 10^5
- Both strings contain only English alphabet characters, `a-z` and `A-Z`.

### Sample Input

```text
listen
silent
```

### Sample Output

```text
YES
```

### Explanation

Both strings contain:

- `l` once
- `i` once
- `s` once
- `t` once
- `e` once
- `n` once

Their character frequencies are identical, so they are anagrams.

### Hint

First check whether both strings have the same length.

Then use a hash map to count the frequency of each character in the first string and compare it with the frequency in the second string.

### Test Cases

| No. | Input                   | Expected Output |
| --- | ----------------------- | --------------- |
| 1   | `listen / silent`       | `YES`           |
| 2   | `hello / world`         | `NO`            |
| 3   | `a / a`                 | `YES`           |
| 4   | `a / b`                 | `NO`            |
| 5   | `aabb / abab`           | `YES`           |
| 6   | `aabb / abbb`           | `NO`            |
| 7   | `Dormitory / Dirtyroom` | `NO`            |
| 8   | `abc / abcd`            | `NO`            |
| 9   | `Aab / aba`             | `NO`            |
| 10  | `triangle / integral`   | `YES`           |

### Complexity Analysis

Let N be the length of the strings and K be the number of possible characters.

- **Time Complexity:** O(N), for counting and comparing character frequencies.
- **Space Complexity:** O(K), for storing character frequencies.

---

## Common Mistakes

- Using nested loops when a hash map or hash set can solve the problem more efficiently.
- Forgetting to update an element's frequency when it appears again.
- Confusing the first repeating element with the smallest repeating element.
- Returning the first unique character based only on the frequency map without checking the original string order.
- Ignoring case sensitivity when comparing characters.
- Assuming two strings are anagrams just because they contain the same distinct characters.
- Forgetting to handle empty arrays and duplicate-free arrays.
- Not considering negative integers and zero while hashing.

## Next Level

After completing Hashing – Easy, proceed to [Hashing – Medium](./medium.md) to practise more advanced frequency counting, lookup, and hash-based problem solving.
