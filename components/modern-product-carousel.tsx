'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

import {
  ChevronLeft,
  ChevronRight,
  ArrowRight
} from 'lucide-react';

const products = [
  {
    id: 1,

    name: 'Precision Turned Components',

    description:
      'High precision turned parts manufactured for automotive and industrial applications.',

    image: '/products/turned-components.jpg'
  },

  {
    id: 2,

    name: 'CNC Machined Components',

    description:
      'Advanced CNC machined products with dimensional accuracy and consistent quality.',

    image: '/products/cnc-parts.jpg'
  },

  {
    id: 3,

    name: 'Automotive Components',

    description:
      'Precision engineered automotive parts developed for OEM requirements.',

    image: '/products/automotive-parts.jpg'
  },

  {
    id: 4,

    name: 'Cold Forged Parts',

    description:
      'High strength cold forged products designed for durability and heavy applications.',

    image: '/products/cold-forging.jpg'
  },

  {
    id: 5,

    name: 'Custom Engineering Parts',

    description:
      'Customized products manufactured according to customer drawings and specifications.',

    image: '/products/custom-parts.jpg'
  },

  {
    id: 6,

    name: 'OEM Manufacturing',

    description:
      'Bulk production and OEM development support for industrial customers.',

    image: '/products/oem-parts.jpg'
  }
];

export default function ModernProductCarousel() {

  const [current, setCurrent] = useState(0);

  const [direction, setDirection] = useState(1);

  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {

    if (!autoPlay) return;

    const timer = setInterval(() => {

      setDirection(1);

      setCurrent(
        (prev) =>
          (prev + 1) %
          products.length
      );

    }, 4000);

    return () => clearInterval(timer);

  }, [autoPlay]);

  const paginate = (dir: number) => {

    setDirection(dir);

    setAutoPlay(false);

    setCurrent(
      (prev) =>
        (prev + dir + products.length) %
        products.length
    );

    setTimeout(
      () => setAutoPlay(true),
      7000
    );

  };

  const slideVariants = {

    enter: (dir:number) => ({
      x: dir > 0 ? 800 : -800,
      opacity: 0
    }),

    center: {
      x: 0,
      opacity: 1
    },

    exit: (dir:number) => ({
      x: dir < 0 ? 800 : -800,
      opacity: 0
    })

  };

  return (

    <section className="
    py-16
    md:py-24
    bg-white
    ">

      <div className="
      max-w-7xl
      mx-auto
      px-4
      sm:px-6
      lg:px-8
      ">

        {/* Heading */}

        <div className="
        text-center
        mb-14
        space-y-5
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
          text-sm
          font-semibold
          ">

            PRODUCT SHOWCASE

          </span>

          <h2 className="
          text-4xl
          md:text-5xl
          font-bold
          text-slate-900
          ">

            Featured

            <span className="text-blue-600">
              {" "}Products
            </span>

          </h2>

          <p className="
          text-lg
          text-slate-600
          max-w-3xl
          mx-auto
          ">

            Explore precision engineered products manufactured by Jeet Autotech.

          </p>

        </div>

        {/* Main Slider */}

        <div className="
        relative
        h-[600px]
        md:h-[520px]
        mb-12
        ">

          <AnimatePresence
            mode="wait"
            custom={direction}
          >

            <motion.div

              key={current}

              custom={direction}

              variants={slideVariants}

              initial="enter"

              animate="center"

              exit="exit"

              transition={{
                duration: 0.5
              }}

              className="
              absolute
              inset-0
              "
            >

              <div className="
              bg-white
              rounded-3xl
              overflow-hidden
              shadow-2xl
              grid
              lg:grid-cols-2
              h-full
              ">

                {/* Image */}

                <div className="
                relative
                h-[320px]
                lg:h-full
                ">

                  <Image
                    src={products[current].image}
                    alt={products[current].name}
                    fill
                    className="object-cover"
                  />

                </div>

                {/* Content */}

                <div className="
                p-10
                flex
                flex-col
                justify-center
                ">

                  <h3 className="
                  text-4xl
                  font-bold
                  text-slate-900
                  mb-5
                  ">

                    {products[current].name}

                  </h3>

                  <p className="
                  text-slate-600
                  text-lg
                  leading-relaxed
                  mb-8
                  ">

                    {products[current].description}

                  </p>

                  <button className="
                  inline-flex
                  items-center
                  gap-3
                  text-blue-600
                  font-semibold
                  ">

                    Explore Product

                    <ArrowRight />

                  </button>

                </div>

              </div>

            </motion.div>

          </AnimatePresence>

          {/* Buttons */}

          <button
            onClick={() => paginate(-1)}
            className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            w-12
            h-12
            rounded-full
            bg-blue-600
            text-white
            flex
            items-center
            justify-center
            z-20
            "
          >

            <ChevronLeft />

          </button>

          <button
            onClick={() => paginate(1)}
            className="
            absolute
            right-4
            top-1/2
            -translate-y-1/2
            w-12
            h-12
            rounded-full
            bg-blue-600
            text-white
            flex
            items-center
            justify-center
            z-20
            "
          >

            <ChevronRight />

          </button>

        </div>

        {/* Bottom Cards */}

        <div className="
        grid
        grid-cols-1
        md:grid-cols-2
        lg:grid-cols-3
        gap-6
        ">

          {products.map((item) => (

            <div
              key={item.id}
              className="
              bg-slate-50
              rounded-2xl
              p-6
              border
              border-slate-200
              "
            >

              <h4 className="
              text-xl
              font-bold
              text-slate-900
              mb-2
              ">

                {item.name}

              </h4>

              <p className="text-slate-600">

                {item.description}

              </p>

            </div>

          ))}

        </div>

      </div>

    </section>

  );

}