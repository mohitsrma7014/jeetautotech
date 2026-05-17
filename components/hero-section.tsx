'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ShieldCheck, Factory, Cog } from 'lucide-react';

export default function HeroSection() {
  const stats = [
    {
      value: '2014',
      label: 'Established',
    },
    {
      value: '20+',
      label: 'Machines Installed',
    },
    {
      value: '50+',
      label: 'Skilled Workforce',
    },
    {
      value: 'ISO 9001',
      label: 'Certified Company',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#030712] min-h-[92vh] flex items-center pt-24 pb-16">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      {/* Glow Effects */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-700/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-blue-500/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      {/* Noise Texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.png')]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          
          {/* LEFT CONTENT */}
          <div className="space-y-8">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 backdrop-blur-xl">
              <ShieldCheck className="h-4 w-4 text-blue-400" />
              <span className="text-sm font-medium text-blue-100">
                ISO 9001:2015 Certified Manufacturing Company
              </span>
            </div>

            {/* Heading */}
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight tracking-tight text-white">
                Precision Engineered Components Built for{' '}
                <span className="text-blue-500">
                  Industrial Excellence
                </span>
              </h1>

              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-gray-300">
                JEET AUTOTECH delivers high-precision automotive and engineering
                components through advanced CNC machining, modern infrastructure,
                and reliable manufacturing processes trusted by industrial clients.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-700 hover:shadow-[0_0_30px_rgba(37,99,235,0.35)]"
              >
                Explore Products
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10"
              >
                Request a Quote
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-5 transition-all duration-300 hover:border-blue-500/30 hover:bg-white/[0.05]"
                >
                  <p className="text-2xl md:text-3xl font-bold text-blue-500">
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm leading-snug text-gray-400">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT IMAGE SECTION */}
          <div className="relative">
            
            {/* Main Image */}
            <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="/hero-industrial.jpg"
                alt="Jeet Autotech Manufacturing Facility"
                width={800}
                height={900}
                priority
                className="h-[650px] w-full object-cover"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
            </div>

            {/* Floating Card 1 */}
            <div className="absolute bottom-6 left-6 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-2xl p-5 shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-600/20 p-3">
                  <Factory className="h-6 w-6 text-blue-400" />
                </div>

                <div>
                  <p className="text-3xl font-bold text-white">
                    ₹3.2 Cr
                  </p>
                  <p className="text-sm text-gray-300">
                    Annual Production Capacity
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Card 2 */}
            <div className="absolute top-6 right-6 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-2xl p-5 shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-600/20 p-3">
                  <Cog className="h-6 w-6 text-blue-400" />
                </div>

                <div>
                  <p className="text-2xl font-bold text-white">
                    CNC + Power Press
                  </p>
                  <p className="text-sm text-gray-300">
                    Advanced Manufacturing Setup
                  </p>
                </div>
              </div>
            </div>

            {/* Blue Glow */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-600/20 blur-3xl rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}