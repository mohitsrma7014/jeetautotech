'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const galleryItems = [
  {
    id: 1,
    title: 'Precision Turned Components',

    description:
      'High precision turned parts for automotive and engineering applications.',

    image: '/products/turned-components.jpg'
  },

  {
    id: 2,

    title: 'CNC Machined Parts',

    description:
      'Advanced CNC manufactured components with high dimensional accuracy.',

    image: '/products/cnc-parts.jpg'
  },

  {
    id: 3,

    title: 'Automotive Precision Parts',

    description:
      'Automotive components developed for OEM and industrial usage.',

    image: '/products/automotive-parts.jpg'
  },

  {
    id: 4,

    title: 'Cold Forged Components',

    description:
      'Durable forged products manufactured for heavy-duty applications.',

    image: '/products/cold-forging.jpg'
  },

  {
    id: 5,

    title: 'Custom Engineering Parts',

    description:
      'Customized components built according to client specifications.',

    image: '/products/custom-parts.jpg'
  },

  {
    id: 6,

    title: 'OEM Product Solutions',

    description:
      'Production support and bulk manufacturing for OEM requirements.',

    image: '/products/oem-parts.jpg'
  }
];

export default function ProductGallery() {

  const [currentIndex, setCurrentIndex] = useState(0);

  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {

    if (isAutoPlay) {

      autoPlayRef.current = setInterval(() => {

        setCurrentIndex(
          (prev) => (prev + 1) % galleryItems.length
        );

      }, 3500);

    }

    return () => {

      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }

    };

  }, [isAutoPlay]);

  const handlePrevious = () => {

    setIsAutoPlay(false);

    setCurrentIndex(
      (prev) =>
        (prev - 1 + galleryItems.length) %
        galleryItems.length
    );

  };

  const handleNext = () => {

    setIsAutoPlay(false);

    setCurrentIndex(
      (prev) =>
        (prev + 1) %
        galleryItems.length
    );

  };

  const handleDotClick = (index: number) => {

    setIsAutoPlay(false);

    setCurrentIndex(index);

  };

  const visibleItems = [];

  for (let i = 0; i < 3; i++) {

    visibleItems.push(
      galleryItems[
        (currentIndex + i) %
        galleryItems.length
      ]
    );

  }

  return (

    <section className="w-full">

      {/* Header */}

      <div className="
      text-center
      mb-12
      space-y-4
      ">

        <span className="
        inline-block
        px-5
        py-2
        rounded-full
        bg-blue-50
        text-blue-600
        border
        border-blue-100
        font-semibold
        text-sm
        ">

          PRODUCT GALLERY

        </span>

        <h2 className="
        text-4xl
        md:text-5xl
        font-bold
        text-slate-900
        ">

          Our Product

          <span className="text-blue-600">
            {" "}Gallery
          </span>

        </h2>

        <p className="
        text-lg
        text-slate-600
        max-w-3xl
        mx-auto
        ">

          Explore precision engineered automotive,
          CNC machined and custom manufactured
          components from Jeet Autotech.

        </p>

      </div>

      {/* Gallery */}

      <div className="
      grid
      grid-cols-1
      md:grid-cols-2
      lg:grid-cols-3
      gap-8
      ">

        {visibleItems.map((item, index) => (

          <motion.div

            key={item.id}

            initial={{
              opacity: 0,
              y: 30
            }}

            animate={{
              opacity: 1,
              y: 0
            }}

            transition={{
              duration: 0.5,
              delay: index * 0.1
            }}

            whileHover={{
              y: -10
            }}

            className="
            bg-white
            rounded-3xl
            overflow-hidden
            shadow-lg
            hover:shadow-2xl
            transition-all
            duration-300
            "
          >

            <div className="
            relative
            h-[260px]
            overflow-hidden
            ">

              <Image
                src={item.image}
                alt={item.title}
                fill
                className="
                object-cover
                hover:scale-110
                transition-transform
                duration-700
                "
              />

            </div>

            <div className="p-7">

              <h3 className="
              text-xl
              font-bold
              text-slate-900
              mb-3
              ">

                {item.title}

              </h3>

              <p className="
              text-slate-600
              leading-relaxed
              ">

                {item.description}

              </p>

            </div>

          </motion.div>

        ))}

      </div>

      {/* Navigation */}

      <div className="
      flex
      justify-center
      items-center
      gap-5
      mt-10
      ">

        <button
          onClick={handlePrevious}
          className="
          w-12
          h-12
          rounded-xl
          bg-blue-600
          text-white
          flex
          items-center
          justify-center
          "
        >

          <ChevronLeft />

        </button>

        {galleryItems.map((_, index) => (

          <button

            key={index}

            onClick={() =>
              handleDotClick(index)
            }

            className={`
            h-2
            rounded-full
            transition-all

            ${
              index === currentIndex

              ? 'w-8 bg-blue-600'

              : 'w-2 bg-gray-300'
            }
            `}
          />

        ))}

        <button
          onClick={handleNext}
          className="
          w-12
          h-12
          rounded-xl
          bg-blue-600
          text-white
          flex
          items-center
          justify-center
          "
        >

          <ChevronRight />

        </button>

      </div>

    </section>

  );
}