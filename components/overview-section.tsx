'use client';

import { motion } from 'framer-motion';
import { Award, Zap, Users, TrendingUp } from 'lucide-react';

const stats = [
  {
    icon: Award,
    label: 'Years Experience',
    value: '20+',
    description: 'Decades of manufacturing excellence',
  },
  {
    icon: Zap,
    label: 'Machines Installed',
    value: '150+',
    description: 'State-of-the-art equipment',
  },
  {
    icon: Users,
    label: 'Happy Clients',
    value: '500+',
    description: 'Trusted by global OEM partners',
  },
  {
    icon: TrendingUp,
    label: 'Production Capacity',
    value: '1M+',
    description: 'Units monthly',
  },
];

export default function OverviewSection() {
  return (
    <section className="py-12 md:py-20 bg-white relative overflow-hidden">
      {/* Decorative accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 text-balance">
            About <span className="text-blue-600">Jeet Autotech</span>
          </h2>
          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto text-balance">
            Jeet Autotech is a professionally managed manufacturing company specializing in
            precision-engineered automotive and industrial components. We are committed to
            delivering reliable, high-quality engineering solutions through advanced manufacturing
            capabilities and customer-focused operations.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                whileHover={{ y: -12, rotateY: 10, rotateX: 5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 md:p-8 hover:shadow-2xl hover:shadow-blue-300 transition-all duration-300 border border-blue-100 hover:border-blue-400 animate-fade-in-up group transform hover:translate-y-[-8px]"
                style={{ animationDelay: `${index * 0.1}s`, perspective: "1200px" }}
              >
                <motion.div 
                  whileHover={{ scale: 1.2, rotateZ: 10 }}
                  className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300"
                >
                  <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                </motion.div>
                <div className="space-y-2">
                  <p className="text-xs md:text-sm font-medium text-slate-600">{stat.label}</p>
                  <p className="text-2xl md:text-3xl font-bold text-blue-600">{stat.value}</p>
                  <p className="text-xs md:text-sm text-slate-600">{stat.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
