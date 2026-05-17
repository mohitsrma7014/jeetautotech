'use client';

import { motion } from 'framer-motion';
import {
  Calendar,
  Settings,
  Users,
  Factory
} from 'lucide-react';

const stats = [
  {
    icon: Calendar,
    label: 'Established',
    value: '2014',
    description: 'Building manufacturing excellence since inception',
  },

  {
    icon: Settings,
    label: 'Machines Installed',
    value: '20+',
    description: 'Advanced production & machining setup',
  },

  {
    icon: Users,
    label: 'Team Strength',
    value: '50+',
    description: 'Skilled engineers, operators & technicians',
  },

  {
    icon: Factory,
    label: 'Production Capacity',
    value: '100 Ton',
    description: 'High-volume precision manufacturing support',
  },
];

export default function OverviewSection() {
  return (
    <section className="py-12 md:py-20 bg-white relative overflow-hidden">

      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Title */}

        <div className="text-center mb-12 md:mb-16 space-y-4">

          <span className="inline-block px-4 py-2 rounded-full bg-blue-50 text-blue-600 font-semibold text-sm border border-blue-100">
            About Jeet Autotech
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900">

            Precision Engineering For

            <span className="text-blue-600">
              {" "}Automotive Excellence
            </span>

          </h2>

          <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">

            Jeet Autotech is a professionally managed manufacturing company
            specializing in precision-engineered automotive and engineering
            components. With advanced machinery, skilled manpower and strong
            quality control systems, we deliver reliable solutions for OEM and
            industrial applications.

          </p>

        </div>

        {/* Stats */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {stats.map((stat, index) => {

            const Icon = stat.icon;

            return (

              <motion.div
                key={index}
                whileHover={{
                  y: -10,
                  scale: 1.03
                }}
                transition={{
                  type: "spring",
                  stiffness: 250
                }}
                className="
                bg-gradient-to-br
                from-blue-50
                to-white
                rounded-2xl
                p-7
                border
                border-blue-100
                hover:border-blue-300
                hover:shadow-xl
                transition-all
                duration-300
                "
              >

                <div className="
                w-14
                h-14
                rounded-xl
                bg-blue-100
                flex
                items-center
                justify-center
                mb-5
                ">

                  <Icon className="w-7 h-7 text-blue-600" />

                </div>

                <div className="space-y-2">

                  <p className="text-sm text-slate-500 font-medium">
                    {stat.label}
                  </p>

                  <h3 className="text-3xl font-bold text-blue-600">
                    {stat.value}
                  </h3>

                  <p className="text-sm text-slate-600">
                    {stat.description}
                  </p>

                </div>

              </motion.div>

            );

          })}

        </div>

      </div>

    </section>
  );
}