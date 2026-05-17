import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import Image from 'next/image';
import {
  CheckCircle,
  Award,
  Users,
  Factory,
  Cog,
  ShieldCheck,
} from 'lucide-react';

const visionMission = [
  {
    icon: Award,
    title: 'Our Vision',
    description:
      'To become a trusted global manufacturer of precision engineered automotive components, CNC machined parts and cold forged products by delivering superior quality and innovation.',
  },

  {
    icon: Users,
    title: 'Our Mission',
    description:
      'To provide reliable manufacturing solutions through advanced technology, skilled manpower, quality systems and customer-focused production processes.',
  },
];

const strengths = [
  'Precision Turned Components Manufacturing',
  'Advanced CNC Machining Facility',
  'Cold Forged Components Production',
  'Automotive Parts Manufacturing',
  'OEM Manufacturing & Supply Solutions',
  'Strict Quality Control & Inspection',
  'Experienced Technical Team',
  'Customer Specific Component Development',
  'Timely Delivery System',
  'ISO Quality Standards Implementation',
];

const timeline = [
  {
    year: 'Foundation',
    event:
      'Started operations with focus on precision engineering and automotive manufacturing.',
  },

  {
    year: 'Expansion',
    event:
      'Added CNC machining capabilities and upgraded production machinery.',
  },

  {
    year: 'Cold Forging',
    event:
      'Expanded into cold forged components manufacturing for automotive applications.',
  },

  {
    year: 'OEM Supply',
    event:
      'Started supplying components for OEM and industrial customers.',
  },

  {
    year: 'Today',
    event:
      'Serving automotive and engineering industries with precision components and manufacturing excellence.',
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">

      <Navbar />

      {/* HERO */}

      <section className="pt-32 pb-20 bg-gradient-to-b from-blue-50 via-white to-white">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <span className="inline-block px-5 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold mb-5">
            Precision Engineering Excellence
          </span>

          <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-6">

            About
            <span className="text-blue-600">
              {' '}Jeet Autotech
            </span>

          </h1>

          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">

            Manufacturer of precision turned components,
            CNC machined parts,
            cold forged products and automotive solutions
            delivering quality manufacturing excellence.

          </p>

        </div>

      </section>

      {/* COMPANY OVERVIEW */}

      <section className="py-20 bg-white">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid lg:grid-cols-2 gap-14 items-center">

            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">

              <Image
                src="/factory-floor.jpg"
                alt="Jeet Autotech Manufacturing"
                fill
                className="object-cover"
              />

            </div>

            <div>

              <span className="text-blue-600 font-semibold uppercase tracking-widest">
                Company Overview
              </span>

              <h2 className="text-4xl font-bold text-slate-900 mt-3 mb-6">

                Engineering Quality Through
                Precision Manufacturing

              </h2>

              <p className="text-lg text-slate-600 mb-5 leading-relaxed">

                Jeet Autotech is engaged in manufacturing
                precision engineered components for automotive
                and industrial applications.

                Our expertise includes:

              </p>

              <div className="space-y-4">

                <div className="flex gap-3">

                  <Cog className="w-6 h-6 text-blue-600 mt-1" />

                  <p className="text-slate-700">
                    Precision Turned Components
                  </p>

                </div>

                <div className="flex gap-3">

                  <Factory className="w-6 h-6 text-blue-600 mt-1" />

                  <p className="text-slate-700">
                    CNC Machined Components
                  </p>

                </div>

                <div className="flex gap-3">

                  <ShieldCheck className="w-6 h-6 text-blue-600 mt-1" />

                  <p className="text-slate-700">
                    Cold Forged Automotive Parts
                  </p>

                </div>

              </div>

              <p className="text-lg text-slate-600 mt-8 leading-relaxed">

                We focus on quality production,
                customer satisfaction,
                timely delivery and long-term partnerships
                with OEM manufacturers.

              </p>

            </div>

          </div>

        </div>

      </section>

      {/* VISION MISSION */}

      <section className="py-20 bg-slate-50">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid md:grid-cols-2 gap-8">

            {visionMission.map((item, index) => {

              const Icon = item.icon;

              return (

                <div
                  key={index}
                  className="
                  bg-white
                  p-8
                  rounded-2xl
                  shadow-lg
                  hover:shadow-2xl
                  transition
                  "
                >

                  <Icon className="w-10 h-10 text-blue-600 mb-4" />

                  <h3 className="text-2xl font-bold mb-4 text-slate-900">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 leading-relaxed">
                    {item.description}
                  </p>

                </div>

              );

            })}

          </div>

        </div>

      </section>

      {/* CORE STRENGTHS */}

      <section className="py-20 bg-white">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <h2 className="text-4xl font-bold text-center text-slate-900 mb-16">

            Our Core Strengths

          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            {strengths.map((item, index)=>(

              <div
                key={index}
                className="
                flex
                gap-4
                p-5
                rounded-xl
                bg-blue-50
                hover:bg-blue-100
                transition
                "
              >

                <CheckCircle className="w-6 h-6 text-blue-600 mt-1" />

                <span className="text-slate-700 font-medium">
                  {item}
                </span>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* JOURNEY */}

      <section className="py-20 bg-slate-50">

        <div className="max-w-5xl mx-auto px-4">

          <h2 className="text-4xl font-bold text-center mb-16 text-slate-900">

            Our Journey

          </h2>

          <div className="space-y-10">

            {timeline.map((item,index)=>(

              <div
                key={index}
                className="
                flex
                gap-6
                bg-white
                p-6
                rounded-xl
                shadow-md
                "
              >

                <div className="
                min-w-[90px]
                text-blue-600
                font-bold
                text-lg
                ">

                  {item.year}

                </div>

                <div className="text-slate-700">

                  {item.event}

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* PHILOSOPHY */}

      <section className="py-20 bg-white">

        <div className="max-w-6xl mx-auto px-4">

          <div className="
          bg-gradient-to-r
          from-blue-600
          to-blue-800
          rounded-3xl
          p-12
          text-center
          text-white
          ">

            <h2 className="text-4xl font-bold mb-6">

              Manufacturing Philosophy

            </h2>

            <p className="text-lg leading-relaxed max-w-4xl mx-auto">

              At Jeet Autotech we combine precision engineering,
              CNC machining technology,
              cold forging expertise and quality systems
              to manufacture reliable automotive components.

              Every product reflects our commitment toward
              accuracy,
              durability,
              innovation and customer satisfaction.

            </p>

          </div>

        </div>

      </section>

      <Footer />

    </main>
  );
}