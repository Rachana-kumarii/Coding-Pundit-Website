import { Quote, Star } from 'lucide-react';

import { Card } from '@pundit/ui';

import { ContentColumn, SectionHeader } from '@/components';

import {
  TESTIMONIAL_STARS,
  TESTIMONIALS,
  TESTIMONIALS_DESCRIPTION,
  TESTIMONIALS_EYEBROW,
  TESTIMONIALS_TITLE,
} from './TestimonialsSection.constants';

export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-28">
      <div className="bg-primary/10 pointer-events-none absolute -left-24 top-16 -z-10 size-72 rounded-full blur-3xl" />

      <ContentColumn>
        <SectionHeader
          eyebrow={TESTIMONIALS_EYEBROW}
          title={TESTIMONIALS_TITLE}
          description={TESTIMONIALS_DESCRIPTION}
          align="center"
        />

        <div className="grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <Card
              key={item.initials}
              className="reveal group relative p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl sm:p-7"
            >
              <div className="mb-6 flex items-start justify-between">
                <div className="bg-secondary text-primary flex size-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                  <Quote className="size-6" />
                </div>
                <div className="text-gold flex gap-1">
                  {TESTIMONIAL_STARS.map((star) => (
                    <Star key={star} className="size-3.5" fill="currentColor" aria-hidden="true" />
                  ))}
                </div>
              </div>

              <p className="text-muted-foreground flex-1 leading-7">“{item.quote}”</p>

              <div className="border-border mt-7 flex items-center gap-3 border-t pt-5">
                <div className="bg-primary text-primary-foreground flex size-11 items-center justify-center rounded-full text-sm font-semibold">
                  {item.initials}
                </div>
                <div>
                  <h3 className="text-foreground font-semibold">{item.name}</h3>
                  <p className="text-muted-foreground mt-1 text-sm">{item.role}</p>
                </div>
              </div>

              <div className="bg-primary/30 absolute bottom-0 left-6 right-6 h-0.5 rounded-full transition-all duration-300 group-hover:left-0 group-hover:right-0" />
            </Card>
          ))}
        </div>
      </ContentColumn>
    </section>
  );
}
