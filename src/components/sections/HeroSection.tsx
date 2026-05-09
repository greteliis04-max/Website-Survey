import React from 'react';
import { Button } from '@/components/ui/button';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';
import { ArrowRight, ChevronDown } from 'lucide-react';
const MOCK_GRAPH_DATA = [
  { x: 0, y: 30 }, { x: 1, y: 45 }, { x: 2, y: 35 }, { x: 3, y: 60 },
  { x: 4, y: 50 }, { x: 5, y: 80 }, { x: 6, y: 70 }, { x: 7, y: 95 }
];
export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background">
      {/* Background Data Viz */}
      <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.07] pointer-events-none">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={MOCK_GRAPH_DATA}>
            <Line 
              type="monotone" 
              dataKey="y" 
              stroke="currentColor" 
              strokeWidth={4} 
              dot={false} 
              animationDuration={3000}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Data-Driven Insights
          </div>
          <h1 className="text-display tracking-tight text-foreground">
            We conduct <span className="text-primary italic">high-quality research</span> for organisations.
          </h1>
          <p className="text-body max-w-2xl text-pretty">
            Transforming complex social data into actionable intelligence. 
            We specialise in custom survey design, social research, and Futures thinking 
            to help you navigate tomorrow with confidence.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8" asChild>
              <a href="#services">
                Explore Services <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg h-14 px-8" asChild>
              <a href="#portfolio">Our Portfolio</a>
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <ChevronDown className="h-6 w-6" />
      </div>
    </section>
  );
}