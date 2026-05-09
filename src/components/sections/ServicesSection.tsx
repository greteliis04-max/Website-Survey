import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  ClipboardCheck, 
  Users, 
  MessageSquare, 
  BarChart3, 
  Search, 
  FileText 
} from 'lucide-react';
const SERVICES = [
  {
    title: 'Custom Survey Design',
    desc: 'Bespoke questionnaires tailored to your specific organizational goals and target audience.',
    icon: ClipboardCheck,
  },
  {
    title: 'Employee Satisfaction',
    desc: 'Deep-dive internal studies to uncover cultural strengths and areas for workplace improvement.',
    icon: Users,
  },
  {
    title: 'Organisational Feedback',
    desc: 'Structured loops and feedback mechanisms to improve transparency and operational efficiency.',
    icon: MessageSquare,
  },
  {
    title: 'Social Research',
    desc: 'Academic-grade methodologies applied to community, demographic, and societal trend analysis.',
    icon: Search,
  },
  {
    title: 'Data Analysis',
    desc: 'Advanced statistical processing to find patterns within the noise of your raw data sets.',
    icon: BarChart3,
  },
  {
    title: 'Reporting & Interpretation',
    desc: 'Comprehensive executive summaries and presentations that turn statistics into stories.',
    icon: FileText,
  }
];
export function ServicesSection() {
  return (
    <section id="services" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight">Our Services</h2>
          <p className="text-muted-foreground text-lg">
            Methodological excellence for every organizational need.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => (
            <Card key={idx} className="border-border/50 hover:border-primary/50 transition-all duration-300 group hover:shadow-soft">
              <CardHeader className="p-8">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <service.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl mb-3">{service.title}</CardTitle>
                <CardDescription className="text-base leading-relaxed text-muted-foreground">
                  {service.desc}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}