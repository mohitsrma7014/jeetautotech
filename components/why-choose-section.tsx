'use client';

import { Zap, Truck, Users, Settings, DollarSign, Heart } from 'lucide-react';

const features = [
  {
    icon: Settings,
    title: 'Precision Manufacturing',
    description: 'Micron-level accuracy and consistency in every component',
  },
  {
    icon: Truck,
    title: 'Timely Delivery',
    description: 'On-schedule delivery with reliable supply chain management',
  },
  {
    icon: Users,
    title: 'Skilled Workforce',
    description: 'Experienced technicians with decades of manufacturing expertise',
  },
  {
    icon: Zap,
    title: 'Advanced Machinery',
    description: 'State-of-the-art equipment for superior manufacturing capabilities',
  },
  {
    icon: DollarSign,
    title: 'Competitive Pricing',
    description: 'Best value without compromising on quality and service',
  },
  {
    icon: Heart,
    title: 'Quality Commitment',
    description: 'Unwavering dedication to excellence in every product',
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-12 md:py-20 bg-white relative overflow-hidden">
      {/* Decorative accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 text-balance">
            Why Choose <span className="text-blue-600">Jeet Autotech</span>
          </h2>
          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto text-balance">
            Partners in your manufacturing success
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-white rounded-lg md:rounded-xl p-6 md:p-8 border border-blue-200 hover:border-blue-400 hover:shadow-xl hover:shadow-blue-200 hover:scale-105 transition-all duration-300 animate-fade-in-up group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4 group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
                  <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-base md:text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{feature.title}</h3>
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
