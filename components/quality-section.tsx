'use client';

import {
  CheckCircle,
  Shield,
  Award,
  Microscope
} from 'lucide-react';

import Image from 'next/image';

const qualityPoints = [
  {
    icon: Award,

    title: 'ISO 9001:2015 Certified',

    description:
      'Certified quality management system ensuring reliable manufacturing processes and compliance standards.'
  },

  {
    icon: Shield,

    title: 'Quality Assurance System',

    description:
      'Strict quality inspection at every manufacturing stage for defect prevention and process control.'
  },

  {
    icon: Microscope,

    title: 'Advanced Inspection Lab',

    description:
      'Equipped with measuring instruments and inspection facilities for precision verification.'
  },

  {
    icon: CheckCircle,

    title: 'Customized Product Support',

    description:
      'Capability to develop components according to customer drawings and technical specifications.'
  }
];

export default function QualitySection() {
  return (

    <section className="py-14 md:py-24 bg-white relative overflow-hidden">

      {/* Background Effects */}

      <div className="
      absolute
      top-0
      left-0
      w-96
      h-96
      bg-blue-600/5
      rounded-full
      blur-3xl
      -z-10
      " />

      <div className="
      absolute
      bottom-0
      right-0
      w-80
      h-80
      bg-slate-100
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
          border
          border-blue-100
          text-blue-600
          font-semibold
          text-sm
          ">

            QUALITY & INSPECTION

          </span>

          <h2 className="
          text-4xl
          md:text-5xl
          font-bold
          text-slate-900
          ">

            Quality

            <span className="text-blue-600">
              {" "}Excellence
            </span>

          </h2>

          <p className="
          text-lg
          text-slate-600
          max-w-3xl
          mx-auto
          leading-relaxed
          ">

            Jeet Autotech follows strict manufacturing standards,
            advanced inspection procedures and certified quality
            systems to ensure precision, durability and customer
            satisfaction.

          </p>

        </div>

        {/* Main Grid */}

        <div className="
        grid
        grid-cols-1
        lg:grid-cols-2
        gap-10
        items-center
        ">

          {/* Left Image */}

          <div className="
          relative
          h-[320px]
          md:h-[450px]
          rounded-3xl
          overflow-hidden
          shadow-xl
          group
          ">

            <Image
              src="/quality-lab.jpg"
              alt="Jeet Autotech Quality Lab"
              fill
              className="
              object-cover
              group-hover:scale-105
              transition-transform
              duration-700
              "
              sizes="(max-width:768px)100vw,50vw"
            />

            <div className="
            absolute
            inset-0
            bg-gradient-to-t
            from-black/25
            to-transparent
            " />

          </div>

          {/* Right Content */}

          <div className="space-y-7">

            {qualityPoints.map((point, index) => {

              const Icon = point.icon;

              return (

                <div
                  key={index}
                  className="
                  flex
                  gap-5
                  group
                  "
                >

                  <div className="flex-shrink-0">

                    <div className="
                    w-14
                    h-14
                    rounded-xl
                    bg-blue-100
                    flex
                    items-center
                    justify-center
                    group-hover:bg-blue-600
                    transition-all
                    duration-300
                    ">

                      <Icon className="
                      w-7
                      h-7
                      text-blue-600
                      group-hover:text-white
                      transition-colors
                      " />

                    </div>

                  </div>

                  <div>

                    <h3 className="
                    text-xl
                    font-bold
                    text-slate-900
                    group-hover:text-blue-600
                    transition-colors
                    mb-2
                    ">

                      {point.title}

                    </h3>

                    <p className="
                    text-slate-600
                    leading-relaxed
                    ">

                      {point.description}

                    </p>

                  </div>

                </div>

              );

            })}

          </div>

        </div>

      </div>

    </section>

  );
}