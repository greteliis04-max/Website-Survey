import React from 'react';
export function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-primary/5 rounded-4xl -rotate-2 transition-transform group-hover:rotate-0 duration-500" />
            <div className="aspect-[4/5] relative overflow-hidden rounded-3xl shadow-2xl">
              {/* Using a professional placeholder description matching requirements */}
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
                alt="Lead Researcher"
                className="object-cover w-full h-full grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="absolute bottom-6 -right-6 bg-background p-6 rounded-2xl shadow-xl hidden md:block max-w-[200px]">
              <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Expertise</p>
              <p className="text-sm font-medium text-muted-foreground">Sociology & Future Studies Specialist</p>
            </div>
          </div>
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-foreground">
                Credibility built on <br/><span className="text-primary">rigorous analysis</span>.
              </h2>
              <div className="h-1 w-20 bg-primary/20 rounded-full" />
            </div>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p className="text-lg">
                With a background in Sociology and deep-rooted experience in applied research, I help organisations bridge the gap between raw data and strategic direction.
              </p>
              <p>
                My professional journey includes significant contributions at <span className="text-foreground font-medium">Arenguseire Keskus</span> (Estonian Development Fund) and the <span className="text-foreground font-medium">Estonian Institute for Futures Studies</span>, where I focused on long-term social trends and systemic shifts.
              </p>
              <p>
                I believe research should not just describe the present, but illuminate potential futures. Whether it's employee satisfaction or large-scale social studies, we apply academic rigour with practical, business-oriented outcomes.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div>
                <p className="text-2xl font-bold text-foreground">10+</p>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Years Experience</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">50+</p>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Studies Delivered</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}