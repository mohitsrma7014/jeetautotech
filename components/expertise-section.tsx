'use client';

import { Cog, Settings, Wrench, Gauge, RotateCw, Zap } from 'lucide-react';

const services = [
  {
    icon: Gauge,
    title: 'Precision Components',
    description: 'Engineered to exact specifications with micron-level accuracy for critical applications',
  },
  {
    icon: Settings,
    title: 'CNC Machining',
    description: 'Advanced multi-axis CNC capabilities for complex part manufacturing',
  },
  {
    icon: Wrench,
    title: 'Automotive Parts',
    description: 'OEM-quality parts for engines, transmissions, and automotive systems',
  },
  {
    icon: Cog,
    title: 'Cold Forging',
    description: 'High-strength forged components for demanding applications',
  },
  {
    icon: RotateCw,
    title: 'Turned Components',
    description: 'Precision-turned parts with superior surface finish and tolerance',
  },
  {
    icon: Zap,
    title: 'OEM Supply',
    description: 'Reliable supply chain management for bulk production requirements',
  },
];

export default function ExpertiseSection() {
  return (
    <section className="py-12 md:py-20 bg-secondary/20 relative overflow-hidden">
      {/* Decorative accents */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Our Expertise
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Comprehensive manufacturing capabilities across multiple disciplines
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white border border-border rounded-xl p-6 md:p-8 hover:shadow-xl hover:shadow-primary/10 hover:border-primary hover:scale-105 transition-all duration-300 group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-center w-12 h-12 bg-accent rounded-lg mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-2">{service.title}</h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
