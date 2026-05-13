'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const galleryItems = [
  {
    id: 1,
    category: 'Automotive Components',
    description: 'Engine parts, transmission components, and driveline assemblies',
    color: 'from-blue-500 to-blue-600',
  },
  {
    id: 2,
    category: 'CNC Parts',
    description: 'Precision-machined components for industrial applications',
    color: 'from-indigo-500 to-indigo-600',
  },
  {
    id: 3,
    category: 'Turned Components',
    description: 'High-precision cylindrical parts for automotive systems',
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    id: 4,
    category: 'Forged Components',
    description: 'High-strength parts manufactured through cold forging process',
    color: 'from-teal-500 to-teal-600',
  },
  {
    id: 5,
    category: 'Custom Solutions',
    description: 'Tailored components designed to your specifications',
    color: 'from-blue-400 to-cyan-500',
  },
  {
    id: 6,
    category: 'OEM Supplies',
    description: 'Bulk supply for original equipment manufacturers',
    color: 'from-indigo-400 to-blue-500',
  },
];

export default function ProductGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-scroll functionality
  useEffect(() => {
    if (isAutoPlay) {
      autoPlayRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % galleryItems.length);
      }, 4000); // Change every 4 seconds
    }
    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlay]);

  const handlePrevious = () => {
    setIsAutoPlay(false);
    setCurrentIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  };

  const handleNext = () => {
    setIsAutoPlay(false);
    setCurrentIndex((prev) => (prev + 1) % galleryItems.length);
  };

  const handleDotClick = (index: number) => {
    setIsAutoPlay(false);
    setCurrentIndex(index);
  };

  // Calculate visible items based on screen size
  const getVisibleItems = () => {
    const itemsToShow = 3; // Show 3 items on desktop, adjust for mobile
    const items = [];
    for (let i = 0; i < itemsToShow; i++) {
      items.push(galleryItems[(currentIndex + i) % galleryItems.length]);
    }
    return items;
  };

  const visibleItems = getVisibleItems();

  return (
    <div className="relative w-full">
      {/* Gallery Container */}
      <div className="relative overflow-hidden">
        {/* Items Container */}
        <div className="relative h-80 md:h-96 lg:h-80">
          <div className="flex items-center justify-center h-full">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 w-full px-4 md:px-0">
              {visibleItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="h-full"
                >
                  <div className={`bg-gradient-to-br ${item.color} rounded-lg md:rounded-xl p-6 md:p-8 text-white h-full flex flex-col justify-between hover:shadow-2xl transition-all duration-300 hover:scale-105 group cursor-pointer`}>
                    {/* Top Section */}
                    <div>
                      <div className="w-12 h-12 bg-white/20 rounded-lg mb-4 group-hover:bg-white/30 transition-colors" />
                      <h3 className="text-lg md:text-xl font-bold mb-2 group-hover:translate-y-1 transition-transform">
                        {item.category}
                      </h3>
                    </div>
                    
                    {/* Bottom Section */}
                    <p className="text-sm text-white/90 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Arrow Indicator */}
                    <div className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-xs font-semibold">Learn More</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between mt-6 md:mt-8 px-4 md:px-0">
        <button
          onClick={handlePrevious}
          className="p-2 md:p-3 bg-primary hover:bg-blue-800 text-white rounded-lg transition-all duration-200 active:scale-95 group"
          aria-label="Previous products"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform" />
        </button>

        {/* Indicators */}
        <div className="flex items-center gap-2">
          {galleryItems.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-primary w-8'
                  : 'bg-gray-300 w-2 hover:bg-gray-400'
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              aria-label={`Go to product ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="p-2 md:p-3 bg-primary hover:bg-blue-800 text-white rounded-lg transition-all duration-200 active:scale-95 group"
          aria-label="Next products"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform" />
        </button>
      </div>

      {/* Auto-play Toggle */}
      <div className="mt-4 md:mt-6 text-center">
        <button
          onClick={() => setIsAutoPlay(!isAutoPlay)}
          className="text-xs md:text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          {isAutoPlay ? '⏸ Auto-play Active' : '▶ Resume Auto-play'}
        </button>
      </div>
    </div>
  );
}
