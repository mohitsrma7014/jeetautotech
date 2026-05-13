'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const steps = [
  { label: 'Raw Material', icon: '📦' },
  { label: 'Machining', icon: '⚙️' },
  { label: 'Inspection', icon: '✓' },
  { label: 'Dispatch', icon: '🚚' },
];

export default function InfrastructureSection() {
  return (
    <section className="py-12 md:py-20 bg-white relative overflow-hidden">
      {/* Decorative accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 text-balance">
            Infrastructure <span className="text-blue-600">Preview</span>
          </h2>
          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto text-balance">
            State-of-the-art facilities for world-class manufacturing
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8 md:mb-12">
          <div className="relative h-48 sm:h-64 md:h-80 rounded-lg md:rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 animate-fade-in-left" style={{ animationDelay: '0s' }}>
            <Image
              src="/factory-floor.jpg"
              alt="Factory floor"
              fill
              className="object-cover hover:scale-110 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="relative h-48 sm:h-64 md:h-80 rounded-lg md:rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 animate-fade-in-right" style={{ animationDelay: '0.2s' }}>
            <Image
              src="/cnc-machinery.jpg"
              alt="CNC machinery"
              fill
              className="object-cover hover:scale-110 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Workflow Steps */}
        <div className="bg-blue-50 rounded-lg md:rounded-xl p-6 md:p-8 mb-8 border-2 border-blue-200 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-8 text-center">
            Manufacturing Workflow
          </h3>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center gap-4 flex-1 w-full md:w-auto">
                <div className="flex flex-col items-center flex-1">
                  <div className="text-3xl md:text-4xl mb-2 group hover:scale-125 transition-transform">{step.icon}</div>
                  <p className="text-xs md:text-sm font-medium text-slate-900 text-center">{step.label}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block">
                    <ArrowRight className="w-5 h-5 md:w-6 md:h-6 text-blue-600 flex-shrink-0" />
                  </div>
                )}
                {index < steps.length - 1 && (
                  <div className="md:hidden text-blue-600 text-lg">↓</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Learn More Link */}
        <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <Link
            href="/infrastructure"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-50 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white active:scale-95 transition-all duration-200 border border-blue-200 hover:border-blue-600"
          >
            Explore Full Infrastructure
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
