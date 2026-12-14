import 'dotenv/config';

import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/client/client';

const problems = [
  {
    title: 'Pair With Target Sum',
    slug: 'pair-with-target-sum',
    difficulty: 'EASY' as const,
    description:
      'Given an array of integers and a target value, find the indices of two distinct elements whose sum equals the target. Exactly one valid pair is guaranteed. Print the two indices in increasing order.',
    constraints: '2 <= N <= 100000\n-10^9 <= A[i], target <= 10^9',
    tags: ['Arrays', 'Hashing', 'Easy'],
    examples: [
      {
        input: '4 9\n2 7 11 15',
        output: '0 1',
        explanation: 'The elements at indices 0 and 1 sum to 9.',
      },
    ],
    testCases: [
      { input: '4 9\n2 7 11 15', expectedOutput: '0 1', isHidden: false },
      { input: '5 10\n1 3 7 9 2', expectedOutput: '2 3', isHidden: true },
      { input: '2 6\n3 3', expectedOutput: '0 1', isHidden: true },
    ],
  },
  {
    title: 'First Repeating Element',
    slug: 'first-repeating-element',
    difficulty: 'EASY' as const,
    description:
      'Given an integer array, print the value whose second occurrence appears earliest while scanning from left to right. If no value repeats, print -1.',
    constraints: '1 <= N <= 200000\n-10^9 <= A[i] <= 10^9',
    tags: ['Arrays', 'Hashing', 'Frequency'],
    examples: [
      {
        input: '7\n10 5 3 4 3 5 6',
        output: '3',
        explanation: 'The second occurrence of 3 appears before the second occurrence of 5.',
      },
    ],
    testCases: [
      { input: '7\n10 5 3 4 3 5 6', expectedOutput: '3', isHidden: false },
      { input: '4\n1 2 3 4', expectedOutput: '-1', isHidden: true },
      { input: '5\n8 8 2 2 1', expectedOutput: '8', isHidden: true },
    ],
  },
  {
    title: 'Maximum Subarray Sum',
    slug: 'maximum-subarray-sum',
    difficulty: 'MEDIUM' as const,
    description:
      'Find the maximum possible sum of a non-empty contiguous subarray of the given integer array.',
    constraints: '1 <= N <= 200000\n-10^9 <= A[i] <= 10^9',
    tags: ['Arrays', 'Dynamic Programming', 'Kadane'],
    examples: [
      {
        input: '9\n-2 1 -3 4 -1 2 1 -5 4',
        output: '6',
        explanation: 'The subarray 4, -1, 2, 1 has sum 6.',
      },
    ],
    testCases: [
      { input: '9\n-2 1 -3 4 -1 2 1 -5 4', expectedOutput: '6', isHidden: false },
      { input: '5\n-8 -3 -6 -2 -5', expectedOutput: '-2', isHidden: true },
      { input: '4\n1 2 3 4', expectedOutput: '10', isHidden: true },
    ],
  },
  {
    title: 'Move All Zeros to End',
    slug: 'move-all-zeros-to-end',
    difficulty: 'EASY' as const,
    description:
      'Rearrange the array so that all zero values appear after all non-zero values. Preserve the relative order of non-zero elements. Print the resulting array.',
    constraints: '1 <= N <= 200000\n-10^9 <= A[i] <= 10^9',
    tags: ['Arrays', 'Two Pointers', 'In-place'],
    examples: [
      {
        input: '6\n0 1 0 3 12 0',
        output: '1 3 12 0 0 0',
        explanation: 'Non-zero values retain their original order.',
      },
    ],
    testCases: [
      { input: '6\n0 1 0 3 12 0', expectedOutput: '1 3 12 0 0 0', isHidden: false },
      { input: '4\n1 2 3 4', expectedOutput: '1 2 3 4', isHidden: true },
      { input: '5\n0 0 0 0 0', expectedOutput: '0 0 0 0 0', isHidden: true },
    ],
  },
  {
    title: 'Rotate Array Right',
    slug: 'rotate-array-right',
    difficulty: 'EASY' as const,
    description:
      'Rotate an array to the right by K positions. K may be larger than the array length. Print the final array.',
    constraints: '1 <= N <= 200000\n0 <= K <= 10^9',
    tags: ['Arrays', 'Rotation'],
    examples: [
      {
        input: '5 2\n1 2 3 4 5',
        output: '4 5 1 2 3',
        explanation: 'The last two elements move to the beginning.',
      },
    ],
    testCases: [
      { input: '5 2\n1 2 3 4 5', expectedOutput: '4 5 1 2 3', isHidden: false },
      { input: '4 6\n1 2 3 4', expectedOutput: '3 4 1 2', isHidden: true },
      { input: '3 0\n7 8 9', expectedOutput: '7 8 9', isHidden: true },
    ],
  },
  {
    title: 'Majority Element',
    slug: 'majority-element',
    difficulty: 'EASY' as const,
    description:
      'An array is given in which one value occurs strictly more than N/2 times. Find and print that value.',
    constraints: '1 <= N <= 200000\n-10^9 <= A[i] <= 10^9',
    tags: ['Arrays', 'Hashing', 'Boyer Moore'],
    examples: [
      { input: '7\n2 2 1 1 1 2 2', output: '2', explanation: 'The value 2 occurs four times.' },
    ],
    testCases: [
      { input: '7\n2 2 1 1 1 2 2', expectedOutput: '2', isHidden: false },
      { input: '1\n-5', expectedOutput: '-5', isHidden: true },
      { input: '5\n3 3 4 3 2', expectedOutput: '3', isHidden: true },
    ],
  },
  {
    title: 'Longest Consecutive Sequence',
    slug: 'longest-consecutive-sequence',
    difficulty: 'MEDIUM' as const,
    description:
      'Given an unsorted array, determine the length of the longest set of consecutive integer values. The values do not need to be adjacent in the input array. Duplicate values should not increase the length.',
    constraints: '0 <= N <= 200000\n-10^9 <= A[i] <= 10^9',
    tags: ['Arrays', 'Hashing', 'Sequences'],
    examples: [
      {
        input: '6\n100 4 200 1 3 2',
        output: '4',
        explanation: 'The longest consecutive sequence is 1, 2, 3, 4.',
      },
    ],
    testCases: [
      { input: '6\n100 4 200 1 3 2', expectedOutput: '4', isHidden: false },
      { input: '5\n1 9 3 10 4', expectedOutput: '2', isHidden: true },
      { input: '5\n7 7 7 7 7', expectedOutput: '1', isHidden: true },
    ],
  },
  {
    title: 'Count Subarrays With Given Sum',
    slug: 'count-subarrays-with-given-sum',
    difficulty: 'MEDIUM' as const,
    description:
      'Count the number of non-empty contiguous subarrays whose elements add up to the given target. Array values may be negative, zero, or positive.',
    constraints: '1 <= N <= 200000\n-10^9 <= A[i], target <= 10^9',
    tags: ['Arrays', 'Hashing', 'Prefix Sum'],
    examples: [
      {
        input: '5 3\n1 2 1 2 1',
        output: '4',
        explanation: 'There are four contiguous subarrays with sum 3.',
      },
    ],
    testCases: [
      { input: '5 3\n1 2 1 2 1', expectedOutput: '4', isHidden: false },
      { input: '3 0\n0 0 0', expectedOutput: '6', isHidden: true },
      { input: '3 0\n1 -1 0', expectedOutput: '3', isHidden: true },
    ],
  },
  {
    title: 'Merge Two Sorted Arrays',
    slug: 'merge-two-sorted-arrays',
    difficulty: 'EASY' as const,
    description:
      'You are given two arrays sorted in non-decreasing order. The first line contains N and M. The second line contains N elements of the first array, and the third line contains M elements of the second array. If an array is empty, its line is blank. Merge both arrays into one sorted array and print all elements.',
    constraints: '0 <= N, M <= 100000\n-10^9 <= A[i], B[i] <= 10^9',
    tags: ['Arrays', 'Two Pointers', 'Sorting'],
    examples: [
      {
        input: '4 3\n1 3 5 7\n2 4 6',
        output: '1 2 3 4 5 6 7',
        explanation: 'Both sorted arrays are combined in sorted order.',
      },
    ],
    testCases: [
      { input: '4 3\n1 3 5 7\n2 4 6', expectedOutput: '1 2 3 4 5 6 7', isHidden: false },
      { input: '0 3\n\n1 2 3', expectedOutput: '1 2 3', isHidden: true },
      { input: '2 2\n1 1\n1 1', expectedOutput: '1 1 1 1', isHidden: true },
    ],
  },
  {
    title: 'Find Missing Number',
    slug: 'find-missing-number',
    difficulty: 'EASY' as const,
    description:
      'An array contains N distinct integers selected from the range 0 through N. Exactly one number from this range is absent. Find the missing number.',
    constraints: '0 <= N <= 200000\n0 <= A[i] <= N',
    tags: ['Arrays', 'Math', 'Bit Manipulation'],
    examples: [
      { input: '3\n3 0 1', output: '2', explanation: 'The range is 0 through 3, and 2 is absent.' },
    ],
    testCases: [
      { input: '3\n3 0 1', expectedOutput: '2', isHidden: false },
      { input: '2\n0 1', expectedOutput: '2', isHidden: true },
      { input: '1\n1', expectedOutput: '0', isHidden: true },
    ],
  },
  {
    title: 'Product of Array Except Self',
    slug: 'product-of-array-except-self',
    difficulty: 'MEDIUM' as const,
    description:
      'For each index, calculate the product of every array element except the element at that index. Do not use division. Print the resulting array.',
    constraints:
      '2 <= N <= 100000\n-30 <= A[i] <= 30\nThe final products fit in a signed 64-bit integer.',
    tags: ['Arrays', 'Prefix Sum', 'Suffix Product'],
    examples: [
      {
        input: '4\n1 2 3 4',
        output: '24 12 8 6',
        explanation: 'Each position contains the product of all other positions.',
      },
    ],
    testCases: [
      { input: '4\n1 2 3 4', expectedOutput: '24 12 8 6', isHidden: false },
      { input: '3\n-1 1 0', expectedOutput: '0 0 -1', isHidden: true },
      { input: '4\n2 3 4 5', expectedOutput: '60 40 30 24', isHidden: true },
    ],
  },
  {
    title: 'Longest Substring Without Repeated Characters',
    slug: 'longest-substring-without-repeated-characters',
    difficulty: 'MEDIUM' as const,
    description:
      'Given a string, find the length of its longest contiguous substring in which every character appears at most once. The input contains visible ASCII characters without spaces.',
    constraints: '0 <= |S| <= 200000',
    tags: ['Strings', 'Hashing', 'Sliding Window'],
    examples: [{ input: 'abcabcbb', output: '3', explanation: 'The substring abc has length 3.' }],
    testCases: [
      { input: 'abcabcbb', expectedOutput: '3', isHidden: false },
      { input: 'bbbbb', expectedOutput: '1', isHidden: true },
      { input: 'pwwkew', expectedOutput: '3', isHidden: true },
      { input: '\n', expectedOutput: '0', isHidden: true },
    ],
  },

  {
    title: 'Best Time to Buy and Sell Stock',
    slug: 'best-time-to-buy-and-sell-stock',
    difficulty: 'EASY' as const,
    description:
      'Given daily stock prices, choose one day to buy and a later day to sell. Find the maximum possible profit. If no positive profit is possible, print 0.',
    constraints: '1 <= N <= 200000\n0 <= prices[i] <= 10^9',
    tags: ['Arrays', 'Greedy'],
    examples: [
      {
        input: '6\n7 1 5 3 6 4',
        output: '5',
        explanation: 'Buying at 1 and selling later at 6 gives profit 5.',
      },
    ],
    testCases: [
      { input: '6\n7 1 5 3 6 4', expectedOutput: '5', isHidden: false },
      { input: '5\n7 6 4 3 1', expectedOutput: '0', isHidden: true },
      { input: '5\n2 4 1 8 3', expectedOutput: '7', isHidden: true },
    ],
  },
  {
    title: 'Contains Duplicate',
    slug: 'contains-duplicate',
    difficulty: 'EASY' as const,
    description:
      'Given an integer array, determine whether at least one value occurs more than once. Print YES if a duplicate exists; otherwise print NO.',
    constraints: '1 <= N <= 200000\n-10^9 <= A[i] <= 10^9',
    tags: ['Arrays', 'Hashing', 'Easy'],
    examples: [{ input: '5\n1 2 3 1 5', output: 'YES', explanation: 'The value 1 occurs twice.' }],
    testCases: [
      { input: '5\n1 2 3 1 5', expectedOutput: 'YES', isHidden: false },
      { input: '4\n1 2 3 4', expectedOutput: 'NO', isHidden: true },
      { input: '3\n-1 -1 0', expectedOutput: 'YES', isHidden: true },
    ],
  },
  {
    title: 'Intersection of Two Arrays',
    slug: 'intersection-of-two-arrays',
    difficulty: 'EASY' as const,
    description:
      'Given two integer arrays, print their distinct common values in increasing order. If there is no common value, print an empty line.',
    constraints: '0 <= N, M <= 100000\n-10^9 <= A[i], B[i] <= 10^9',
    tags: ['Arrays', 'Hashing', 'Sorting'],
    examples: [
      {
        input: '5 4\n4 9 5 4 8\n9 4 9 8',
        output: '4 8 9',
        explanation: 'The distinct values present in both arrays are 4, 8 and 9.',
      },
    ],
    testCases: [
      { input: '5 4\n4 9 5 4 8\n9 4 9 8', expectedOutput: '4 8 9', isHidden: false },
      { input: '3 2\n1 2 3\n4 5', expectedOutput: '', isHidden: true },
      { input: '3 3\n1 1 2\n1 2 2', expectedOutput: '1 2', isHidden: true },
    ],
  },
  {
    title: 'Union of Two Sorted Arrays',
    slug: 'union-of-two-sorted-arrays',
    difficulty: 'EASY' as const,
    description:
      'Given two arrays sorted in non-decreasing order, print every distinct value present in either array, in increasing order.',
    constraints: '0 <= N, M <= 100000\n-10^9 <= A[i], B[i] <= 10^9',
    tags: ['Arrays', 'Two Pointers', 'Sorting'],
    examples: [
      {
        input: '5 4\n1 2 2 3 5\n2 3 4 5',
        output: '1 2 3 4 5',
        explanation: 'Each value is printed once in sorted order.',
      },
    ],
    testCases: [
      { input: '5 4\n1 2 2 3 5\n2 3 4 5', expectedOutput: '1 2 3 4 5', isHidden: false },
      { input: '0 3\n\n1 1 2', expectedOutput: '1 2', isHidden: true },
      { input: '3 0\n4 4 6\n', expectedOutput: '4 6', isHidden: true },
    ],
  },
  {
    title: 'Rearrange Array by Sign',
    slug: 'rearrange-array-by-sign',
    difficulty: 'MEDIUM' as const,
    description:
      'An array contains equal numbers of positive and negative values. Rearrange it so that signs alternate, starting with a positive value, while preserving the relative order within each sign group.',
    constraints:
      '2 <= N <= 200000\nN is even\nA[i] != 0\nThe number of positive and negative values is equal.',
    tags: ['Arrays', 'Two Pointers'],
    examples: [
      {
        input: '6\n3 1 -2 -5 2 -4',
        output: '3 -2 1 -5 2 -4',
        explanation:
          'Positive and negative values alternate while retaining their respective order.',
      },
    ],
    testCases: [
      { input: '6\n3 1 -2 -5 2 -4', expectedOutput: '3 -2 1 -5 2 -4', isHidden: false },
      { input: '4\n-1 2 -3 4', expectedOutput: '2 -1 4 -3', isHidden: true },
      { input: '2\n5 -8', expectedOutput: '5 -8', isHidden: true },
    ],
  },
  {
    title: 'Sort Colors',
    slug: 'sort-colors',
    difficulty: 'MEDIUM' as const,
    description:
      'An array contains only 0, 1 and 2. Sort it in non-decreasing order without using a library sorting function.',
    constraints: '1 <= N <= 200000\nA[i] is one of 0, 1 or 2.',
    tags: ['Arrays', 'Two Pointers', 'Sorting'],
    examples: [
      {
        input: '6\n2 0 2 1 1 0',
        output: '0 0 1 1 2 2',
        explanation: 'All values are grouped in increasing order.',
      },
    ],
    testCases: [
      { input: '6\n2 0 2 1 1 0', expectedOutput: '0 0 1 1 2 2', isHidden: false },
      { input: '3\n2 2 2', expectedOutput: '2 2 2', isHidden: true },
      { input: '5\n1 0 1 0 1', expectedOutput: '0 0 1 1 1', isHidden: true },
    ],
  },
  {
    title: 'Longest Subarray With Sum K',
    slug: 'longest-subarray-with-sum-k',
    difficulty: 'MEDIUM' as const,
    description:
      'Given an integer array and a target K, find the maximum length of a non-empty contiguous subarray whose sum equals K. Values may be negative, zero or positive. Print 0 if no such subarray exists.',
    constraints: '1 <= N <= 200000\n-10^9 <= A[i], K <= 10^9',
    tags: ['Arrays', 'Hashing', 'Prefix Sum'],
    examples: [
      {
        input: '6 5\n1 -1 5 -2 3 2',
        output: '4',
        explanation:
          'The subarray 1, -1, 5, -2 has sum 3, while -1, 5, -2, 3 sums to 5 and has length 4.',
      },
    ],
    testCases: [
      { input: '6 5\n1 -1 5 -2 3 2', expectedOutput: '4', isHidden: false },
      { input: '4 0\n1 -1 2 -2', expectedOutput: '4', isHidden: true },
      { input: '3 10\n1 2 3', expectedOutput: '0', isHidden: true },
    ],
  },
  {
    title: 'Maximum Product Subarray',
    slug: 'maximum-product-subarray',
    difficulty: 'MEDIUM' as const,
    description:
      'Find the largest product obtainable from any non-empty contiguous subarray of the given integer array.',
    constraints: '1 <= N <= 200000\n-10 <= A[i] <= 10',
    tags: ['Arrays', 'Dynamic Programming'],
    examples: [
      { input: '4\n2 3 -2 4', output: '6', explanation: 'The subarray 2, 3 has product 6.' },
    ],
    testCases: [
      { input: '4\n2 3 -2 4', expectedOutput: '6', isHidden: false },
      { input: '3\n-2 0 -1', expectedOutput: '0', isHidden: true },
      { input: '3\n-2 3 -4', expectedOutput: '24', isHidden: true },
    ],
  },
  {
    title: 'Container With Most Water',
    slug: 'container-with-most-water',
    difficulty: 'MEDIUM' as const,
    description:
      'Given non-negative heights, choose two different positions as container walls. The amount of water is the distance between them multiplied by the smaller height. Find the maximum possible amount.',
    constraints: '2 <= N <= 200000\n0 <= height[i] <= 10^9',
    tags: ['Arrays', 'Two Pointers', 'Greedy'],
    examples: [
      {
        input: '9\n1 8 6 2 5 4 8 3 7',
        output: '49',
        explanation: 'Positions 1 and 8 form an area of 7 times 7.',
      },
    ],
    testCases: [
      { input: '9\n1 8 6 2 5 4 8 3 7', expectedOutput: '49', isHidden: false },
      { input: '2\n1 1', expectedOutput: '1', isHidden: true },
      { input: '4\n1 2 1 2', expectedOutput: '4', isHidden: true },
    ],
  },
  {
    title: 'Trapping Rain Water',
    slug: 'trapping-rain-water',
    difficulty: 'HARD' as const,
    description:
      'Given non-negative bar heights representing an elevation map, calculate the total amount of water that can be trapped after rainfall.',
    constraints: '1 <= N <= 200000\n0 <= height[i] <= 10^9',
    tags: ['Arrays', 'Two Pointers', 'Prefix Maximum'],
    examples: [
      {
        input: '12\n0 1 0 2 1 0 1 3 2 1 2 1',
        output: '6',
        explanation: 'The gaps between taller bars hold a total of 6 units of water.',
      },
    ],
    testCases: [
      { input: '12\n0 1 0 2 1 0 1 3 2 1 2 1', expectedOutput: '6', isHidden: false },
      { input: '3\n3 0 2', expectedOutput: '2', isHidden: true },
      { input: '4\n1 2 3 4', expectedOutput: '0', isHidden: true },
    ],
  },
  {
    title: 'Three Sum',
    slug: 'three-sum',
    difficulty: 'MEDIUM' as const,
    description:
      'Given an integer array, find all distinct triplets whose three values add up to zero. Print each triplet in increasing order, with triplets ordered lexicographically. Print NONE if no triplet exists.',
    constraints: '3 <= N <= 5000\n-10^9 <= A[i] <= 10^9',
    tags: ['Arrays', 'Two Pointers', 'Sorting'],
    examples: [
      {
        input: '6\n-1 0 1 2 -1 -4',
        output: '-1 -1 2\n-1 0 1',
        explanation: 'These are the two distinct triplets with sum zero.',
      },
    ],
    testCases: [
      { input: '6\n-1 0 1 2 -1 -4', expectedOutput: '-1 -1 2\n-1 0 1', isHidden: false },
      { input: '3\n1 2 3', expectedOutput: 'NONE', isHidden: true },
      { input: '5\n0 0 0 0 0', expectedOutput: '0 0 0', isHidden: true },
    ],
  },
  {
    title: 'Four Sum',
    slug: 'four-sum',
    difficulty: 'MEDIUM' as const,
    description:
      'Given an integer array and target T, find all distinct quadruplets whose values add up to T. Print values within each quadruplet in increasing order and print quadruplets in lexicographical order. Print NONE if no answer exists.',
    constraints: '4 <= N <= 300\n-10^9 <= A[i], T <= 10^9',
    tags: ['Arrays', 'Two Pointers', 'Sorting'],
    examples: [
      {
        input: '6 0\n1 0 -1 0 -2 2',
        output: '-2 -1 1 2\n-2 0 0 2\n-1 0 0 1',
        explanation: 'The three distinct quadruplets each sum to zero.',
      },
    ],
    testCases: [
      {
        input: '6 0\n1 0 -1 0 -2 2',
        expectedOutput: '-2 -1 1 2\n-2 0 0 2\n-1 0 0 1',
        isHidden: false,
      },
      { input: '4 100\n1 2 3 4', expectedOutput: 'NONE', isHidden: true },
      { input: '5 8\n2 2 2 2 2', expectedOutput: '2 2 2 2', isHidden: true },
    ],
  },
  {
    title: 'Next Permutation',
    slug: 'next-permutation',
    difficulty: 'MEDIUM' as const,
    description:
      'Rearrange the given sequence into the next lexicographically greater permutation. If no greater permutation exists, rearrange it into the smallest possible order.',
    constraints: '1 <= N <= 200000\n-10^9 <= A[i] <= 10^9',
    tags: ['Arrays', 'Two Pointers'],
    examples: [
      {
        input: '3\n1 2 3',
        output: '1 3 2',
        explanation: 'This is the next permutation after 1, 2, 3.',
      },
    ],
    testCases: [
      { input: '3\n1 2 3', expectedOutput: '1 3 2', isHidden: false },
      { input: '3\n3 2 1', expectedOutput: '1 2 3', isHidden: true },
      { input: '3\n1 1 5', expectedOutput: '1 5 1', isHidden: true },
    ],
  },
  {
    title: 'Set Matrix Zeroes',
    slug: 'set-matrix-zeroes',
    difficulty: 'MEDIUM' as const,
    description:
      'Given a matrix, if any cell contains zero, set every cell in that cell’s row and column to zero. Apply all changes based on the original matrix.',
    constraints: '1 <= N, M <= 1000\n-10^9 <= A[i][j] <= 10^9',
    tags: ['Arrays', 'Matrix', 'In-place'],
    examples: [
      {
        input: '3 3\n1 1 1\n1 0 1\n1 1 1',
        output: '1 0 1\n0 0 0\n1 0 1',
        explanation: 'The middle row and middle column become zero.',
      },
    ],
    testCases: [
      { input: '3 3\n1 1 1\n1 0 1\n1 1 1', expectedOutput: '1 0 1\n0 0 0\n1 0 1', isHidden: false },
      { input: '2 3\n0 1 2\n3 4 5', expectedOutput: '0 0 0\n0 4 5', isHidden: true },
      { input: '2 2\n1 2\n3 4', expectedOutput: '1 2\n3 4', isHidden: true },
    ],
  },
  {
    title: 'Spiral Matrix Traversal',
    slug: 'spiral-matrix-traversal',
    difficulty: 'MEDIUM' as const,
    description:
      'Given a rectangular matrix, print all elements in clockwise spiral order, starting from the top-left cell.',
    constraints: '1 <= N, M <= 1000\n-10^9 <= A[i][j] <= 10^9',
    tags: ['Arrays', 'Matrix'],
    examples: [
      {
        input: '3 3\n1 2 3\n4 5 6\n7 8 9',
        output: '1 2 3 6 9 8 7 4 5',
        explanation: 'The outer boundary is visited before the center.',
      },
    ],
    testCases: [
      { input: '3 3\n1 2 3\n4 5 6\n7 8 9', expectedOutput: '1 2 3 6 9 8 7 4 5', isHidden: false },
      { input: '2 4\n1 2 3 4\n5 6 7 8', expectedOutput: '1 2 3 4 8 7 6 5', isHidden: true },
      { input: '1 4\n2 4 6 8', expectedOutput: '2 4 6 8', isHidden: true },
    ],
  },
  {
    title: 'Rotate Matrix Clockwise',
    slug: 'rotate-matrix-clockwise',
    difficulty: 'MEDIUM' as const,
    description:
      'Given a square matrix, rotate it 90 degrees clockwise and print the resulting matrix.',
    constraints: '1 <= N <= 1000\n-10^9 <= A[i][j] <= 10^9',
    tags: ['Arrays', 'Matrix', 'In-place'],
    examples: [
      {
        input: '3\n1 2 3\n4 5 6\n7 8 9',
        output: '7 4 1\n8 5 2\n9 6 3',
        explanation: 'Each column becomes a row in reverse order.',
      },
    ],
    testCases: [
      { input: '3\n1 2 3\n4 5 6\n7 8 9', expectedOutput: '7 4 1\n8 5 2\n9 6 3', isHidden: false },
      { input: '2\n1 2\n3 4', expectedOutput: '3 1\n4 2', isHidden: true },
      { input: '1\n5', expectedOutput: '5', isHidden: true },
    ],
  },
  {
    title: 'Subarray Sum Divisible by K',
    slug: 'subarray-sum-divisible-by-k',
    difficulty: 'MEDIUM' as const,
    description:
      'Count the non-empty contiguous subarrays whose sum is divisible by the positive integer K. Array values may be negative.',
    constraints: '1 <= N <= 200000\n1 <= K <= 10^9\n-10^9 <= A[i] <= 10^9',
    tags: ['Arrays', 'Hashing', 'Prefix Sum'],
    examples: [
      {
        input: '6 5\n4 5 0 -2 -3 1',
        output: '7',
        explanation: 'Seven non-empty subarrays have sums divisible by 5.',
      },
    ],
    testCases: [
      { input: '6 5\n4 5 0 -2 -3 1', expectedOutput: '7', isHidden: false },
      { input: '3 3\n1 2 3', expectedOutput: '3', isHidden: true },
      { input: '3 1\n-1 0 1', expectedOutput: '6', isHidden: true },
    ],
  },
  {
    title: 'Top K Frequent Elements',
    slug: 'top-k-frequent-elements',
    difficulty: 'MEDIUM' as const,
    description:
      'Given an integer array and K, print the K values with highest frequencies. Break frequency ties by choosing the smaller value first. Print the selected values in that same order.',
    constraints: '1 <= N <= 200000\n1 <= K <= number of distinct values\n-10^9 <= A[i] <= 10^9',
    tags: ['Arrays', 'Hashing', 'Heap'],
    examples: [
      {
        input: '6 2\n1 1 1 2 2 3',
        output: '1 2',
        explanation: '1 appears three times and 2 appears twice.',
      },
    ],
    testCases: [
      { input: '6 2\n1 1 1 2 2 3', expectedOutput: '1 2', isHidden: false },
      { input: '5 2\n4 4 2 2 1', expectedOutput: '2 4', isHidden: true },
      { input: '4 1\n-1 -1 2 2', expectedOutput: '-1', isHidden: true },
    ],
  },

  {
    title: 'Linear Search',
    slug: 'linear-search',
    difficulty: 'EASY' as const,
    description:
      'Given an integer array and a target value, print the index of its first occurrence. Use zero-based indexing. Print -1 if the target is absent.',
    constraints: '1 <= N <= 200000\n-10^9 <= A[i], target <= 10^9',
    tags: ['Searching', 'Arrays', 'Easy'],
    examples: [
      {
        input: '5 7\n4 7 2 7 9',
        output: '1',
        explanation: 'The first occurrence of 7 is at index 1.',
      },
    ],
    testCases: [
      { input: '5 7\n4 7 2 7 9', expectedOutput: '1', isHidden: false },
      { input: '4 5\n1 2 3 4', expectedOutput: '-1', isHidden: true },
      { input: '1 8\n8', expectedOutput: '0', isHidden: true },
    ],
  },
  {
    title: 'Binary Search',
    slug: 'binary-search',
    difficulty: 'EASY' as const,
    description:
      'Given an array sorted in non-decreasing order and a target value, find an index containing the target using binary search. If the target occurs more than once, any matching index is valid. Print -1 if it is absent.',
    constraints: '1 <= N <= 200000\n-10^9 <= A[i], target <= 10^9',
    tags: ['Searching', 'Binary Search', 'Arrays'],
    examples: [
      {
        input: '6 9\n1 3 5 7 9 11',
        output: '4',
        explanation: 'The target 9 is present at index 4.',
      },
    ],
    testCases: [
      { input: '6 9\n1 3 5 7 9 11', expectedOutput: '4', isHidden: false },
      { input: '5 2\n1 3 5 7 9', expectedOutput: '-1', isHidden: true },
      { input: '1 4\n4', expectedOutput: '0', isHidden: true },
    ],
  },
  {
    title: 'First and Last Occurrence',
    slug: 'first-and-last-occurrence',
    difficulty: 'EASY' as const,
    description:
      'Given a sorted array and a target, find the first and last indices where the target occurs. Print both indices separated by a space. Print -1 -1 if the target is absent.',
    constraints: '1 <= N <= 200000\n-10^9 <= A[i], target <= 10^9',
    tags: ['Searching', 'Binary Search', 'Arrays'],
    examples: [
      {
        input: '8 2\n1 2 2 2 3 4 4 5',
        output: '1 3',
        explanation: 'The target 2 occurs from index 1 through index 3.',
      },
    ],
    testCases: [
      { input: '8 2\n1 2 2 2 3 4 4 5', expectedOutput: '1 3', isHidden: false },
      { input: '5 6\n1 2 3 4 5', expectedOutput: '-1 -1', isHidden: true },
      { input: '4 7\n7 7 7 7', expectedOutput: '0 3', isHidden: true },
    ],
  },
  {
    title: 'Search Insert Position',
    slug: 'search-insert-position',
    difficulty: 'EASY' as const,
    description:
      'Given a sorted array of distinct integers and a target, return the index where the target is found. If it is absent, return the index where it should be inserted to preserve sorted order.',
    constraints: '1 <= N <= 200000\n-10^9 <= A[i], target <= 10^9',
    tags: ['Searching', 'Binary Search', 'Arrays'],
    examples: [
      {
        input: '4 5\n1 3 6 8',
        output: '2',
        explanation: 'The target 5 belongs between 3 and 6, at index 2.',
      },
    ],
    testCases: [
      { input: '4 5\n1 3 6 8', expectedOutput: '2', isHidden: false },
      { input: '4 6\n1 3 6 8', expectedOutput: '2', isHidden: true },
      { input: '3 10\n1 4 7', expectedOutput: '3', isHidden: true },
    ],
  },
  {
    title: 'Floor and Ceil in a Sorted Array',
    slug: 'floor-and-ceil-in-sorted-array',
    difficulty: 'EASY' as const,
    description:
      'Given a sorted array and a value X, find the floor and ceil of X. The floor is the greatest array value less than or equal to X; the ceil is the smallest array value greater than or equal to X. Print floor and ceil in that order, using -1 when either does not exist.',
    constraints: '1 <= N <= 200000\n-10^9 <= A[i], X <= 10^9',
    tags: ['Searching', 'Binary Search', 'Arrays'],
    examples: [
      {
        input: '5 5\n1 2 4 6 8',
        output: '4 6',
        explanation: '4 is the greatest value at most 5, and 6 is the smallest value at least 5.',
      },
    ],
    testCases: [
      { input: '5 5\n1 2 4 6 8', expectedOutput: '4 6', isHidden: false },
      { input: '4 0\n1 3 5 7', expectedOutput: '-1 1', isHidden: true },
      { input: '4 9\n1 3 5 7', expectedOutput: '7 -1', isHidden: true },
    ],
  },
  {
    title: 'Search in Rotated Sorted Array',
    slug: 'search-in-rotated-sorted-array',
    difficulty: 'MEDIUM' as const,
    description:
      'A strictly increasing array has been rotated at an unknown pivot. Given the rotated array and a target, find its index using O(log N) time. Print -1 if the target is absent.',
    constraints: '1 <= N <= 200000\nAll array values are distinct\n-10^9 <= A[i], target <= 10^9',
    tags: ['Searching', 'Binary Search', 'Arrays'],
    examples: [
      {
        input: '7 0\n4 5 6 7 0 1 2',
        output: '4',
        explanation: 'The target 0 is located at index 4.',
      },
    ],
    testCases: [
      { input: '7 0\n4 5 6 7 0 1 2', expectedOutput: '4', isHidden: false },
      { input: '5 3\n4 5 1 2 3', expectedOutput: '4', isHidden: true },
      { input: '4 8\n6 7 1 2', expectedOutput: '-1', isHidden: true },
    ],
  },
  {
    title: 'Find a Peak Element',
    slug: 'find-a-peak-element',
    difficulty: 'MEDIUM' as const,
    description:
      'An element is a peak if it is strictly greater than its existing immediate neighbors. Treat values outside the array as negative infinity. Find and print the index of any peak element in O(log N) time.',
    constraints: '1 <= N <= 200000\n-10^9 <= A[i] <= 10^9\nAdjacent elements are always different',
    tags: ['Searching', 'Binary Search', 'Arrays'],
    examples: [
      {
        input: '4\n1 3 2 1',
        output: '1',
        explanation: 'The value 3 is greater than both of its neighbors.',
      },
    ],
    testCases: [
      { input: '4\n1 3 2 1', expectedOutput: '1', isHidden: false },
      { input: '5\n1 2 3 4 5', expectedOutput: '4', isHidden: true },
      { input: '5\n5 4 3 2 1', expectedOutput: '0', isHidden: true },
    ],
  },
  {
    title: 'Integer Square Root',
    slug: 'integer-square-root',
    difficulty: 'EASY' as const,
    description:
      'Given a non-negative integer X, find the greatest integer R such that R multiplied by R is less than or equal to X. Do not use a built-in square-root function.',
    constraints: '0 <= X <= 10^18',
    tags: ['Searching', 'Binary Search', 'Math'],
    examples: [
      {
        input: '27',
        output: '5',
        explanation: '5 squared is 25, while 6 squared is greater than 27.',
      },
    ],
    testCases: [
      { input: '27', expectedOutput: '5', isHidden: false },
      { input: '0', expectedOutput: '0', isHidden: true },
      { input: '1000000000000000000', expectedOutput: '1000000000', isHidden: true },
    ],
  },
  {
    title: 'Search in a Sorted Matrix',
    slug: 'search-in-a-sorted-matrix',
    difficulty: 'MEDIUM' as const,
    description:
      'Given a matrix where every row is sorted in increasing order and the first element of each row is greater than the last element of the previous row, determine whether X exists. Print 1 if found, otherwise print 0. Aim for O(log(N*M)) time.',
    constraints: '1 <= N, M <= 1000\n-10^9 <= matrix[i][j], X <= 10^9',
    tags: ['Searching', 'Binary Search', 'Matrix'],
    examples: [
      {
        input: '3 4 9\n1 3 5 7\n10 11 16 20\n23 30 34 60',
        output: '0',
        explanation: 'The value 9 does not occur in the matrix.',
      },
    ],
    testCases: [
      { input: '3 4 9\n1 3 5 7\n10 11 16 20\n23 30 34 60', expectedOutput: '0', isHidden: false },
      { input: '3 4 16\n1 3 5 7\n10 11 16 20\n23 30 34 60', expectedOutput: '1', isHidden: true },
      { input: '1 1 -5\n-5', expectedOutput: '1', isHidden: true },
    ],
  },
  {
    title: 'Find the Nth Root of an Integer',
    slug: 'find-nth-root-of-integer',
    difficulty: 'MEDIUM' as const,
    description:
      'Given positive integers N and M, find an integer X such that X raised to the power N equals M. Print X if it exists, otherwise print -1. Use an approach that avoids integer overflow.',
    constraints: '1 <= N <= 60\n1 <= M <= 10^18',
    tags: ['Searching', 'Binary Search', 'Math'],
    examples: [{ input: '3 27', output: '3', explanation: '3 raised to the power 3 equals 27.' }],
    testCases: [
      { input: '3 27', expectedOutput: '3', isHidden: false },
      { input: '2 20', expectedOutput: '-1', isHidden: true },
      { input: '1 999999', expectedOutput: '999999', isHidden: true },
    ],
  },

  {
    title: 'Lower Bound',
    slug: 'lower-bound',
    difficulty: 'EASY' as const,
    description:
      'Given a sorted array and a value X, find the smallest index whose element is greater than or equal to X. If no such element exists, print N.',
    constraints: '1 <= N <= 200000\n-10^9 <= A[i], X <= 10^9',
    tags: ['Searching', 'Binary Search', 'Arrays'],
    examples: [
      {
        input: '5 4\n1 2 4 4 7',
        output: '2',
        explanation: 'Index 2 is the first position containing a value at least 4.',
      },
    ],
    testCases: [
      { input: '5 4\n1 2 4 4 7', expectedOutput: '2', isHidden: false },
      { input: '4 0\n1 3 5 7', expectedOutput: '0', isHidden: true },
      { input: '3 10\n1 4 7', expectedOutput: '3', isHidden: true },
    ],
  },
  {
    title: 'Upper Bound',
    slug: 'upper-bound',
    difficulty: 'EASY' as const,
    description:
      'Given a sorted array and a value X, find the smallest index whose element is strictly greater than X. If no such element exists, print N.',
    constraints: '1 <= N <= 200000\n-10^9 <= A[i], X <= 10^9',
    tags: ['Searching', 'Binary Search', 'Arrays'],
    examples: [
      {
        input: '5 4\n1 2 4 4 7',
        output: '4',
        explanation: 'Index 4 is the first position containing a value greater than 4.',
      },
    ],
    testCases: [
      { input: '5 4\n1 2 4 4 7', expectedOutput: '4', isHidden: false },
      { input: '4 0\n1 3 5 7', expectedOutput: '0', isHidden: true },
      { input: '3 7\n1 4 7', expectedOutput: '3', isHidden: true },
    ],
  },
  {
    title: 'Count Occurrences in Sorted Array',
    slug: 'count-occurrences-in-sorted-array',
    difficulty: 'EASY' as const,
    description:
      'Given a sorted array and a target value X, count how many times X appears. Your solution should run in O(log N) time.',
    constraints: '1 <= N <= 200000\n-10^9 <= A[i], X <= 10^9',
    tags: ['Searching', 'Binary Search', 'Arrays'],
    examples: [
      { input: '7 2\n1 2 2 2 3 4 5', output: '3', explanation: 'The value 2 occurs three times.' },
    ],
    testCases: [
      { input: '7 2\n1 2 2 2 3 4 5', expectedOutput: '3', isHidden: false },
      { input: '5 8\n1 2 3 4 5', expectedOutput: '0', isHidden: true },
      { input: '4 6\n6 6 6 6', expectedOutput: '4', isHidden: true },
    ],
  },
  {
    title: 'Search in Nearly Sorted Array',
    slug: 'search-in-nearly-sorted-array',
    difficulty: 'MEDIUM' as const,
    description:
      'An array was originally sorted in strictly increasing order, but each element may have moved by at most one position from its original index. Given a target X, find and print its index, or -1 if absent. Use O(log N) time.',
    constraints: '1 <= N <= 200000\nAll elements are distinct\n-10^9 <= A[i], X <= 10^9',
    tags: ['Searching', 'Binary Search', 'Arrays'],
    examples: [
      { input: '5 3\n2 1 3 5 4', output: '2', explanation: 'The target 3 is present at index 2.' },
    ],
    testCases: [
      { input: '5 3\n2 1 3 5 4', expectedOutput: '2', isHidden: false },
      { input: '5 6\n2 1 3 5 4', expectedOutput: '-1', isHidden: true },
      { input: '1 9\n9', expectedOutput: '0', isHidden: true },
    ],
  },
  {
    title: 'Find Minimum in Rotated Sorted Array',
    slug: 'find-minimum-in-rotated-sorted-array',
    difficulty: 'MEDIUM' as const,
    description:
      'A strictly increasing array has been rotated an unknown number of positions. Find and print its minimum element in O(log N) time.',
    constraints: '1 <= N <= 200000\nAll elements are distinct\n-10^9 <= A[i] <= 10^9',
    tags: ['Searching', 'Binary Search', 'Arrays'],
    examples: [{ input: '5\n4 5 1 2 3', output: '1', explanation: 'The smallest value is 1.' }],
    testCases: [
      { input: '5\n4 5 1 2 3', expectedOutput: '1', isHidden: false },
      { input: '4\n1 2 3 4', expectedOutput: '1', isHidden: true },
      { input: '3\n7 2 5', expectedOutput: '2', isHidden: true },
    ],
  },
  {
    title: 'Rotation Count in Sorted Array',
    slug: 'rotation-count-in-sorted-array',
    difficulty: 'MEDIUM' as const,
    description:
      'A strictly increasing array has been rotated to the right by K positions. Determine and print K, the number of right rotations performed. The array contains distinct values. Use O(log N) time.',
    constraints: '1 <= N <= 200000\nAll elements are distinct\n-10^9 <= A[i] <= 10^9',
    tags: ['Searching', 'Binary Search', 'Arrays'],
    examples: [
      {
        input: '5\n4 5 1 2 3',
        output: '2',
        explanation: 'The original sorted array was rotated right by 2 positions.',
      },
    ],
    testCases: [
      { input: '5\n4 5 1 2 3', expectedOutput: '2', isHidden: false },
      { input: '4\n1 2 3 4', expectedOutput: '0', isHidden: true },
      { input: '3\n2 3 1', expectedOutput: '1', isHidden: true },
    ],
  },
  {
    title: 'Single Element in Sorted Array',
    slug: 'single-element-in-sorted-array',
    difficulty: 'MEDIUM' as const,
    description:
      'A sorted array contains pairs of equal values, except for exactly one value that appears once. Find and print the unique value in O(log N) time and O(1) extra space.',
    constraints: '1 <= N <= 200001\nN is odd\n-10^9 <= A[i] <= 10^9',
    tags: ['Searching', 'Binary Search', 'Arrays'],
    examples: [
      {
        input: '7\n1 1 2 3 3 4 4',
        output: '2',
        explanation: 'Only the value 2 appears exactly once.',
      },
    ],
    testCases: [
      { input: '7\n1 1 2 3 3 4 4', expectedOutput: '2', isHidden: false },
      { input: '5\n1 1 2 2 9', expectedOutput: '9', isHidden: true },
      { input: '1\n-7', expectedOutput: '-7', isHidden: true },
    ],
  },
  {
    title: 'Median of Two Sorted Arrays',
    slug: 'median-of-two-sorted-arrays',
    difficulty: 'HARD' as const,
    description:
      'Given two non-empty arrays sorted in non-decreasing order, find the median of all their elements combined. Aim for O(log(min(N, M))) time. Print an integer when the median is whole, otherwise print one decimal digit ending in .5.',
    constraints: '1 <= N, M <= 100000\n-10^9 <= A[i], B[i] <= 10^9',
    tags: ['Searching', 'Binary Search', 'Arrays'],
    examples: [
      {
        input: '2 2\n1 3\n2 4',
        output: '2.5',
        explanation: 'The combined sorted array is 1, 2, 3, 4, so its median is 2.5.',
      },
    ],
    testCases: [
      { input: '2 2\n1 3\n2 4', expectedOutput: '2.5', isHidden: false },
      { input: '2 1\n1 2\n3', expectedOutput: '2', isHidden: true },
      { input: '1 3\n-5\n-2 0 8', expectedOutput: '-2', isHidden: true },
    ],
  },
  {
    title: 'Kth Element of Two Sorted Arrays',
    slug: 'kth-element-of-two-sorted-arrays',
    difficulty: 'HARD' as const,
    description:
      'Given two arrays sorted in non-decreasing order and a 1-based integer K, find the Kth smallest element in the combined sorted sequence. Aim for O(log(min(N, M))) time.',
    constraints: '1 <= N, M <= 100000\n1 <= K <= N + M\n-10^9 <= A[i], B[i] <= 10^9',
    tags: ['Searching', 'Binary Search', 'Arrays'],
    examples: [
      {
        input: '3 3 4\n2 3 6\n1 4 8',
        output: '4',
        explanation: 'The combined sorted sequence is 1, 2, 3, 4, 6, 8.',
      },
    ],
    testCases: [
      { input: '3 3 4\n2 3 6\n1 4 8', expectedOutput: '4', isHidden: false },
      { input: '2 2 1\n1 5\n2 3', expectedOutput: '1', isHidden: true },
      { input: '1 3 4\n10\n1 2 3', expectedOutput: '10', isHidden: true },
    ],
  },
  {
    title: 'Minimum Days to Make Bouquets',
    slug: 'minimum-days-to-make-bouquets',
    difficulty: 'MEDIUM' as const,
    description:
      'There are N flowers in a row. Flower i blooms on day bloom[i]. You need to make M bouquets, each using exactly K adjacent flowers. A flower can be used in only one bouquet. Find the minimum day when all bouquets can be made. Print -1 if it is impossible.',
    constraints: '1 <= N <= 200000\n1 <= M, K <= 200000\n1 <= bloom[i] <= 10^9',
    tags: ['Searching', 'Binary Search', 'Greedy'],
    examples: [
      {
        input: '5 3 1\n1 10 3 10 2',
        output: '3',
        explanation:
          'By day 3, three flowers have bloomed and can form three single-flower bouquets.',
      },
    ],
    testCases: [
      { input: '5 3 1\n1 10 3 10 2', expectedOutput: '3', isHidden: false },
      { input: '5 3 2\n1 10 3 10 2', expectedOutput: '-1', isHidden: true },
      { input: '6 2 3\n7 7 7 7 12 7', expectedOutput: '12', isHidden: true },
    ],
  },
];

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is required');
  }

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });

  try {
    const author = await prisma.user.findFirst({
      where: { isSuperAdmin: true, status: 'ACTIVE' },
      select: { id: true },
    });

    if (!author) {
      throw new Error('No ACTIVE Super Admin found. Run the existing bootstrap seed first.');
    }

    let created = 0;
    let skipped = 0;

    for (const item of problems) {
      const existing = await prisma.problem.findUnique({
        where: { slug: item.slug },
        select: { id: true },
      });

      if (existing) {
        skipped += 1;
        continue;
      }

      const tags = await Promise.all(
        item.tags.map((name) => {
          const slug = name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
          return prisma.tag.upsert({
            where: { slug },
            update: {},
            create: { name, slug },
          });
        }),
      );

      await prisma.problem.create({
        data: {
          title: item.title,
          slug: item.slug,
          description: item.description,
          constraints: item.constraints,
          difficulty: item.difficulty,
          status: 'PUBLISHED',
          publishedAt: new Date(),
          createdById: author.id,
          examples: { create: item.examples },
          testCases: {
            create: item.testCases.map((testCase, order) => ({
              ...testCase,
              points: 1,
              order,
            })),
          },
          tags: {
            create: tags.map((tag) => ({ tag: { connect: { id: tag.id } } })),
          },
        },
      });

      created += 1;
      process.stdout.write(`Created: ${item.slug}\n`);
    }

    process.stdout.write(`Problem bank seed complete. Created: ${created}, skipped: ${skipped}\n`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error('Problem bank seed failed:', error);
  process.exitCode = 1;
});
