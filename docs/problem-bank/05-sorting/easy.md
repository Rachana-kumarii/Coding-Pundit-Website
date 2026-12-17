# Sorting – Easy

## Overview

Easy sorting problems introduce the basic techniques used to arrange data in a particular order. You will practice elementary sorting algorithms such as Bubble Sort, Selection Sort, and Insertion Sort. You will also learn how sorting can be applied to arrange strings based on custom conditions.

## Prerequisites

- Completed the Easy [Arrays](../02-arrays/easy.md) problems
- Loops, conditionals and arrays
- Understanding of ascending and descending order
- Basic knowledge of comparing two elements

## Problem List

| No. | Problem Title          | Tags                                | Time       | Space | Status |
| --- | ---------------------- | ----------------------------------- | ---------- | ----- | ------ |
| 001 | Bubble Sort            | bubble-sort, comparison-sort        | O(N²)      | O(1)  | Draft  |
| 002 | Selection Sort         | selection-sort, comparison-sort     | O(N²)      | O(1)  | Draft  |
| 003 | Insertion Sort         | insertion-sort, comparison-sort     | O(N²)      | O(1)  | Draft  |
| 004 | Sort Strings by Length | sorting, strings, custom-comparator | O(N log N) | O(N)  | Draft  |

---

## Problem 1: Bubble Sort

**Difficulty:** Easy  
**Topic:** Sorting  
**Tags:** bubble-sort, comparison-sort

### Problem Statement

Given an array of N integers, sort the array in ascending order using the Bubble Sort algorithm.

Bubble Sort repeatedly compares adjacent elements and swaps them if they are in the wrong order. Continue this process until the array is sorted.

Implement the optimized version of Bubble Sort, which stops early if no swaps occur during a pass.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.

### Output Format

Print the sorted array in ascending order.

### Constraints

- 1 ≤ N ≤ 1000
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```
5
64 34 25 12 22
```

### Sample Output

```
12 22 25 34 64
```

### Explanation

Initially, the array is `[64, 34, 25, 12, 22]`.

Bubble Sort compares adjacent elements and swaps them whenever the left element is greater than the right element.

After completing all required passes, the array becomes `[12, 22, 25, 34, 64]`.

### Hint

Use two nested loops. The inner loop compares adjacent elements. If the left element is greater than the right element, swap them.

Use a boolean variable to check whether any swap happened during a pass. If no swap occurs, the array is already sorted.

### Test Cases

| #   | Type               | Input                              | Expected Output              |
| --- | ------------------ | ---------------------------------- | ---------------------------- |
| 1   | Sample             | `5` / `64 34 25 12 22`             | `12 22 25 34 64`             |
| 2   | Already sorted     | `5` / `1 2 3 4 5`                  | `1 2 3 4 5`                  |
| 3   | Reverse sorted     | `5` / `5 4 3 2 1`                  | `1 2 3 4 5`                  |
| 4   | Single element     | `1` / `7`                          | `7`                          |
| 5   | Duplicate elements | `5` / `4 2 4 1 2`                  | `1 2 2 4 4`                  |
| 6   | All equal          | `4` / `3 3 3 3`                    | `3 3 3 3`                    |
| 7   | Negative numbers   | `4` / `-5 3 -2 0`                  | `-5 -2 0 3`                  |
| 8   | Mixed values       | `6` / `0 -1 8 -3 2 1`              | `-3 -1 0 1 2 8`              |
| 9   | Two elements       | `2` / `9 1`                        | `1 9`                        |
| 10  | Large values       | `4` / `1000000000 -1000000000 0 5` | `-1000000000 0 5 1000000000` |

**Time Complexity:** O(N²) in the average and worst cases; O(N) in the best case with the early-stop optimization.  
**Space Complexity:** O(1)

---

## Problem 2: Selection Sort

**Difficulty:** Easy  
**Topic:** Sorting  
**Tags:** selection-sort, comparison-sort

### Problem Statement

Given an array of N integers, sort the array in ascending order using the Selection Sort algorithm.

