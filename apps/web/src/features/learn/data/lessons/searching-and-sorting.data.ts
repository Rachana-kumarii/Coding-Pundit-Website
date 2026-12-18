import type { Lesson } from '../../interfaces/lesson.interface';

import {
  BINARY_SAMPLE,
  BUBBLE_SAMPLE,
  INSERTION_SAMPLE,
  LINEAR_SAMPLE,
  MERGE_SAMPLE,
  QUICK_SAMPLE,
  SELECTION_SAMPLE,
} from './searching-and-sorting.samples.data';

export const SEARCHING_AND_SORTING: Lesson = {
  slug: 'searching-and-sorting',
  trackId: 'dsa',
  title: 'Searching and Sorting',
  description: 'Watch seven classic algorithms work, one step at a time.',
  topics: [
    {
      id: 'linear-search',
      title: 'Linear search',
      blocks: [
        {
          type: 'text',
          text: 'Check each item from the start until you find it. Works on any list, in any order. O(n) time, O(1) space.',
        },
        { type: 'player', algorithm: 'linear-search', values: [7, 3, 9, 4, 6], target: 4 },
        { type: 'code', isCollapsed: true, ...LINEAR_SAMPLE },
      ],
    },
    {
      id: 'binary-search',
      title: 'Binary search',
      blocks: [
        {
          type: 'text',
          text: 'Only for sorted lists. Look at the middle. Too small? Throw away the left half. Too big? Throw away the right half. Repeat. O(log n) time: a million items take at most 20 looks.',
        },
        {
          type: 'player',
          algorithm: 'binary-search',
          values: [3, 8, 12, 19, 25, 31, 40],
          target: 31,
        },
        { type: 'code', isCollapsed: true, ...BINARY_SAMPLE },
        {
          type: 'note',
          text: 'Common mistake: running it on a list that is not sorted. It will not crash, it will just give wrong answers.',
        },
      ],
    },
    {
      id: 'bubble-sort',
      title: 'Bubble sort',
      blocks: [
        {
          type: 'text',
          text: 'Compare neighbours and swap them if they are in the wrong order. After each pass, the biggest value has floated to the end. O(n²) time, O(1) space.',
        },
        { type: 'player', algorithm: 'bubble-sort', values: [5, 2, 8, 1, 6] },
        { type: 'code', isCollapsed: true, ...BUBBLE_SAMPLE },
      ],
    },
    {
      id: 'selection-sort',
      title: 'Selection sort',
      blocks: [
        {
          type: 'text',
          text: 'Find the smallest item and put it first. Then the smallest of the rest, and so on. O(n²) time, O(1) space, and very few swaps.',
        },
        { type: 'player', algorithm: 'selection-sort', values: [5, 2, 8, 1, 6] },
        { type: 'code', isCollapsed: true, ...SELECTION_SAMPLE },
      ],
    },
    {
      id: 'insertion-sort',
      title: 'Insertion sort',
      blocks: [
        {
          type: 'text',
          text: 'How you sort playing cards in your hand: take the next card and slide it left into place. O(n²) in the worst case, but close to O(n) when the list is almost sorted.',
        },
        { type: 'player', algorithm: 'insertion-sort', values: [5, 2, 8, 1, 6] },
        { type: 'code', isCollapsed: true, ...INSERTION_SAMPLE },
      ],
    },
    {
      id: 'merge-sort',
      title: 'Merge sort',
      blocks: [
        {
          type: 'text',
          text: 'Split the list in half until every piece has one item. Then merge the pieces back in order. Always O(n log n), but it needs O(n) extra space.',
        },
        {
          type: 'levels',
          rows: [
            { label: 'Start', groups: [[5, 2, 8, 1]] },
            {
              label: 'Split',
              groups: [
                [5, 2],
                [8, 1],
              ],
            },
            { label: 'Split', groups: [[5], [2], [8], [1]] },
            {
              label: 'Merge',
              groups: [
                [2, 5],
                [1, 8],
              ],
            },
            { label: 'Merge', groups: [[1, 2, 5, 8]] },
          ],
        },
        { type: 'code', isCollapsed: true, ...MERGE_SAMPLE },
      ],
    },
    {
      id: 'quick-sort',
      title: 'Quick sort',
      blocks: [
        {
          type: 'text',
          text: 'Pick one item as the pivot. Put smaller items on its left and the rest on its right. The pivot is now in its final place, so do the same to each side. O(n log n) on average, O(n²) if the pivots are unlucky.',
        },
        {
          type: 'levels',
          rows: [
            { label: 'Pivot is 4', groups: [[7, 2, 6, 1, 4]] },
            { label: 'Split around 4', groups: [[2, 1], [4], [7, 6]] },
            { label: 'Sort each side', groups: [[1, 2], [4], [6, 7]] },
            { label: 'Done', groups: [[1, 2, 4, 6, 7]] },
          ],
        },
        { type: 'code', isCollapsed: true, ...QUICK_SAMPLE },
        {
          type: 'note',
          text: 'With the last item as pivot, an already sorted list is the worst case. Picking a random pivot makes that very unlikely.',
        },
      ],
    },
    {
      id: 'compare',
      title: 'Which one to use',
      blocks: [
        {
          type: 'table',
          head: ['Algorithm', 'Average', 'Worst', 'Extra space', 'Keeps equal items in order'],
          rows: [
            ['Bubble', 'O(n²)', 'O(n²)', 'O(1)', 'Yes'],
            ['Selection', 'O(n²)', 'O(n²)', 'O(1)', 'No'],
            ['Insertion', 'O(n²)', 'O(n²)', 'O(1)', 'Yes'],
            ['Merge', 'O(n log n)', 'O(n log n)', 'O(n)', 'Yes'],
            ['Quick', 'O(n log n)', 'O(n²)', 'O(log n) average', 'No'],
          ],
        },
        {
          type: 'note',
          text: 'In real code, use the built-in one: Arrays.sort in Java, sort in C++, sorted in Python. Learn these so you know what it costs and can answer when asked.',
        },
      ],
    },
  ],
  starterCode: BINARY_SAMPLE.code.Java,
  quiz: [
    {
      question: 'The list is not sorted and you search it once. What do you use?',
      options: ['Binary search', 'Linear search', 'Merge sort, then binary search', 'Quick sort'],
      answer: 1,
      explanation: 'Sorting first costs O(n log n). One linear pass is only O(n).',
    },
    {
      question: 'Binary search on 1,000 sorted items needs at most about how many looks?',
      options: ['10', '100', '500', '1,000'],
      answer: 0,
      explanation: 'Each look halves what is left: 1,000, 500, 250… about 10 halvings.',
    },
    {
      question: 'Which sort is best for a list that is already almost sorted?',
      options: [
        'Selection sort',
        'Insertion sort',
        'Quick sort with the last item as pivot',
        'All equal',
      ],
      answer: 1,
      explanation: 'Each item only moves a little, so insertion sort is close to O(n).',
    },
    {
      question: 'What does merge sort pay for always being O(n log n)?',
      options: ['It can be wrong', 'It needs extra memory', 'It only sorts numbers', 'Nothing'],
      answer: 1,
      explanation: 'Merging needs a second array, so it uses O(n) extra space.',
    },
  ],
  practice: [
    {
      title: 'Merge two sorted arrays',
      difficulty: 'EASY',
      description: 'Combine two sorted arrays into one sorted array.',
      example: 'Input: [1, 4, 7], [2, 3, 9]\nOutput: [1, 2, 3, 4, 7, 9]',
      hint: 'The next smallest value is always at the front of one of the two arrays.',
      solution:
        'Keep one pointer in each array. Take the smaller value, move that pointer, and copy what is left at the end. O(n + m).',
    },
    {
      title: 'First and last position',
      difficulty: 'MEDIUM',
      description: 'In a sorted array with repeats, find the first and last index of a target.',
      example: 'Input: [5, 7, 7, 8, 8, 10], target = 8\nOutput: [3, 4]',
      hint: 'When you find the target, do not stop. Keep looking on one side.',
      solution:
        'Run binary search twice. The first time, keep searching left after a match. The second time, keep searching right. O(log n).',
    },
    {
      title: 'Sort an array of 0s, 1s and 2s',
      difficulty: 'MEDIUM',
      description: 'Sort it in one pass, without a library sort.',
      example: 'Input: [2, 0, 2, 1, 1, 0]\nOutput: [0, 0, 1, 1, 2, 2]',
      hint: 'Send 0s to the front, 2s to the back, and leave 1s in the middle.',
      solution:
        'Use low, mid and high. On 0 swap with low and move both. On 1 move mid. On 2 swap with high and move only high. O(n).',
    },
  ],
};
