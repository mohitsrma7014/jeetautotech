'use client';

import { CheckCircle, Shield, Award, Zap } from 'lucide-react';
import Image from 'next/image';

const qualityPoints = [
  {
    icon: Award,
    title: 'ISO 9001:2015 Certified',
    description: 'Internationally recognized quality management system',
  },
  {
    icon: Shield,
    title: 'Quality Assurance',
    description: 'Comprehensive testing and verification protocols',
  },
  {
    icon: CheckCircle,
    title: 'Inspection Standards',
    description: 'Rigorous quality control at every production stage',
  },
  {
    icon: Zap,
    title: 'Customer Satisfaction',
    description: '99.8% defect-free delivery rate',
  },
];

export default function QualitySection() {
  return (
    <section className="py-12 md:py-20 bg-white relative overflow-hidden">
      {/* Decorative accents */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-600/5 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 text-balance">
            Quality <span className="text-blue-600">Excellence</span>
          </h2>
          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto text-balance">
            Commitment to superior quality and customer satisfaction
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Image */}
          <div className="relative h-48 sm:h-64 md:h-80 lg:h-96 rounded-lg lg:rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 animate-fade-in-left" style={{ animationDelay: '0s' }}>
            <Image
              src="/quality-inspection.jpg"
              alt="Quality inspection"
              fill
              className="object-cover hover:scale-110 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>

          {/* Right Content */}
          <div className="space-y-4 md:space-y-6">
            {qualityPoints.map((point, index) => {
              const Icon = point.icon;
              return (
                <div key={index} className="flex gap-3 md:gap-4 animate-fade-in-up group" style={{ animationDelay: `${index * 0.1 + 0.2}s` }}>
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-10 md:w-12 h-10 md:h-12 bg-blue-100 rounded-lg group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-5 md:w-6 h-5 md:h-6 text-blue-600 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base md:text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{point.title}</h3>
                    <p className="text-xs md:text-sm text-slate-600 leading-relaxed">{point.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
