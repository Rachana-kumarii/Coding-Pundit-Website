import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, BrainCircuit, Clock3, Layers3 } from 'lucide-react';

const modules = [
  {
    number: '01',
    title: 'Introduction to AI and Machine Learning',
    description:
      'Understand artificial intelligence, machine learning and their real-world applications.',
    topics: ['What is AI?', 'What is ML?', 'Types of ML', 'AI applications'],
    slug: 'introduction-to-ai',
    duration: '2 hours',
  },
  {
    number: '02',
    title: 'Python Fundamentals',
    description: 'Learn Python programming concepts required for AI and data science.',
    topics: ['Variables', 'Data types', 'Loops', 'Functions', 'OOP'],
    duration: '5 hours',
  },
  {
    number: '03',
    title: 'NumPy and Pandas',
    description: 'Work with numerical data and organize datasets efficiently.',
    topics: ['NumPy arrays', 'Pandas Series', 'DataFrames', 'Data cleaning'],
    duration: '5 hours',
  },
  {
    number: '04',
    title: 'Data Analysis and Visualization',
    description: 'Explore datasets and communicate insights using visualizations.',
    topics: ['Data exploration', 'Matplotlib', 'Seaborn', 'Statistics'],
    duration: '4 hours',
  },
  {
    number: '05',
    title: 'Mathematics for Machine Learning',
    description: 'Understand the mathematical foundations behind machine learning.',
    topics: ['Linear algebra', 'Probability', 'Statistics', 'Calculus'],
    duration: '6 hours',
  },
  {
    number: '06',
    title: 'Machine Learning Algorithms',
    description: 'Learn how algorithms make predictions from data.',
    topics: ['Linear regression', 'Decision trees', 'KNN', 'Clustering'],
    duration: '7 hours',
  },
  {
    number: '07',
    title: 'Deep Learning',
    description: 'Explore neural networks and modern deep learning techniques.',
    topics: ['Neural networks', 'Activation functions', 'CNN', 'RNN'],
    duration: '7 hours',
  },
  {
    number: '08',
    title: 'AI Projects',
    description: 'Apply your knowledge to practical machine learning projects.',
    topics: ['Data preparation', 'Model training', 'Evaluation', 'Deployment'],
    duration: '6 hours',
  },
];

export default function AiMlPage() {
  return (
    <main className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Link
          href="/learn"
          className="text-muted-foreground hover:text-primary mb-8 inline-flex items-center gap-2 text-sm"
        >
          <ArrowLeft className="size-4" />
          Back to Learning Paths
        </Link>

        <section className="mb-12">
          <p className="text-primary mb-3 font-mono text-xs uppercase tracking-[0.2em]">
            Learning Path 03
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">AI & Machine Learning</h1>
          <p className="text-muted-foreground mt-5 max-w-3xl leading-7">
            Explore artificial intelligence, learn Python and understand how machine learning models
            discover patterns and make predictions.
          </p>
        </section>

        <section className="mb-12 grid gap-4 sm:grid-cols-3">
          {[
            { icon: BookOpen, label: 'Modules', value: '08' },
            { icon: Layers3, label: 'Learning Level', value: 'Beginner to Advanced' },
            { icon: Clock3, label: 'Estimated Duration', value: '42 Hours' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="border-border bg-card rounded-xl border p-5">
                <Icon className="text-primary mb-3 size-5" />
                <p className="text-muted-foreground text-sm">{item.label}</p>
                <p className="mt-1 font-semibold">{item.value}</p>
              </div>
            );
          })}
        </section>

        <section>
          <h2 className="mb-2 text-2xl font-semibold">Course Curriculum</h2>
          <p className="text-muted-foreground mb-7 text-sm">
            Follow these modules to build your AI and ML knowledge.
          </p>

          <div className="space-y-4">
            {modules.map((module) => (
              <article
                key={module.number}
                className="border-border bg-card rounded-xl border p-5 sm:p-6"
              >
                <div className="flex flex-col gap-4 sm:flex-row">
                  <span className="text-primary font-mono text-sm">{module.number}</span>

                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{module.title}</h3>
                    <p className="text-muted-foreground mt-2 text-sm leading-6">
                      {module.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {module.topics.map((topic) => (
                        <span
                          key={topic}
                          className="border-border text-muted-foreground rounded-full border px-3 py-1 text-xs"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>

                    <div className="border-border mt-5 flex items-center justify-between border-t pt-4">
                      <span className="text-muted-foreground text-xs">{module.duration}</span>
                      {module.slug ? (
                        <Link
                          href={`/learn/ai-ml/${module.slug}`}
                          className="text-primary inline-flex items-center gap-2 text-sm font-medium"
                        >
                          Start Learning
                          <ArrowRight className="size-4" />
                        </Link>
                      ) : (
                        <span className="text-muted-foreground text-xs">Coming soon</span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
