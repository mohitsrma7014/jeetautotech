'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="pt-20 md:pt-32 pb-12 md:pb-20 bg-gradient-to-b from-background via-background to-secondary/20 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl opacity-40 -z-10" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl opacity-30 -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 md:space-y-8 animate-fade-in-up" style={{ animationDelay: '0s' }}>
            <div className="space-y-3 md:space-y-4">
              <div className="inline-block">
                <span className="text-primary font-semibold text-sm md:text-base">Welcome to Jeet Autotech</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                Precision Engineering for Modern Manufacturing
              </h1>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed text-balance max-w-lg">
                Delivering high-quality automotive and precision-engineered components with reliability, innovation, and manufacturing excellence.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link
                href="/products"
                className="px-6 md:px-8 py-3 md:py-4 bg-primary text-white rounded-lg font-semibold hover:bg-blue-800 active:scale-95 transition-all duration-200 text-center shadow-lg hover:shadow-xl"
              >
                Explore Products
              </Link>
              <Link
                href="/contact"
                className="px-6 md:px-8 py-3 md:py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-accent active:scale-95 transition-all duration-200 text-center"
              >
                Get Free Quote
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
              <div>
                <p className="text-2xl md:text-3xl font-bold text-primary">25+</p>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Clients Worldwide</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-primary">10000+</p>
                <p className="text-sm text-muted-foreground">Products Daily</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-64 sm:h-80 md:h-96 lg:h-full min-h-[300px] animate-fade-in-down" style={{ animationDelay: '0.2s' }}>
            <Image
              src="/hero-industrial.jpg"
              alt="Industrial manufacturing facility"
              fill
              className="object-cover rounded-xl shadow-2xl"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {/* Overlay accent */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent rounded-xl" />
            {/* Corner accent */}
            <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
