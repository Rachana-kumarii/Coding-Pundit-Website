import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, Clock3, Code2, Layers3 } from 'lucide-react';

const modules = [
  {
    number: '01',
    title: 'Introduction to Web Development',
    description:
      'Understand how websites work and learn frontend, backend and full-stack development.',
    topics: ['How the web works', 'Frontend', 'Backend', 'Full-stack'],
    slug: 'introduction-to-web-development',
    duration: '2 hours',
  },
  {
    number: '02',
    title: 'HTML Fundamentals',
    description: 'Build the structure of web pages using HTML.',
    topics: ['Elements', 'Attributes', 'Forms', 'Semantic HTML'],
    duration: '4 hours',
  },
  {
    number: '03',
    title: 'CSS Fundamentals',
    description: 'Learn styling, layouts and responsive design.',
    topics: ['Selectors', 'Box model', 'Flexbox', 'Grid'],
    duration: '5 hours',
  },
  {
    number: '04',
    title: 'JavaScript',
    description: 'Add logic and interactivity to websites.',
    topics: ['Variables', 'Functions', 'DOM', 'Events', 'ES6'],
    duration: '7 hours',
  },
  {
    number: '05',
    title: 'React.js',
    description: 'Build reusable and interactive user interfaces.',
    topics: ['Components', 'Props', 'State', 'Hooks'],
    duration: '6 hours',
  },
  {
    number: '06',
    title: 'Next.js',
    description: 'Build modern full-stack applications using React.',
    topics: ['Routing', 'Server components', 'API routes', 'Rendering'],
    duration: '5 hours',
  },
  {
    number: '07',
    title: 'Backend Development',
    description: 'Understand servers, APIs and backend architecture.',
    topics: ['Node.js', 'Express', 'REST APIs', 'Authentication'],
    duration: '6 hours',
  },
  {
    number: '08',
    title: 'Databases',
    description: 'Learn how applications store and retrieve information.',
    topics: ['SQL', 'PostgreSQL', 'CRUD', 'Database design'],
    duration: '4 hours',
  },
  {
    number: '09',
    title: 'Projects and Deployment',
    description: 'Apply your skills by building and deploying real projects.',
    topics: ['Git', 'GitHub', 'Deployment', 'Portfolio'],
    duration: '6 hours',
  },
];

export default function WebDevelopmentPage() {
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
            Learning Path 02
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">Web Development</h1>
          <p className="text-muted-foreground mt-5 max-w-3xl leading-7">
            Learn to create responsive and interactive websites, understand frontend and backend
            technologies, and build real-world applications.
          </p>
        </section>

        <section className="mb-12 grid gap-4 sm:grid-cols-3">
          {[
            { icon: BookOpen, label: 'Modules', value: '09' },
            { icon: Layers3, label: 'Learning Level', value: 'Beginner to Advanced' },
            { icon: Clock3, label: 'Estimated Duration', value: '45 Hours' },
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
            Follow these modules to become a web developer.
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
                          href={`/learn/web-development/${module.slug}`}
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
