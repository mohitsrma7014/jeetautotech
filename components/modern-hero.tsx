'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function ModernHero() {
  return (
    <section className="relative w-full pt-24 pb-16 md:pt-32 md:pb-20 overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-industrial.jpg"
          alt="Jeet Autotech Manufacturing Facility"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-7"
          >

            {/* Badge */}
            <div>
              <span className="inline-block px-5 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-semibold text-sm">
                ISO 9001:2015 Certified • Precision Engineering Excellence
              </span>
            </div>

            {/* Heading */}
            <div className="space-y-5">

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-slate-900">

                Precision Engineered

                <span className="text-blue-600">
                  {" "}Automotive Components
                </span>

                <br />

                Driving Quality & Innovation

              </h1>

              <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                Jeet Autotech manufactures precision automotive and engineering
                components with advanced production capabilities, CNC machining,
                quality assurance, and OEM development support for industrial clients.
              </p>

            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 pt-3">

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex-1"
              >
                <Link
                  href="/products"
                  className="
                  flex
                  items-center
                  justify-center
                  gap-2
                  px-8
                  py-4
                  rounded-xl
                  bg-blue-600
                  text-white
                  font-semibold
                  hover:bg-blue-700
                  transition
                  shadow-lg
                  "
                >
                  Explore Products

                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex-1"
              >
                <Link
                  href="/contact"
                  className="
                  flex
                  items-center
                  justify-center
                  px-8
                  py-4
                  rounded-xl
                  border-2
                  border-blue-600
                  text-blue-600
                  font-semibold
                  hover:bg-blue-50
                  transition
                  "
                >
                  Get Free Quote
                </Link>
              </motion.div>

            </div>

            {/* COMPANY STATS */}

            <div className="grid grid-cols-3 gap-5 pt-8 border-t border-slate-200">

              <div>
                <h3 className="text-3xl font-bold text-blue-600">
                  2014
                </h3>

                <p className="text-sm text-slate-600">
                  Established
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-blue-600">
                  50+
                </h3>

                <p className="text-sm text-slate-600">
                  Team Members
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-blue-600">
                  ₹3.2Cr
                </h3>

                <p className="text-sm text-slate-600">
                  Production Capacity
                </p>
              </div>

            </div>

          </motion.div>

          {/* RIGHT IMAGE */}

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.7,
              delay: 0.2
            }}
            className="
            relative
            h-[320px]
            md:h-[450px]
            lg:h-[550px]
            "
          >

            <Image
              src="/hero-industrial.jpg"
              alt="Jeet Autotech Plant"
              fill
              priority
              className="
              object-cover
              rounded-3xl
              shadow-2xl
              "
            />

            <div className="
            absolute
            inset-0
            rounded-3xl
            bg-gradient-to-t
            from-black/20
            to-transparent
            " />

          </motion.div>

        </div>

      </div>

    </section>
  );
}