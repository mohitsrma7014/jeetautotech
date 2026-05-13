'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ProductGallery from './product-gallery';

export default function ProductsSection() {
  return (
    <section className="py-12 md:py-20 bg-secondary/20 relative overflow-hidden">
      {/* Decorative accents */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Our Products
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Comprehensive range of precision-engineered manufacturing solutions
          </p>
        </div>

        {/* Products Gallery */}
        <div className="mb-8 md:mb-12 animate-fade-in-up">
          <ProductGallery />
        </div>

        {/* CTA */}
        <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-primary text-white rounded-lg font-semibold hover:bg-blue-800 active:scale-95 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            View All Products
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
