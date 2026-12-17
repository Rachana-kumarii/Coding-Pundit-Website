'use client';

import Link from 'next/link';
import { useState } from 'react';

import { PracticeSection } from '@/sections/learn/practice';
import { LearnCodeEditor } from '@/sections/learn/code-editor/LearnCodeEditor';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Code2, Lightbulb } from 'lucide-react';

const topics = [
  'What is DSA?',
  'What is a Data Structure?',
  'Types of Data Structures',
  'What is an Algorithm?',
  'Why is DSA Important?',
  'Problem-Solving Approach',
];

const examples = {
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

const questions = [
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

export default function IntroductionToDsaPage() {
  const [activeLanguage, setActiveLanguage] = useState('Java');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [completed, setCompleted] = useState<number[]>([]);

  const score = questions.reduce(
    (total, question, index) => total + (answers[index] === question.answer ? 1 : 0),
    0,
  );

  function markComplete(index: number) {
    setCompleted((previous) => (previous.includes(index) ? previous : [...previous, index]));
  }

  return (
    <main className="py-10 sm:py-14">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Link
          href="/learn/dsa"
          className="text-muted-foreground hover:text-primary mb-8 inline-flex items-center gap-2 text-sm"
        >
          <ArrowLeft className="size-4" />
          Back to DSA Curriculum
        </Link>

        <header className="mb-10">
          <p className="text-primary mb-3 font-mono text-xs uppercase tracking-[0.2em]">
            DSA · Module 01 · Beginner
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">Introduction to DSA</h1>
          <p className="text-muted-foreground mt-4 max-w-3xl leading-7">
            Learn how computers organize information and solve problems step by step using data
            structures and algorithms.
          </p>
          <div className="text-muted-foreground mt-5 flex flex-wrap gap-3 text-sm">
            <span className="border-border rounded-full border px-3 py-1">
              <BookOpen className="mr-1 inline size-4" /> 6 topics
            </span>
            <span className="border-border rounded-full border px-3 py-1">
              <Code2 className="mr-1 inline size-4" /> 3 languages
            </span>
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
          <aside className="border-border bg-card h-fit rounded-xl border p-5 lg:sticky lg:top-24">
            <h2 className="mb-4 font-semibold">Lesson Contents</h2>
            <nav className="space-y-3">
              {topics.map((topic, index) => (
                <a
                  key={topic}
                  href={`#topic-${index}`}
                  className="text-muted-foreground hover:text-primary block text-sm"
                >
                  {String(index + 1).padStart(2, '0')}. {topic}
                </a>
              ))}
              <a
                href="#code-example"
                className="text-muted-foreground hover:text-primary block text-sm"
              >
                Code Example
              </a>
              <a href="#quiz" className="text-muted-foreground hover:text-primary block text-sm">
                Knowledge Check
              </a>
              <a
                href="#code-editor"
                className="text-muted-foreground hover:text-primary block text-sm"
              >
                Try Code
              </a>
              <a
                href="#practice"
                className="text-muted-foreground hover:text-primary block text-sm"
              >
                Coding Practice
              </a>
            </nav>
            <div className="border-border mt-6 border-t pt-4">
              <p className="text-muted-foreground text-xs">Topics completed</p>
              <p className="mt-1 text-xl font-bold">
                {completed.length} / {topics.length}
              </p>
              <div className="bg-muted mt-2 h-2 overflow-hidden rounded-full">
                <div
                  className="bg-primary h-full rounded-full transition-all"
                  style={{
                    width: `${(completed.length / topics.length) * 100}%`,
                  }}
                />
              </div>
            </div>
          </aside>

          <div className="min-w-0 space-y-8">
            <section
              id="topic-0"
              className="border-border bg-card scroll-mt-24 rounded-xl border p-6"
            >
              <h2 className="text-2xl font-semibold">1. What is DSA?</h2>
              <p className="text-muted-foreground mt-4 leading-7">
                DSA stands for{' '}
                <strong className="text-foreground">Data Structures and Algorithms</strong>. It is a
                fundamental part of computer science that teaches us how to store, organize, process
                and retrieve data efficiently.
              </p>
              <p className="text-muted-foreground mt-3 leading-7">
                Imagine you have thousands of student records. How would you store them? How would
                you find one student quickly? Data structures help organize the records, while
                algorithms help perform operations on them.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="bg-muted rounded-lg p-4">
                  <h3 className="font-semibold">Data Structures</h3>
                  <p className="text-muted-foreground mt-2 text-sm">
                    Ways to organize and store data.
                  </p>
                  <p className="mt-2 text-sm">Examples: Arrays, Stacks, Trees</p>
                </div>
                <div className="bg-muted rounded-lg p-4">
                  <h3 className="font-semibold">Algorithms</h3>
                  <p className="text-muted-foreground mt-2 text-sm">
                    Step-by-step instructions to solve problems.
                  </p>
                  <p className="mt-2 text-sm">Examples: Searching, Sorting</p>
                </div>
              </div>
              <button
                onClick={() => markComplete(0)}
                className="text-primary mt-5 inline-flex items-center gap-2 text-sm font-medium"
              >
                <CheckCircle2 className="size-4" />
                {completed.includes(0) ? 'Completed' : 'Mark as complete'}
              </button>
            </section>

            <section
              id="topic-1"
              className="border-border bg-card scroll-mt-24 rounded-xl border p-6"
            >
              <h2 className="text-2xl font-semibold">2. What is a Data Structure?</h2>
              <p className="text-muted-foreground mt-4 leading-7">
                A data structure is a way of arranging and storing data in a computer so that we can
                access and modify it effectively.
              </p>
              <h3 className="mt-5 font-semibold">Real-world example: A bookshelf</h3>
              <p className="text-muted-foreground mt-2 leading-7">
                If books are arranged properly on a shelf, finding a particular book becomes easier.
                Similarly, a suitable data structure makes data operations easier.
              </p>
              <div className="bg-muted mt-5 rounded-lg p-5">
                <p className="mb-3 text-sm font-semibold">Array visualization</p>
                <div className="flex flex-wrap gap-2">
                  {[10, 20, 30, 40, 50].map((value, index) => (
                    <div key={index} className="text-center">
                      <div className="border-primary bg-card flex size-12 items-center justify-center rounded-md border font-mono font-semibold">
                        {value}
                      </div>
                      <span className="text-muted-foreground mt-1 block text-xs">{index}</span>
                    </div>
                  ))}
                </div>
                <p className="text-muted-foreground mt-3 text-xs">
                  Each element has an index, starting from 0.
                </p>
              </div>
              <button
                onClick={() => markComplete(1)}
                className="text-primary mt-5 inline-flex items-center gap-2 text-sm font-medium"
              >
                <CheckCircle2 className="size-4" />
                {completed.includes(1) ? 'Completed' : 'Mark as complete'}
              </button>
            </section>

            <section
              id="topic-2"
              className="border-border bg-card scroll-mt-24 rounded-xl border p-6"
            >
              <h2 className="text-2xl font-semibold">3. Types of Data Structures</h2>
              <p className="text-muted-foreground mt-4 leading-7">
                Data structures are commonly divided into two main categories.
              </p>
              <div className="mt-5 space-y-3">
                <div className="border-border rounded-lg border p-4">
                  <h3 className="font-semibold">Linear Data Structures</h3>
                  <p className="text-muted-foreground mt-2 text-sm">
                    Elements are arranged in a sequence, one after another.
                  </p>
                  <p className="mt-2 text-sm">Examples: Array, Linked List, Stack, Queue</p>
                </div>
                <div className="border-border rounded-lg border p-4">
                  <h3 className="font-semibold">Non-linear Data Structures</h3>
                  <p className="text-muted-foreground mt-2 text-sm">
                    Elements are organized in hierarchical or network-like relationships.
                  </p>
                  <p className="mt-2 text-sm">Examples: Trees and Graphs</p>
                </div>
              </div>
              <button
                onClick={() => markComplete(2)}
                className="text-primary mt-5 inline-flex items-center gap-2 text-sm font-medium"
              >
                <CheckCircle2 className="size-4" />
                {completed.includes(2) ? 'Completed' : 'Mark as complete'}
              </button>
            </section>

            <section
              id="topic-3"
              className="border-border bg-card scroll-mt-24 rounded-xl border p-6"
            >
              <h2 className="text-2xl font-semibold">4. What is an Algorithm?</h2>
              <p className="text-muted-foreground mt-4 leading-7">
                An algorithm is a finite set of clear instructions used to complete a task or solve
                a problem.
              </p>
              <h3 className="mt-5 font-semibold">Example: Finding 30 in an array</h3>
              <ol className="text-muted-foreground mt-3 list-inside list-decimal space-y-2 text-sm leading-6">
                <li>Start from the first element.</li>
                <li>Compare the current element with 30.</li>
                <li>If they match, return its position.</li>
                <li>Otherwise, move to the next element.</li>
                <li>Stop if the element is found or the array ends.</li>
              </ol>
              <div className="bg-muted mt-5 rounded-lg p-4">
                <p className="mb-3 text-sm font-semibold">Dry Run</p>
                <div className="flex flex-wrap gap-2">
                  {[10, 20, 30, 40, 50].map((value) => (
                    <div
                      key={value}
                      className={`flex size-12 items-center justify-center rounded-md border font-mono ${
                        value === 30
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-card'
                      }`}
                    >
                      {value}
                    </div>
                  ))}
                </div>
                <p className="text-muted-foreground mt-3 text-sm">
                  Compare 10 → 20 → 30. Found! Index = 2.
                </p>
              </div>
              <button
                onClick={() => markComplete(3)}
                className="text-primary mt-5 inline-flex items-center gap-2 text-sm font-medium"
              >
                <CheckCircle2 className="size-4" />
                {completed.includes(3) ? 'Completed' : 'Mark as complete'}
              </button>
            </section>

            <section
              id="topic-4"
              className="border-border bg-card scroll-mt-24 rounded-xl border p-6"
            >
              <h2 className="text-2xl font-semibold">5. Why is DSA Important?</h2>
              <ul className="text-muted-foreground mt-4 list-inside list-disc space-y-3 text-sm leading-7">
                <li>Helps write efficient programs.</li>
                <li>Improves logical and analytical thinking.</li>
                <li>Helps manage large amounts of data.</li>
                <li>Forms the foundation of software development.</li>
                <li>Prepares you for technical coding interviews.</li>
              </ul>
              <div className="bg-muted mt-5 flex gap-3 rounded-lg p-4">
                <Lightbulb className="text-primary size-5 shrink-0" />
                <p className="text-muted-foreground text-sm leading-6">
                  Remember: A good programmer does not only write code that works. A good programmer
                  also thinks about how efficiently that code works.
                </p>
              </div>
              <button
                onClick={() => markComplete(4)}
                className="text-primary mt-5 inline-flex items-center gap-2 text-sm font-medium"
              >
                <CheckCircle2 className="size-4" />
                {completed.includes(4) ? 'Completed' : 'Mark as complete'}
              </button>
            </section>

            <section
              id="topic-5"
              className="border-border bg-card scroll-mt-24 rounded-xl border p-6"
            >
              <h2 className="text-2xl font-semibold">6. Problem-Solving Approach</h2>
              <p className="text-muted-foreground mt-4 leading-7">
                Before writing code, understand the problem and create a logical plan.
              </p>
              <div className="mt-5 space-y-2">
                {[
                  'Understand the problem',
                  'Identify the input and expected output',
                  'Think of a step-by-step solution',
                  'Choose a suitable data structure',
                  'Write and test the code',
                  'Analyze time and space complexity',
                ].map((step, index) => (
                  <div key={step} className="bg-muted flex items-center gap-3 rounded-lg p-3">
                    <span className="bg-primary text-primary-foreground flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold">
                      {index + 1}
                    </span>
                    <p className="text-sm">{step}</p>
                  </div>
                ))}
              </div>
              <button
                onClick={() => markComplete(5)}
                className="text-primary mt-5 inline-flex items-center gap-2 text-sm font-medium"
              >
                <CheckCircle2 className="size-4" />
                {completed.includes(5) ? 'Completed' : 'Mark as complete'}
              </button>
            </section>

            <section
              id="code-example"
              className="border-border bg-card scroll-mt-24 rounded-xl border p-6"
            >
              <h2 className="text-2xl font-semibold">Code Example: Traversing an Array</h2>
              <p className="text-muted-foreground mt-3 text-sm leading-6">
                Traversal means visiting each element of a data structure one by one.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {Object.keys(examples).map((language) => (
                  <button
                    key={language}
                    onClick={() => setActiveLanguage(language)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium ${
                      activeLanguage === language
                        ? 'bg-primary text-primary-foreground'
                        : 'border-border hover:bg-muted border'
                    }`}
                  >
                    {language}
                  </button>
                ))}
              </div>
              <pre className="bg-muted mt-4 overflow-x-auto rounded-lg p-5 text-sm leading-6">
                <code>{examples[activeLanguage as keyof typeof examples]}</code>
              </pre>
              <h3 className="mt-5 font-semibold">Expected Output</h3>
              <pre className="bg-muted mt-3 overflow-x-auto rounded-lg p-4 text-sm leading-6">
                10{'\\n'}20{'\\n'}30{'\\n'}40{'\\n'}50
              </pre>
              <p className="text-muted-foreground mt-3 text-sm leading-6">
                Dry run: The loop visits index 0, then 1, 2, 3 and 4. It prints the value at each
                position and stops after the last element.
              </p>
            </section>

            <section id="quiz" className="border-border bg-card scroll-mt-24 rounded-xl border p-6">
              <h2 className="text-2xl font-semibold">Knowledge Check</h2>
              <p className="text-muted-foreground mt-2 text-sm">
                Answer all four questions to check your understanding.
              </p>

              <div className="mt-6 space-y-6">
                {questions.map((question, index) => (
                  <div key={index}>
                    <h3 className="font-medium">
                      {index + 1}. {question.question}
                    </h3>
                    <div className="mt-3 grid gap-2">
                      {question.options.map((option, optionIndex) => (
                        <button
                          key={option}
                          disabled={submitted}
                          onClick={() =>
                            setAnswers((previous) => ({
                              ...previous,
                              [index]: optionIndex,
                            }))
                          }
                          className={`rounded-lg border p-3 text-left text-sm ${
                            submitted && optionIndex === question.answer
                              ? 'border-green-600 bg-green-500/10'
                              : answers[index] === optionIndex
                                ? 'border-primary bg-primary/10'
                                : 'border-border hover:bg-muted'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>

                    {submitted && (
                      <p className="text-muted-foreground mt-3 text-sm leading-6">
                        <strong>
                          {answers[index] === question.answer ? 'Correct!' : 'Incorrect.'}
                        </strong>{' '}
                        {question.explanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {!submitted ? (
                <button
                  disabled={Object.keys(answers).length !== questions.length}
                  onClick={() => setSubmitted(true)}
                  className="bg-primary text-primary-foreground mt-6 rounded-lg px-5 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Submit Answers
                </button>
              ) : (
                <div className="bg-muted mt-6 rounded-lg p-5">
                  <h3 className="text-xl font-bold">
                    Your Score: {score} / {questions.length}
                  </h3>
                  <p className="text-muted-foreground mt-2 text-sm">
                    {score === questions.length
                      ? 'Excellent! You got every question right.'
                      : 'Review the explanations and try again.'}
                  </p>
                  <button
                    onClick={() => {
                      setAnswers({});
                      setSubmitted(false);
                    }}
                    className="text-primary mt-4 text-sm font-medium"
                  >
                    Try Again
                  </button>
                </div>
              )}
            </section>
            <section id="code-editor" className="scroll-mt-24">
              <LearnCodeEditor />
            </section>

            <section id="practice" className="scroll-mt-24">
              <PracticeSection />
            </section>

            <div className="border-border flex flex-col justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center">
              <Link
                href="/learn/dsa"
                className="text-muted-foreground hover:text-primary inline-flex items-center gap-2 text-sm font-medium"
              >
                <ArrowLeft className="size-4" />
                All DSA Modules
              </Link>
              <Link
                href="/learn/dsa"
                className="bg-primary text-primary-foreground inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
              >
                Back to Curriculum
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
