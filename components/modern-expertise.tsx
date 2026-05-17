'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const services = [
  {
    id: 1,
    title: 'Precision Turned Components',
    description:
      'High-precision turned components manufactured for automotive and industrial applications.',
    image: '/precision-components.jpg'
  },

  {
    id: 2,
    title: 'CNC Machined Parts',
    description:
      'Advanced CNC machining solutions ensuring dimensional accuracy and manufacturing reliability.',
    image: '/cnc-machining.jpg'
  },

  {
    id: 3,
    title: 'Automotive Precision Parts',
    description:
      'Performance-oriented automotive components developed for OEM and engineering industries.',
    image: '/automotive-components.jpg'
  },

  {
    id: 4,
    title: 'Custom Engineering Components',
    description:
      'Customized components manufactured according to customer drawings and specifications.',
    image: '/custom-engineering.jpg'
  },

  {
    id: 5,
    title: 'Cold Forging',
    description:
      'Production of durable and high-strength forged components for industrial and automotive use.',
    image: '/cold-forging.jpg'
  },

  {
    id: 6,
    title: 'OEM Product Development',
    description:
      'Complete OEM support including product development, manufacturing and bulk production.',
    image: '/oem-development.jpg'
  },

  {
    id: 7,
    title: 'Quality Assurance',
    description:
      'Strict inspection processes supported by advanced measuring instruments and quality systems.',
    image: '/quality-lab.jpg'
  }
];

export default function ModernExpertise() {

  const containerVariants = {
    hidden: {
      opacity: 0
    },

    visible: {
      opacity: 1,

      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {

    hidden: {
      opacity: 0,
      y: 25
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  };

  return (

    <section className="py-16 md:py-24 bg-white relative overflow-hidden">

      {/* Background Effects */}

      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl -z-10" />

      <div className="absolute bottom-0 left-0 w-80 h-80 bg-slate-100 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}

        <motion.div

          initial={{
            opacity: 0,
            y: -20
          }}

          whileInView={{
            opacity: 1,
            y: 0
          }}

          viewport={{
            once: true
          }}

          transition={{
            duration: 0.6
          }}

          className="text-center mb-14 md:mb-16 space-y-5"
        >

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

            JEET AUTOTECH MANUFACTURING

          </span>

          <h2 className="
          text-4xl
          md:text-5xl
          lg:text-6xl
          font-bold
          text-slate-900
          ">

            Our Manufacturing

            <span className="text-blue-600">
              {" "}Capabilities
            </span>

          </h2>

          <p className="
          text-lg
          text-slate-600
          max-w-3xl
          mx-auto
          leading-relaxed
          ">

            Jeet Autotech specializes in precision engineered automotive and
            industrial components through advanced machining, OEM development,
            cold forging solutions and strict quality control systems.

          </p>

        </motion.div>

        {/* Cards */}

        <motion.div

          variants={containerVariants}

          initial="hidden"

          whileInView="visible"

          viewport={{
            once: true
          }}

          className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-7
          "
        >

          {services.map((service) => (

            <motion.div

              key={service.id}

              variants={itemVariants}

              whileHover={{
                y: -12,
                rotateX: 4,
                rotateY: 4
              }}

              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 18
              }}

              style={{
                perspective: '1200px'
              }}

              className="
              group
              relative
              overflow-hidden
              rounded-3xl
              shadow-lg
              hover:shadow-2xl
              transition-all
              duration-300
              h-[340px]
              cursor-pointer
              "
            >

              {/* Image */}

              <div className="absolute inset-0">

                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="
                  object-cover
                  brightness-90
                  group-hover:scale-110
                  transition-transform
                  duration-700
                  "
                />

                <div className="
                absolute
                inset-0
                bg-gradient-to-t
                from-slate-950
                via-slate-900/60
                to-transparent
                " />

              </div>

              {/* Content */}

              <div className="
              absolute
              inset-0
              z-10
              flex
              flex-col
              justify-end
              p-7
              ">

                <h3 className="
                text-2xl
                font-bold
                text-white
                mb-3
                ">

                  {service.title}

                </h3>

                <p className="
                text-slate-200
                text-sm
                leading-relaxed
                ">

                  {service.description}

                </p>

                <div className="
                mt-4
                text-blue-300
                font-semibold
                inline-flex
                items-center
                gap-2
                ">

                  Explore →

                </div>

              </div>

            </motion.div>

          ))}

        </motion.div>

      </div>

    </section>

  );
}