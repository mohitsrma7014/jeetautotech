'use client';

import {
  Users,
  Wrench,
  Truck,
  DollarSign,
  Shield,
  Settings
} from 'lucide-react';

const features = [
  {
    icon: Users,

    title: 'Skilled Workforce',

    description:
      'Experienced engineers, technicians and operators focused on precision manufacturing excellence.'
  },

  {
    icon: Wrench,

    title: 'In-House Tooling',

    description:
      'Dedicated tooling and development support for faster setup, customization and production efficiency.'
  },

  {
    icon: Truck,

    title: 'On-Time Delivery',

    description:
      'Efficient production planning and logistics support ensuring timely dispatch and customer satisfaction.'
  },

  {
    icon: DollarSign,

    title: 'Competitive Pricing',

    description:
      'Cost-effective manufacturing solutions without compromising quality and performance.'
  },

  {
    icon: Shield,

    title: 'Quality Assurance',

    description:
      'Strict inspection processes at every production stage to ensure reliable and defect-free components.'
  },

  {
    icon: Settings,

    title: 'Custom Product Development',

    description:
      'Capability to manufacture customized components according to customer drawings and specifications.'
  }
];

export default function WhyChooseSection() {

  return (

    <section className="
    py-14
    md:py-24
    bg-white
    relative
    overflow-hidden
    ">

      {/* Background Effects */}

      <div className="
      absolute
      top-0
      right-0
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
      left-0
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
          border
          border-blue-100
          text-blue-600
          font-semibold
          text-sm
          ">

            WHY JEET AUTOTECH

          </span>

          <h2 className="
          text-4xl
          md:text-5xl
          lg:text-6xl
          font-bold
          text-slate-900
          ">

            Why Choose

            <span className="text-blue-600">
              {" "}Jeet Autotech
            </span>

          </h2>

          <p className="
          text-lg
          text-slate-600
          max-w-3xl
          mx-auto
          leading-relaxed
          ">

            Delivering precision engineered automotive and industrial
            components with quality assurance, skilled manufacturing,
            competitive pricing and customer-focused solutions.

          </p>

        </div>

        {/* Cards */}

        <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        gap-7
        ">

          {features.map((feature, index) => {

            const Icon = feature.icon;

            return (

              <div

                key={index}

                className="
                bg-gradient-to-br
                from-blue-50
                to-white
                rounded-3xl
                p-8
                border
                border-blue-100
                hover:border-blue-300
                hover:shadow-2xl
                hover:-translate-y-2
                transition-all
                duration-300
                group
                "

              >

                <div className="
                w-14
                h-14
                rounded-xl
                bg-blue-100
                flex
                items-center
                justify-center
                mb-5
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

                <h3 className="
                text-xl
                font-bold
                text-slate-900
                mb-3
                group-hover:text-blue-600
                transition-colors
                ">

                  {feature.title}

                </h3>

                <p className="
                text-slate-600
                leading-relaxed
                ">

                  {feature.description}

                </p>

              </div>

            );

          })}

        </div>

      </div>

    </section>

  );
}