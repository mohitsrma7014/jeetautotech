'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Engine Components',
    description: 'High-precision engine parts with zero-defect manufacturing processes',
    icon: '⚙️',
  },
  {
    id: 2,
    name: 'Transmission Parts',
    description: 'Advanced gear systems for optimal power transmission and efficiency',
    icon: '🔧',
  },
  {
    id: 3,
    name: 'Drive Assemblies',
    description: 'Complete driveline solutions with precision engineering excellence',
    icon: '🏭',
  },
  {
    id: 4,
    name: 'Forged Components',
    description: 'Cold-forged parts with superior strength and unmatched durability',
    icon: '⚡',
  },
  {
    id: 5,
    name: 'CNC Machined Parts',
    description: 'Ultra-precise components for critical and demanding applications',
    icon: '🎯',
  },
  {
    id: 6,
    name: 'Custom Solutions',
    description: 'Tailored manufacturing solutions for your unique requirements',
    icon: '✨',
  },
];

export default function ModernProductCarousel() {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    if (!autoPlay) return;
    
    const interval = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % products.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [autoPlay]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setAutoPlay(false);
    setCurrent((prev) => (prev + newDirection + products.length) % products.length);
    setTimeout(() => setAutoPlay(true), 8000);
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16 space-y-4"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
            Our <span className="text-blue-600">Product</span> Range
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Comprehensive manufacturing solutions across industries
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative h-96 md:h-80 lg:h-72 mb-8">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={current}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: 'spring', stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="absolute inset-0"
            >
              <motion.div 
                whileHover={{ rotateY: 8, rotateX: 3 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="h-full bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 md:p-12 shadow-2xl hover:shadow-3xl border border-blue-200 flex flex-col justify-center transform hover:translate-y-[-4px] transition-all duration-300"
                style={{ perspective: "1200px" }}
              >
                <div className="text-5xl md:text-6xl mb-4">{products[current].icon}</div>
                <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                  {products[current].name}
                </h3>
                <p className="text-lg text-slate-600 leading-relaxed mb-6 max-w-xl">
                  {products[current].description}
                </p>
                <motion.button
                  whileHover={{ x: 5, scale: 1.05 }}
                  className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors w-fit"
                >
                  Learn More
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <motion.button
            onClick={() => paginate(-1)}
            whileHover={{ scale: 1.15, rotateZ: -10 }}
            whileTap={{ scale: 0.95 }}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 md:-translate-x-20 z-40 p-3 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-all shadow-xl hover:shadow-2xl"
            aria-label="Previous product"
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>

          <motion.button
            onClick={() => paginate(1)}
            whileHover={{ scale: 1.15, rotateZ: 10 }}
            whileTap={{ scale: 0.95 }}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 md:translate-x-20 z-40 p-3 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-all shadow-xl hover:shadow-2xl"
            aria-label="Next product"
          >
            <ChevronRight className="w-6 h-6" />
          </motion.button>
        </div>

        {/* Indicators */}
        <div className="flex justify-center items-center gap-2 mb-8">
          {products.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => {
                setDirection(index > current ? 1 : -1);
                setAutoPlay(false);
                setCurrent(index);
                setTimeout(() => setAutoPlay(true), 8000);
              }}
              className={`h-2 rounded-full transition-all ${
                index === current
                  ? 'bg-blue-600 w-8'
                  : 'bg-slate-300 w-2 hover:bg-slate-400'
              }`}
              aria-label={`Go to product ${index + 1}`}
            />
          ))}
        </div>

        {/* Product Grid Alternative View */}
        <div className="mt-16 pt-8 border-t border-slate-300">
          <p className="text-center text-slate-600 mb-8 font-medium">All Products</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl p-6 border border-slate-200 hover:border-primary hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="text-4xl mb-3">{product.icon}</div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">{product.name}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{product.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
