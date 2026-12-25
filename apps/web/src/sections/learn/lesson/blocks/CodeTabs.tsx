'use client';

import { buttonVariants } from '@pundit/ui';

import { useLocalValue, writeLocal } from '@/features/learn';
import type { CodeLanguage, LessonCodeSample } from '@/features/learn';

const LANGUAGE_KEY = 'pundit:learn-language';

const LANGUAGES: CodeLanguage[] = ['Java', 'C++', 'Python'];

export function CodeTabs({ code, output }: LessonCodeSample) {
  const saved = useLocalValue(LANGUAGE_KEY);
  const language = LANGUAGES.find((item) => item === saved) ?? 'Java';

  return (
    <div className="border-border overflow-hidden rounded-2xl border">
      <div
        role="group"
        aria-label="Language"
        className="border-border bg-card flex gap-2 border-b p-3"
      >
        {LANGUAGES.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={language === item}
            onClick={() => writeLocal(LANGUAGE_KEY, item)}
            className={buttonVariants({
              variant: language === item ? 'primary' : 'ghost',
              size: 'sm',
            })}
          >
            {item}
          </button>
        ))}
      </div>
      <pre
        tabIndex={0}
        aria-label={`${language} code`}
        className="bg-muted overflow-x-auto p-5 font-mono text-[0.8rem] leading-6"
      >
        <code>{code[language]}</code>
      </pre>
      <div className="border-border bg-card border-t px-5 py-4">
        <p className="text-muted-foreground text-xs font-medium">Output</p>
        <pre className="mt-1 overflow-x-auto font-mono text-sm leading-6">{output}</pre>
      </div>
    </div>
  );
}
