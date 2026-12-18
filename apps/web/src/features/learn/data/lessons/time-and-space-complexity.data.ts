import type { Lesson } from '../../interfaces/lesson.interface';

const DUPLICATE_JAVA = `import java.util.*;

public class Main {
    static boolean hasDuplicateSlow(int[] a) {
        for (int i = 0; i < a.length; i++) {
            for (int j = i + 1; j < a.length; j++) {
                if (a[i] == a[j]) return true;
            }
        }
        return false;
    }

    static boolean hasDuplicateFast(int[] a) {
        Set<Integer> seen = new HashSet<>();
        for (int value : a) {
            if (seen.contains(value)) return true;
            seen.add(value);
        }
        return false;
    }

    public static void main(String[] args) {
        int[] rolls = {4, 9, 2, 7, 9};
        System.out.println("Slow: " + hasDuplicateSlow(rolls));
        System.out.println("Fast: " + hasDuplicateFast(rolls));
    }
}`;

export const TIME_AND_SPACE_COMPLEXITY: Lesson = {
  slug: 'time-and-space-complexity',
  trackId: 'dsa',
  title: 'Time and Space Complexity',
  description: 'Tell whether your code is fast enough just by reading it.',
  topics: [
    {
      id: 'why',
      title: 'Why not just use a timer?',
      blocks: [
        {
          type: 'text',
          text: 'A timer measures your laptop, not your code. The same program runs faster on a gaming PC, and slower when twenty browser tabs are open.',
        },
        {
          type: 'text',
          text: 'So we count steps instead, and ask one question: when the input gets bigger, how much more work is there?',
        },
        {
          type: 'note',
          text: 'Example: you lost your ID card in one of 100 rooms. Checking each room is up to 100 steps. With 200 rooms it is up to 200 steps. The work grows with the number of rooms. That growth is the time complexity.',
        },
      ],
    },
    {
      id: 'big-o',
      title: 'Big O in plain words',
      blocks: [
        {
          type: 'text',
          text: 'Big O is a short way to write that growth. n is the size of the input. We usually describe the worst case, because that is what hurts.',
        },
        {
          type: 'table',
          head: ['Written as', 'Say it as', 'What it feels like'],
          rows: [
            ['O(1)', 'Constant', 'Switching on a light. Room size does not matter.'],
            [
              'O(log n)',
              'Logarithmic',
              'Opening a dictionary in the middle and halving each time.',
            ],
            ['O(n)', 'Linear', 'Reading every page of a book once.'],
            ['O(n log n)', 'Linearithmic', 'Sorting a pile of papers the smart way.'],
            ['O(n²)', 'Quadratic', 'Everyone in class shaking hands with everyone else.'],
          ],
        },
        {
          type: 'cards',
          items: [
            {
              title: 'Drop the constants',
              text: 'O(2n) is just O(n). Doubling n still doubles the work.',
            },
            {
              title: 'Keep the biggest part',
              text: 'O(n² + n) is O(n²). For large n, the small part stops mattering.',
            },
          ],
        },
      ],
    },
    {
      id: 'growth',
      title: 'How fast each one grows',
      blocks: [
        {
          type: 'text',
          text: 'For small inputs everything is fast. The gap opens as n grows, which is why code that passes on 10 items can hang on 1,00,000.',
        },
        { type: 'growth' },
        {
          type: 'table',
          head: ['Complexity', 'n = 10', 'n = 1,000', 'n = 1,00,000'],
          rows: [
            ['O(1)', '1', '1', '1'],
            ['O(log n)', '3', '10', '17'],
            ['O(n)', '10', '1,000', '1,00,000'],
            ['O(n log n)', '33', '9,966', '16,60,964'],
            ['O(n²)', '100', '10,00,000', '10,00,00,00,000'],
          ],
        },
        { type: 'text', text: 'These are rough step counts, with log meaning log base 2.' },
      ],
    },
    {
      id: 'reading-loops',
      title: 'Reading loops',
      blocks: [
        { type: 'text', text: 'You can read the complexity straight from the loops.' },
        {
          type: 'table',
          head: ['What you see', 'Complexity', 'Why'],
          rows: [
            ['No loop', 'O(1)', 'Same few steps every time'],
            ['One loop over n items', 'O(n)', 'One pass'],
            ['Two loops, one after the other', 'O(n)', 'n + n = 2n, and we drop the 2'],
            ['A loop inside a loop', 'O(n²)', 'n passes, each doing n steps'],
            [
              'A loop where i doubles, or n halves',
              'O(log n)',
              'It reaches the end in very few jumps',
            ],
            ['Halving inside a full loop', 'O(n log n)', 'n passes, each doing log n steps'],
          ],
        },
        {
          type: 'note',
          text: 'Watch for hidden loops. Calling list.contains(x) in Java, or x in my_list in Python, checks the items one by one. Inside another loop, that makes O(n²).',
        },
      ],
    },
    {
      id: 'faster',
      title: 'Making slow code fast',
      blocks: [
        {
          type: 'text',
          text: 'Does this list have a repeated roll number? The slow way compares every pair: O(n²). The fast way remembers what it has seen in a set, so one pass is enough: O(n) on average.',
        },
        {
          type: 'code',
          code: {
            Java: DUPLICATE_JAVA,
            'C++': `#include <iostream>
#include <unordered_set>
#include <vector>
using namespace std;

bool hasDuplicateSlow(const vector<int>& a) {
    for (size_t i = 0; i < a.size(); i++) {
        for (size_t j = i + 1; j < a.size(); j++) {
            if (a[i] == a[j]) return true;
        }
    }
    return false;
}

bool hasDuplicateFast(const vector<int>& a) {
    unordered_set<int> seen;
    for (int value : a) {
        if (seen.count(value)) return true;
        seen.insert(value);
    }
    return false;
}

int main() {
    vector<int> rolls = {4, 9, 2, 7, 9};
    cout << boolalpha;
    cout << "Slow: " << hasDuplicateSlow(rolls) << endl;
    cout << "Fast: " << hasDuplicateFast(rolls) << endl;
    return 0;
}`,
            Python: `def has_duplicate_slow(a):
    for i in range(len(a)):
        for j in range(i + 1, len(a)):
            if a[i] == a[j]:
                return True
    return False


def has_duplicate_fast(a):
    seen = set()
    for value in a:
        if value in seen:
            return True
        seen.add(value)
    return False


rolls = [4, 9, 2, 7, 9]
print("Slow:", str(has_duplicate_slow(rolls)).lower())
print("Fast:", str(has_duplicate_fast(rolls)).lower())`,
          },
          output: 'Slow: true\nFast: true',
        },
      ],
    },
    {
      id: 'space',
      title: 'Space complexity',
      blocks: [
        {
          type: 'text',
          text: 'Space complexity asks the same question about memory: how much extra do you need as n grows? The input itself is usually not counted.',
        },
        {
          type: 'table',
          head: ['What you use', 'Extra space'],
          rows: [
            ['A few variables', 'O(1)'],
            ['A copy of the array, or a set of everything seen', 'O(n)'],
            ['An n × n grid', 'O(n²)'],
            ['Recursion that goes n calls deep', 'O(n)'],
          ],
        },
        {
          type: 'note',
          text: 'You often trade one for the other. The fast duplicate check above used O(n) extra memory to save a lot of time. That is usually a good deal.',
        },
      ],
    },
    {
      id: 'limits',
      title: 'Is my solution fast enough?',
      blocks: [
        {
          type: 'text',
          text: 'In contests, look at the constraints before you code. As a rule of thumb, a program does around 10⁸ simple steps in a second.',
        },
        {
          type: 'table',
          head: ['If n is up to', 'Aim for'],
          rows: [
            ['10', 'Almost anything, even trying every order'],
            ['20', 'O(2ⁿ), trying every subset'],
            ['5,000', 'O(n²)'],
            ['10⁶', 'O(n) or O(n log n)'],
            ['10¹⁸', 'O(log n) or O(1)'],
          ],
        },
      ],
    },
  ],
  starterCode: DUPLICATE_JAVA,
  quiz: [
    {
      question: 'One loop runs n times. After it ends, a second loop runs n times. What is it?',
      options: ['O(n²)', 'O(n)', 'O(2n²)', 'O(log n)'],
      answer: 1,
      explanation: 'They run one after the other: n + n = 2n. Drop the constant and you get O(n).',
    },
    {
      question: 'Reading a[500] from an array of a million items is…',
      options: ['O(1)', 'O(n)', 'O(log n)', 'O(500)'],
      answer: 0,
      explanation: 'An array jumps straight to any index, so the size does not matter.',
    },
    {
      question: 'for (int i = 1; i < n; i *= 2) runs about how many times?',
      options: ['n', 'n / 2', 'log n', 'n²'],
      answer: 2,
      explanation: 'i goes 1, 2, 4, 8… Doubling reaches a million in only 20 steps.',
    },
    {
      question: 'n is 1,00,000 and your solution is O(n²). What happens?',
      options: [
        'It is fine',
        'It is likely too slow',
        'It uses no memory',
        'It only fails in Python',
      ],
      answer: 1,
      explanation: 'That is about 10¹⁰ steps, roughly a hundred times what fits in a second.',
    },
  ],
  practice: [
    {
      title: 'Two sum',
      difficulty: 'EASY',
      description: 'Return the indices of two numbers that add up to the target. Beat O(n²).',
      example: 'Input: nums = [2, 7, 11, 15], target = 9\nOutput: [0, 1]',
      hint: 'For each number, you know exactly which other number you need.',
      solution:
        'Store each number and its index in a hash map. For every number, check if target minus that number is already stored. One pass, O(n).',
    },
    {
      title: 'Maximum subarray sum',
      difficulty: 'MEDIUM',
      description: 'Find the largest sum of a run of neighbouring elements. Beat O(n²).',
      example: 'Input: [-2, 1, -3, 4, -1, 2, 1]\nOutput: 6',
      hint: 'At each element, either extend the current run or start a new one.',
      solution:
        'Kadane’s algorithm: current becomes the larger of the element alone or current plus the element. Track the best current seen. O(n) time, O(1) space.',
    },
    {
      title: 'Longest substring without repeating characters',
      difficulty: 'MEDIUM',
      description: 'Find the length of the longest part of a string with no repeated character.',
      example: 'Input: "abcabcbb"\nOutput: 3',
      hint: 'Slide a window along the string and remember where you last saw each character.',
      solution:
        'When a character repeats inside the window, move the left edge just past its last position. Each character is visited once, so it is O(n).',
    },
    {
      title: 'Trapping rain water',
      difficulty: 'HARD',
      description: 'Given the heights of walls, work out how much rain water is trapped.',
      example: 'Input: [0, 1, 0, 2, 1, 0, 1, 3]\nOutput: 5',
      hint: 'Water above a wall depends on the tallest wall on each side.',
      solution:
        'Use two pointers with leftMax and rightMax. Move the side with the smaller height and add its max minus its height. O(n) time, O(1) space.',
    },
  ],
};
