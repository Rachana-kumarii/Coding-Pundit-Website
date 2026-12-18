'use client';

import { CheckCircle2, XCircle } from 'lucide-react';
import { useState } from 'react';

import { Button, cn } from '@pundit/ui';

import type { LessonQuizProps } from './LessonSection.interface';

export function LessonQuiz({ questions }: LessonQuizProps) {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const isFinished = Object.keys(answers).length === questions.length;
  const score = questions.filter((question, index) => answers[index] === question.answer).length;

  return (
    <div className="space-y-8">
      {questions.map((question, index) => {
        const picked = answers[index];
        const isAnswered = picked !== undefined;
        const isCorrect = picked === question.answer;

        return (
          <div key={question.question}>
            <h3 className="font-medium leading-7">
              {index + 1}. {question.question}
            </h3>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {question.options.map((option, optionIndex) => {
                const isRight = isAnswered && optionIndex === question.answer;
                const isWrong = picked === optionIndex && !isCorrect;

                return (
                  <button
                    key={option}
                    type="button"
                    disabled={isAnswered}
                    onClick={() =>
                      setAnswers((previous) => ({ ...previous, [index]: optionIndex }))
                    }
                    className={cn(
                      'border-border focus-visible:ring-ring flex items-center justify-between gap-3 rounded-xl border p-3 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2',
                      !isAnswered && 'hover:border-primary/50 hover:bg-muted cursor-pointer',
                      isRight && 'border-primary bg-primary/10',
                      isWrong && 'border-destructive bg-destructive/10',
                    )}
                  >
                    {option}
                    {isRight && (
                      <CheckCircle2
                        aria-label="Correct answer"
                        className="text-primary size-4 shrink-0"
                      />
                    )}
                    {isWrong && (
                      <XCircle
                        aria-label="Your answer"
                        className="text-destructive size-4 shrink-0"
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <div aria-live="polite">
              {isAnswered && (
                <p className="text-muted-foreground mt-3 text-sm leading-6">
                  <strong className="text-foreground">
                    {isCorrect ? 'Right. ' : 'Not quite. '}
                  </strong>
                  {question.explanation}
                </p>
              )}
            </div>
          </div>
        );
      })}

      {isFinished && (
        <div className="bg-muted flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
          <p className="font-semibold">
            You got {score} of {questions.length}.
          </p>
          <Button type="button" variant="outline" size="sm" onClick={() => setAnswers({})}>
            Try again
          </Button>
        </div>
      )}
    </div>
  );
}
