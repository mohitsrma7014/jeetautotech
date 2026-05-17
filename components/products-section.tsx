'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import ProductGallery from './product-gallery';

export default function ProductsSection() {

  return (

    <section className="
    py-16
    md:py-24
    bg-slate-50
    relative
    overflow-hidden
    ">

      {/* Background Effects */}

      <div className="
      absolute
      top-10
      right-0
      w-[420px]
      h-[420px]
      bg-blue-600/5
      rounded-full
      blur-3xl
      -z-10
      " />

      <div className="
      absolute
      bottom-0
      left-0
      w-[300px]
      h-[300px]
      bg-slate-200/40
      rounded-full
      blur-3xl
      -z-10
      " />

      <div className="
      max-w-7xl
      mx-auto
      px-4
      sm:px-6
      lg:px-8
      ">

        {/* Header */}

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
          font-semibold
          text-sm
          ">

            JEET AUTOTECH PRODUCTS

          </span>

          <h2 className="
          text-4xl
          md:text-5xl
          lg:text-6xl
          font-bold
          text-slate-900
          ">

            Precision Engineered

            <span className="text-blue-600">
              {" "}Components
            </span>

          </h2>

          <p className="
          text-lg
          text-slate-600
          max-w-3xl
          mx-auto
          leading-relaxed
          ">

            Explore our range of precision turned components,
            CNC machined parts, automotive components,
            cold forged products and customized engineering
            solutions developed for industrial and OEM applications.

          </p>

        </div>

        {/* Product Gallery */}

        <div className="mb-14">

          <ProductGallery />

        </div>

        {/* Bottom Info Cards */}

        <div className="
        grid
        grid-cols-1
        md:grid-cols-3
        gap-6
        mb-12
        ">

          <div className="
          bg-white
          rounded-2xl
          p-6
          shadow-md
          border
          border-slate-100
          ">

            <h3 className="
            text-2xl
            font-bold
            text-blue-600
            mb-2
            ">

              CNC

            </h3>

            <p className="text-slate-600">

              Advanced machining solutions for precision manufacturing.

            </p>

          </div>

          <div className="
          bg-white
          rounded-2xl
          p-6
          shadow-md
          border
          border-slate-100
          ">

            <h3 className="
            text-2xl
            font-bold
            text-blue-600
            mb-2
            ">

              OEM

            </h3>

            <p className="text-slate-600">

              Product development and bulk production support.

            </p>

          </div>

          <div className="
          bg-white
          rounded-2xl
          p-6
          shadow-md
          border
          border-slate-100
          ">

            <h3 className="
            text-2xl
            font-bold
            text-blue-600
            mb-2
            ">

              FORGING

            </h3>

            <p className="text-slate-600">

              High-strength cold forged automotive components.

            </p>

          </div>

        </div>

        {/* CTA */}

        <div className="text-center">

          <Link

            href="/products"

            className="
            inline-flex
            items-center
            gap-3
            px-8
            py-4
            rounded-2xl
            bg-blue-600
            text-white
            font-semibold
            shadow-lg
            hover:bg-blue-700
            hover:scale-105
            transition-all
            duration-300
            "

          >

            View Complete Product Range

            <ArrowRight className="w-5 h-5" />

          </Link>

        </div>

      </div>

    </section>

  );

}