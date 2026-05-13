'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';

export default function ModernHero() {
  return (
    <section className="relative w-full pt-24 pb-16 md:pt-32 md:pb-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-industrial.jpg"
          alt="Manufacturing facility"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <div className="inline-block">
                <span className="text-sm md:text-base font-semibold text-blue-600 bg-blue-50 px-4 py-2 rounded-full border border-blue-100">
                  Precision Engineering Excellence
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
                Manufacturing <span className="text-blue-600">Solutions</span> for Tomorrow
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
                Delivering high-quality automotive and precision-engineered components with reliability, innovation, and manufacturing excellence.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <motion.div
                whileHover={{ scale: 1.05, rotateY: 10 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="flex-1"
              >
                <Link
                  href="/products"
                  className="block px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all duration-200 text-center flex items-center justify-center gap-2 shadow-lg hover:shadow-2xl transform hover:translate-y-[-2px]"
                >
                  Explore Products
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, rotateY: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="flex-1"
              >
                <Link
                  href="/contact"
                  className="block px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-200 text-center transform hover:translate-y-[-2px]"
                >
                  Get Free Quote
                </Link>
              </motion.div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-200">
              <div>
                <p className="text-2xl md:text-3xl font-bold text-blue-600">25+</p>
                <p className="text-sm text-slate-600">Years Experience</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-blue-600">500+</p>
                <p className="text-sm text-slate-600">Clients Worldwide</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-blue-600">10K+</p>
                <p className="text-sm text-slate-600">Products Daily</p>
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ rotateY: 15, rotateX: 5, scale: 1.02 }}
            className="relative h-64 sm:h-80 md:h-96 lg:h-full perspective"
            style={{ perspective: "1200px" }}
          >
            <Image
              src="/hero-industrial.jpg"
              alt="Industrial manufacturing facility"
              fill
              className="object-cover rounded-2xl shadow-2xl hover:shadow-3xl transition-shadow duration-300"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent rounded-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