Selection Sort repeatedly finds the smallest element from the unsorted part of the array and places it at the beginning of that part.

Continue until the entire array is sorted.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.

### Output Format

Print the sorted array in ascending order.

### Constraints

- 1 ≤ N ≤ 1000
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```
6
29 10 14 37 13 5
```

### Sample Output

```
5 10 13 14 29 37
```

### Explanation

The smallest element in the array is 5. It is swapped with the first element.

Next, the smallest element in the remaining unsorted part is 10. This process continues until all elements are sorted.

The final sorted array is `[5, 10, 13, 14, 29, 37]`.

### Hint

Maintain a variable `minIndex` to store the index of the smallest element in the unsorted part.

For every position, search the remaining array for the smallest element and swap it with the current position.

### Test Cases

| #   | Type               | Input                            | Expected Output            |
| --- | ------------------ | -------------------------------- | -------------------------- |
| 1   | Sample             | `6` / `29 10 14 37 13 5`         | `5 10 13 14 29 37`         |
| 2   | Already sorted     | `5` / `1 2 3 4 5`                | `1 2 3 4 5`                |
| 3   | Reverse sorted     | `5` / `9 7 5 3 1`                | `1 3 5 7 9`                |
| 4   | Single element     | `1` / `10`                       | `10`                       |
| 5   | Duplicate elements | `5` / `8 3 8 1 3`                | `1 3 3 8 8`                |
| 6   | All equal          | `4` / `6 6 6 6`                  | `6 6 6 6`                  |
| 7   | Negative numbers   | `5` / `-3 -10 4 0 -1`            | `-10 -3 -1 0 4`            |
| 8   | Mixed values       | `6` / `12 -4 7 0 -8 3`           | `-8 -4 0 3 7 12`           |
| 9   | Two elements       | `2` / `15 5`                     | `5 15`                     |
| 10  | Large values       | `4` / `999999999 -999999999 0 1` | `-999999999 0 1 999999999` |

**Time Complexity:** O(N²) in the best, average and worst cases because every position requires searching the remaining unsorted elements.  
**Space Complexity:** O(1)

---

## Problem 3: Insertion Sort

**Difficulty:** Easy  
**Topic:** Sorting  
**Tags:** insertion-sort, comparison-sort

### Problem Statement

Given an array of N integers, sort the array in ascending order using the Insertion Sort algorithm.

Insertion Sort builds the sorted array one element at a time. It takes each element and inserts it into its correct position among the previously sorted elements.

### Input Format

- The first line contains an integer N, the size of the array.
- The second line contains N space-separated integers.

### Output Format

Print the sorted array in ascending order.

### Constraints

- 1 ≤ N ≤ 1000
- -10^9 ≤ A[i] ≤ 10^9

### Sample Input

```
5
12 11 13 5 6
```

### Sample Output

```
5 6 11 12 13
```

### Explanation

Insertion Sort considers the first element as a sorted part.

It takes the next element, compares it with the elements in the sorted part, and inserts it into its correct position.

After processing all elements, the sorted array becomes `[5, 6, 11, 12, 13]`.

### Hint

Start from the second element. Store the current element in a variable called `key`.

Compare the key with the elements before it. Shift all larger elements one position to the right and insert the key at its correct position.

### Test Cases

| #   | Type               | Input                              | Expected Output              |
| --- | ------------------ | ---------------------------------- | ---------------------------- |
| 1   | Sample             | `5` / `12 11 13 5 6`               | `5 6 11 12 13`               |
| 2   | Already sorted     | `5` / `1 2 3 4 5`                  | `1 2 3 4 5`                  |
| 3   | Reverse sorted     | `5` / `5 4 3 2 1`                  | `1 2 3 4 5`                  |
| 4   | Single element     | `1` / `9`                          | `9`                          |
| 5   | Duplicate elements | `5` / `4 2 4 1 2`                  | `1 2 2 4 4`                  |
| 6   | All equal          | `4` / `7 7 7 7`                    | `7 7 7 7`                    |
| 7   | Negative numbers   | `4` / `-2 -5 3 -1`                 | `-5 -2 -1 3`                 |
| 8   | Mixed values       | `6` / `10 0 -3 8 2 -1`             | `-3 -1 0 2 8 10`             |
| 9   | Two elements       | `2` / `20 10`                      | `10 20`                      |
| 10  | Large values       | `4` / `1000000000 -1000000000 5 0` | `-1000000000 0 5 1000000000` |

