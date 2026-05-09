import React from 'react';
export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-secondary/20 border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xs">I</span>
            </div>
            <span className="font-display font-bold text-lg tracking-tight">Insightful Research</span>
          </div>
          <nav className="flex flex-wrap justify-center gap-8">
            <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">About</a>
            <a href="#services" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Services</a>
            <a href="#portfolio" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Portfolio</a>
            <a href="#contact" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Contact</a>
          </nav>
          <div className="text-sm text-muted-foreground">
            © {currentYear} Insightful Research. All rights reserved.
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border/50 text-center">
          <p className="text-2xs uppercase tracking-widest text-muted-foreground/60 font-medium">
            Rigorous Methodology • Impactful Data • Better Futures
          </p>
        </div>
      </div>
    </footer>
  );
}