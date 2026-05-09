import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';
const CASE_STUDIES = [
  {
    title: "Healthcare System Efficiency",
    client: "National Health Board",
    desc: "A comprehensive study on patient journeys and operational bottlenecks in public clinics, leading to a 15% reduction in wait times.",
    tag: "Social Research"
  },
  {
    title: "Futures Thinking: Youth Perspectives",
    client: "Estonian Ministry of Education",
    desc: "Exploring the aspirations and fears of the next generation through mixed-method sociological research across 10 municipalities.",
    tag: "Futures Thinking"
  }
];
const TESTIMONIALS = [
  {
    text: "The survey design was incredibly precise. We gained insights into our team culture that we hadn't seen in 10 years of operations.",
    author: "M. Tamm",
    role: "HR Director"
  },
  {
    text: "Professional, rigorous, and deeply insightful. The final report was a masterpiece of data storytelling.",
    author: "L. Kallas",
    role: "Policy Lead"
  }
];
export function PortfolioSection() {
  return (
    <section id="portfolio" className="py-24 md:py-32 bg-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Case Studies */}
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight">Recent Work</h2>
              <p className="text-muted-foreground">Highlighting our impact across various sectors.</p>
            </div>
            <div className="space-y-6">
              {CASE_STUDIES.map((study, idx) => (
                <Card key={idx} className="overflow-hidden border-none shadow-soft group cursor-default">
                  <CardContent className="p-8 space-y-4">
                    <span className="text-2xs font-bold uppercase tracking-widest text-primary/70">{study.tag}</span>
                    <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">{study.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{study.desc}</p>
                    <div className="pt-4 flex items-center gap-2">
                      <div className="h-px w-8 bg-border" />
                      <span className="text-sm font-medium text-foreground/70">{study.client}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          {/* Testimonials */}
          <div className="lg:pt-20 space-y-12">
            <div className="bg-primary p-12 rounded-3xl text-primary-foreground relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Quote className="h-40 w-40" />
              </div>
              <div className="relative z-10 space-y-12">
                <Quote className="h-10 w-10 text-primary-foreground/40" />
                <div className="space-y-12">
                  {TESTIMONIALS.map((t, idx) => (
                    <div key={idx} className="space-y-4">
                      <p className="text-xl md:text-2xl font-medium leading-snug italic">
                        "{t.text}"
                      </p>
                      <div>
                        <p className="font-bold">{t.author}</p>
                        <p className="text-sm text-primary-foreground/60">{t.role}</p>
                      </div>
                      {idx === 0 && <div className="h-px w-full bg-primary-foreground/10" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}