**Time Complexity:** O(N²) in the average and worst cases; O(N) in the best case when the array is already sorted.  
**Space Complexity:** O(1)

---

## Problem 4: Sort Strings by Length

**Difficulty:** Easy  
**Topic:** Sorting  
**Tags:** sorting, strings, custom-comparator

### Problem Statement

You are given N strings. Sort them in ascending order according to their lengths.

If two or more strings have the same length, sort those strings in lexicographical (dictionary) order.

Print the final sorted list of strings.

### Input Format

- The first line contains an integer N, the number of strings.
- The next N lines each contain one string.

### Output Format

Print the sorted strings, one string per line.

### Constraints

- 1 ≤ N ≤ 1000
- 1 ≤ length of each string ≤ 100
- Each string contains only lowercase English letters.

### Sample Input

```
5
banana
apple
cat
dog
kiwi
```

### Sample Output

```
cat
dog
kiwi
apple
banana
```

### Explanation

The strings are arranged according to their lengths:

- `cat` and `dog` have length 3.
- `kiwi` has length 4.
- `apple` has length 5.
- `banana` has length 6.

Since `cat` and `dog` have equal lengths, they are arranged in lexicographical order.

### Hint

Use a sorting algorithm with a custom comparison rule.

First compare the lengths of two strings. If their lengths are equal, compare the strings lexicographically.

### Test Cases

| #   | Type                     | Input                                             | Expected Output                             |
| --- | ------------------------ | ------------------------------------------------- | ------------------------------------------- |
| 1   | Sample                   | `5` / `banana` / `apple` / `cat` / `dog` / `kiwi` | `cat` / `dog` / `kiwi` / `apple` / `banana` |
| 2   | Already sorted by length | `3` / `a` / `bb` / `ccc`                          | `a` / `bb` / `ccc`                          |
| 3   | Reverse length order     | `3` / `elephant` / `cat` / `apple`                | `cat` / `apple` / `elephant`                |
| 4   | Same length              | `4` / `dog` / `cat` / `bat` / `ant`               | `ant` / `bat` / `cat` / `dog`               |
| 5   | Single string            | `1` / `hello`                                     | `hello`                                     |
| 6   | All strings same length  | `3` / `sun` / `car` / `bus`                       | `bus` / `car` / `sun`                       |
| 7   | Different lengths        | `4` / `hi` / `a` / `hello` / `go`                 | `a` / `go` / `hi` / `hello`                 |
| 8   | Prefix strings           | `3` / `app` / `apple` / `ap`                      | `ap` / `app` / `apple`                      |
| 9   | Duplicate strings        | `4` / `cat` / `dog` / `cat` / `a`                 | `a` / `cat` / `cat` / `dog`                 |
| 10  | Longer strings           | `3` / `programming` / `code` / `sorting`          | `code` / `sorting` / `programming`          |

**Time Complexity:** O(N log N × L), where L is the maximum string length, assuming string comparisons take O(L) time.  
**Space Complexity:** O(N) for the sorting implementation and auxiliary storage, depending on the sorting algorithm used.

---

## Common Mistakes

- Bubble Sort: forgetting to compare adjacent elements.
- Bubble Sort: using an incorrect inner-loop boundary.
- Selection Sort: swapping elements before finding the minimum element in the unsorted part.
- Insertion Sort: forgetting to shift larger elements to the right.
- Insertion Sort: overwriting the key before inserting it into its correct position.
- String sorting: comparing strings only by length and forgetting the lexicographical tie-breaking condition.
- Not handling duplicate and negative values correctly.
- Printing the elements in descending order instead of ascending order.

## Next Level

Continue to [Medium](./medium.md).
