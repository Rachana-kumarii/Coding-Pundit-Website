import type { PracticeDifficulty, PracticeProblem } from './DsaIntroductionSection.interface';

export const LESSON_TOPICS = [
  'What is DSA?',
  'What is a Data Structure?',
  'Types of Data Structures',
  'What is an Algorithm?',
  'Why is DSA Important?',
  'Problem-Solving Approach',
];

export const CODE_EXAMPLES = {
  Java: `public class Main {
    public static void main(String[] args) {
        int[] numbers = {10, 20, 30, 40, 50};

        for (int number : numbers) {
            System.out.println(number);
        }
    }
}`,
  'C++': `#include <iostream>
using namespace std;

int main() {
    int numbers[] = {10, 20, 30, 40, 50};

    for (int i = 0; i < 5; i++) {
        cout << numbers[i] << endl;
    }

    return 0;
}`,
  Python: `numbers = [10, 20, 30, 40, 50]

for number in numbers:
    print(number)`,
};

export const EXPECTED_OUTPUT = '10\n20\n30\n40\n50';

export const QUIZ_QUESTIONS = [
  {
    question: 'What does DSA stand for?',
    options: [
      'Data Software Application',
      'Data Structures and Algorithms',
      'Digital System Architecture',
      'Data Search Application',
    ],
    answer: 1,
    explanation:
      'DSA stands for Data Structures and Algorithms. It helps us organize data and solve problems efficiently.',
  },
  {
    question: 'Which data structure follows LIFO?',
    options: ['Queue', 'Array', 'Stack', 'Linked List'],
    answer: 2,
    explanation:
      'Stack follows Last In, First Out (LIFO). The last inserted element is removed first.',
  },
  {
    question: 'Which of these is an algorithm?',
    options: [
      'A step-by-step procedure to solve a problem',
      'A programming language',
      'A computer component',
      'A database',
    ],
    answer: 0,
    explanation: 'An algorithm is a finite sequence of well-defined steps used to solve a problem.',
  },
  {
    question: 'Which data structure follows FIFO?',
    options: ['Stack', 'Queue', 'Tree', 'Graph'],
    answer: 1,
    explanation:
      'Queue follows First In, First Out (FIFO). The first inserted element is removed first.',
  },
];

export const JAVA_TEMPLATE = `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Write your Java code here

        System.out.println("Hello, Coding Pundit!");
    }
}`;

export const PRACTICE_PROBLEMS: PracticeProblem[] = [
  {
    id: 1,
    title: 'Find the Largest Element',
    difficulty: 'Easy',
    topic: 'Arrays',
    description: 'Given an array of integers, find and return the largest element.',
    example: 'Input: [10, 25, 8, 40, 15]\nOutput: 40',
    hint: 'Assume the first element is the largest, then compare every element.',
    solution:
      'Initialize max with the first element. Traverse the array and update max whenever a larger element is found.',
  },
  {
    id: 2,
    title: 'Reverse an Array',
    difficulty: 'Easy',
    topic: 'Arrays',
    description: 'Given an array, reverse its elements without using another array.',
    example: 'Input: [1, 2, 3, 4, 5]\nOutput: [5, 4, 3, 2, 1]',
    hint: 'Use two pointers: one at the beginning and one at the end.',
    solution:
      'Swap the elements at both pointers, move the left pointer forward and the right pointer backward until they meet.',
  },
  {
    id: 3,
    title: 'Two Sum',
    difficulty: 'Medium',
    topic: 'Arrays',
    description:
      'Given an array and a target, return the indices of two numbers whose sum equals the target.',
    example: 'Input: nums = [2, 7, 11, 15], target = 9\nOutput: [0, 1]',
    hint: 'For each number, think about the value needed to reach the target.',
    solution:
      'Use a HashMap to store previously visited numbers and their indices. For each number, check whether target minus that number is already stored.',
  },
  {
    id: 4,
    title: 'Maximum Subarray Sum',
    difficulty: 'Medium',
    topic: 'Arrays',
    description: 'Find the maximum sum of a contiguous subarray.',
    example: 'Input: [-2, 1, -3, 4, -1, 2, 1]\nOutput: 6',
    hint: 'Consider Kadane’s algorithm. Decide whether to extend the current subarray or start a new one.',
    solution:
      'Maintain currentSum and maxSum. At each element, update currentSum to the maximum of the current element or currentSum plus the current element. Update maxSum.',
  },
  {
    id: 5,
    title: 'Trapping Rain Water',
    difficulty: 'Hard',
    topic: 'Arrays',
    description:
      'Given an array representing elevation heights, calculate how much rainwater can be trapped.',
    example: 'Input: [0, 1, 0, 2, 1, 0, 1, 3]\nOutput: 5',
    hint: 'Think about the maximum height to the left and right of each position.',
    solution:
      'Use two pointers with leftMax and rightMax. Process the side with the smaller height and accumulate the difference between its maximum boundary and current height.',
  },
  {
    id: 6,
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Hard',
    topic: 'Strings',
    description: 'Find the length of the longest substring that contains no repeated characters.',
    example: 'Input: "abcabcbb"\nOutput: 3',
    hint: 'Use a sliding window and track the last position of each character.',
    solution:
      'Maintain a window with two pointers. When a repeated character appears inside the current window, move the left pointer past its previous occurrence.',
  },
];

export const DIFFICULTY_STYLES: Record<PracticeDifficulty, string> = {
  Easy: 'text-green-600 bg-green-500/10',
  Medium: 'text-yellow-600 bg-yellow-500/10',
  Hard: 'text-red-600 bg-red-500/10',
};
