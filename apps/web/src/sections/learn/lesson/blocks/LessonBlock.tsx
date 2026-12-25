import { ChevronDown, Lightbulb } from 'lucide-react';

import type { LessonBlockProps } from '../LessonSection.interface';

import { AlgorithmPlayer } from './AlgorithmPlayer';
import { CodeTabs } from './CodeTabs';
import { GrowthChart } from './GrowthChart';

const CELL_CLASSES =
  'border-primary/40 bg-card flex size-11 items-center justify-center rounded-lg border font-mono font-semibold';

export function LessonBlock({ block }: LessonBlockProps) {
  switch (block.type) {
    case 'text':
      return <p className="text-muted-foreground leading-7">{block.text}</p>;

    case 'note':
      return (
        <div className="bg-primary/5 border-primary/20 flex gap-3 rounded-2xl border p-4">
          <Lightbulb className="text-primary mt-0.5 size-5 shrink-0" />
          <p className="text-sm leading-6">{block.text}</p>
        </div>
      );

    case 'steps':
      return (
        <ol className="space-y-2">
          {block.items.map((item, index) => (
            <li key={item} className="bg-muted flex items-center gap-3 rounded-xl p-3 text-sm">
              <span className="bg-primary text-primary-foreground flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold">
                {index + 1}
              </span>
              {item}
            </li>
          ))}
        </ol>
      );

    case 'cards':
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {block.items.map((item) => (
            <div key={item.title} className="bg-muted rounded-2xl p-4">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-muted-foreground mt-1 text-sm leading-6">{item.text}</p>
            </div>
          ))}
        </div>
      );

    case 'table':
      return (
        <div tabIndex={0} className="border-border overflow-x-auto rounded-2xl border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted">
              <tr>
                {block.head.map((cell) => (
                  <th key={cell} scope="col" className="px-4 py-3 font-medium">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-border divide-y">
              {block.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) => (
                    <td
                      key={`${index}-${cell}`}
                      className={
                        index === 0 ? 'px-4 py-3 font-medium' : 'text-muted-foreground px-4 py-3'
                      }
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'array':
      return (
        <div className="bg-muted rounded-2xl p-5">
          <div className="flex flex-wrap gap-2">
            {block.values.map((value, index) => (
              <div key={index} className="text-center">
                <div className={CELL_CLASSES}>{value}</div>
                <span className="text-muted-foreground mt-1 block text-xs">{index}</span>
              </div>
            ))}
          </div>
          <p className="text-muted-foreground mt-3 text-sm">{block.caption}</p>
        </div>
      );

    case 'levels':
      return (
        <div className="bg-muted space-y-4 rounded-2xl p-5">
          {block.rows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="text-muted-foreground w-32 shrink-0 text-sm">{row.label}</p>
              <div className="flex flex-1 flex-wrap gap-4 sm:justify-center">
                {row.groups.map((group, groupIndex) => (
                  <div key={groupIndex} className="flex gap-1">
                    {group.map((value) => (
                      <div key={value} className={CELL_CLASSES}>
                        {value}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      );

    case 'growth':
      return <GrowthChart />;

    case 'player':
      return (
        <AlgorithmPlayer algorithm={block.algorithm} values={block.values} target={block.target} />
      );

    case 'code':
      if (!block.isCollapsed) return <CodeTabs code={block.code} output={block.output} />;

      return (
        <details className="group/code">
          <summary className="border-border hover:border-primary/40 flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl border p-4 text-sm font-medium [&::-webkit-details-marker]:hidden">
            Show the code
            <ChevronDown className="text-muted-foreground size-4 transition-transform group-open/code:rotate-180" />
          </summary>
          <div className="mt-3">
            <CodeTabs code={block.code} output={block.output} />
          </div>
        </details>
      );
  }
}
