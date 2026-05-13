'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const services = [
  {
    id: 1,
    title: 'CNC Machining',
    description: 'Precision-machined components with tolerances up to ±0.02mm',
    image: '/cnc-machining-process.jpg'
  },
  {
    id: 2,
    title: 'Automotive Parts',
    description: 'Engine components and transmission systems for OEM',
    image: '/automotive-parts.jpg'
  },
  {
    id: 3,
    title: 'Custom Engineering',
    description: 'Tailored solutions designed to your specifications',
    image: '/factory-floor.jpg'
  },
  {
    id: 4,
    title: 'Quality Assurance',
    description: 'ISO certified with 99.8% defect-free guarantee',
    image: '/quality-control-lab.jpg'
  },
  {
    id: 5,
    title: 'Cold Forging',
    description: 'High-strength components through advanced forging',
    image: '/cold-forging-process.jpg'
  },
  {
    id: 6,
    title: 'OEM Solutions',
    description: 'Bulk supply for original equipment manufacturers',
    image: '/cnc-machinery.jpg'
  }
];

export default function ModernExpertise() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16 space-y-4"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
            Our Core <span className="text-blue-600">Expertise</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Comprehensive manufacturing capabilities across multiple disciplines
          </p>
        </motion.div>

        {/* Services Grid - Image Cards with 3D Effects */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              whileHover={{ y: -16, rotateZ: 2, rotateX: 5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-3xl transition-all duration-300 cursor-pointer h-80"
              style={{ perspective: "1200px" }}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500 brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
              </div>

              {/* Content Overlay */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileHover={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 flex flex-col justify-end p-6 z-10"
              >
                <h3 className="text-2xl font-bold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-slate-200 text-sm leading-relaxed">
                  {service.description}
                </p>
                <motion.div
                  whileHover={{ x: 5 }}
                  className="inline-flex items-center gap-2 text-blue-300 font-semibold mt-3 w-fit"
                >
                  Explore →
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
