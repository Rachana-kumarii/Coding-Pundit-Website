import type { Lesson } from '../../interfaces/lesson.interface';

const TRAVERSE_JAVA = `public class Main {
    public static void main(String[] args) {
        int[] marks = {72, 88, 95, 61, 79};
        int highest = marks[0];

        for (int mark : marks) {
            if (mark > highest) {
                highest = mark;
            }
        }

        System.out.println("Highest: " + highest);
    }
}`;

export const INTRODUCTION_TO_DSA: Lesson = {
  slug: 'introduction-to-dsa',
  trackId: 'dsa',
  title: 'Introduction to DSA',
  description: 'What data structures and algorithms are, and how to think through a problem.',
  topics: [
    {
      id: 'what-is-dsa',
      title: 'What is DSA?',
      blocks: [
        {
          type: 'text',
          text: 'DSA stands for Data Structures and Algorithms. A data structure is how you keep your data. An algorithm is what you do with it.',
        },
        {
          type: 'text',
          text: 'You already use both. The contacts on your phone are kept in alphabetical order: that is the data structure. To find "Riya" you jump to R instead of scrolling from A: that is the algorithm. If the contacts were in random order, the same search would mean checking every name.',
        },
        {
          type: 'cards',
          items: [
            {
              title: 'Data structure',
              text: 'Where the data lives. Array, linked list, stack, queue, tree, graph.',
            },
            {
              title: 'Algorithm',
              text: 'The steps you follow. Searching, sorting, finding the shortest path.',
            },
          ],
        },
        {
          type: 'note',
          text: 'Why bother? The same problem can take a second or an hour depending on these two choices. It is also what most coding interviews and contests test.',
        },
      ],
    },
    {
      id: 'data-structures',
      title: 'What is a data structure?',
      blocks: [
        {
          type: 'text',
          text: 'It is a way of arranging data so the things you do often are quick. The simplest one is the array: boxes in a row, each with a number called its index. Counting starts at 0.',
        },
        {
          type: 'array',
          values: [10, 20, 30, 40, 50],
          caption:
            'The small number is the index. Index 2 holds 30, and you can reach it directly.',
        },
        {
          type: 'cards',
          items: [
            {
              title: 'Linear',
              text: 'Items stand in a line, one after another. Array, linked list, stack, queue.',
            },
            {
              title: 'Non-linear',
              text: 'Items branch or connect freely. Trees (like folders) and graphs (like a road map).',
            },
          ],
        },
      ],
    },
    {
      id: 'choosing',
      title: 'Which one should I use?',
      blocks: [
        {
          type: 'text',
          text: 'Do not memorise definitions. Ask what you need to do most often, then pick from here.',
        },
        {
          type: 'table',
          head: ['I need to…', 'Use', 'Seen in real life as'],
          rows: [
            ['Reach any item by its position', 'Array', 'Seats in a cinema row'],
            ['Add or remove at the front a lot', 'Linked list', 'Songs in a playlist'],
            ['Undo the last thing I did', 'Stack', 'Ctrl + Z'],
            ['Serve people in the order they came', 'Queue', 'Mess counter line'],
            ['Look something up by name', 'Hash map', 'Phone contacts'],
            ['Show things inside other things', 'Tree', 'Folders on a laptop'],
            ['Connect things to each other', 'Graph', 'Roads, friends on Instagram'],
          ],
        },
      ],
    },
    {
      id: 'algorithms',
      title: 'What is an algorithm?',
      blocks: [
        {
          type: 'text',
          text: 'An algorithm is a clear list of steps that always ends with an answer. Here is the simplest search there is: look at each box until you find 30. Press play.',
        },
        { type: 'player', algorithm: 'linear-search', values: [10, 20, 30, 40, 50], target: 30 },
        {
          type: 'text',
          text: 'A good algorithm is correct for every input, stops at some point, and does not waste work.',
        },
      ],
    },
    {
      id: 'approach',
      title: 'How to solve a problem',
      blocks: [
        {
          type: 'text',
          text: 'Stuck on a problem? Do these in order. Most people skip to step 4.',
        },
        {
          type: 'steps',
          items: [
            'Say the problem in your own words.',
            'Solve a small example by hand, on paper.',
            'Write down the steps you just did. That is your algorithm.',
            'Now turn those steps into code.',
            'Try the odd cases: empty input, one item, all items the same.',
            'Ask if it can be faster. The next lesson shows how.',
          ],
        },
      ],
    },
    {
      id: 'first-program',
      title: 'Your first program',
      blocks: [
        {
          type: 'text',
          text: 'Find the highest mark in a class. Remember the best one so far, look at every mark, and update it when you see a bigger one.',
        },
        {
          type: 'code',
          code: {
            Java: TRAVERSE_JAVA,
            'C++': `#include <iostream>
using namespace std;

int main() {
    int marks[] = {72, 88, 95, 61, 79};
    int highest = marks[0];

    for (int mark : marks) {
        if (mark > highest) {
            highest = mark;
        }
    }

    cout << "Highest: " << highest << endl;
    return 0;
}`,
            Python: `marks = [72, 88, 95, 61, 79]
highest = marks[0]

for mark in marks:
    if mark > highest:
        highest = mark

print("Highest:", highest)`,
          },
          output: 'Highest: 95',
        },
      ],
    },
  ],
  starterCode: TRAVERSE_JAVA,
  quiz: [
    {
      question: 'Your browser needs a Back button. Which structure fits?',
      options: ['Queue', 'Stack', 'Array', 'Graph'],
      answer: 1,
      explanation:
        'Back returns to the page you opened last. Last in, first out is exactly what a stack does.',
    },
    {
      question: 'What is the index of the first item in an array?',
      options: ['1', '-1', '0', 'It depends on the size'],
      answer: 2,
      explanation: 'In Java, C++ and Python, counting starts at 0.',
    },
    {
      question: 'Which of these is an algorithm?',
      options: [
        'A list of 50 names',
        'Steps to find a name in the list',
        'The Java language',
        'A hard disk',
      ],
      answer: 1,
      explanation: 'The list is data. The steps you follow to use it are the algorithm.',
    },
    {
      question: 'A printer gets five files. Which one should it print first?',
      options: ['The newest', 'The oldest', 'The largest', 'Any of them'],
      answer: 1,
      explanation: 'First come, first served. That is a queue: first in, first out.',
    },
  ],
  practice: [
    {
      title: 'Find the largest element',
      difficulty: 'EASY',
      description: 'Given an array of integers, return the largest one.',
      example: 'Input: [10, 25, 8, 40, 15]\nOutput: 40',
      hint: 'Assume the first element is the largest, then compare every element with it.',
      solution:
        'Set max to the first element. Go through the array and update max whenever you see something larger.',
    },
    {
      title: 'Reverse an array',
      difficulty: 'EASY',
      description: 'Reverse the elements without using another array.',
      example: 'Input: [1, 2, 3, 4, 5]\nOutput: [5, 4, 3, 2, 1]',
      hint: 'Use one pointer at the start and one at the end.',
      solution:
        'Swap the two elements, move the left pointer right and the right pointer left, and stop when they meet.',
    },
    {
      title: 'Second largest element',
      difficulty: 'EASY',
      description: 'Return the second largest distinct value in an array.',
      example: 'Input: [12, 35, 1, 10, 34, 35]\nOutput: 34',
      hint: 'Remember two values instead of one.',
      solution:
        'Keep first and second. When a value beats first, move first into second. Otherwise, if it is smaller than first but beats second, update second.',
    },
  ],
};
