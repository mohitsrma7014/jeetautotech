import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import Image from 'next/image';
import {
  Award,
  CheckCircle,
  Gauge,
  Shield,
  Phone,
  Mail,
  MapPin,
} from 'lucide-react';

const certifications = [
  {
    icon: Award,
    title: 'ISO 9001:2015',
    description:
      'Certified Quality Management System for manufacturing excellence',
    year: 'Certified',
  },

  {
    icon: Shield,
    title: 'OEM Supplier',
    description:
      'Trusted manufacturing partner for automotive industries',
    year: 'Approved',
  },

  {
    icon: CheckCircle,
    title: 'Quality Inspection',
    description:
      '100% inspection process with dimensional verification',
    year: 'Active',
  },

  {
    icon: Gauge,
    title: 'Precision Standards',
    description:
      'High accuracy manufacturing with strict tolerances',
    year: 'Current',
  },
];

const inspectionProcess = [
  {
    stage: 'Raw Material Inspection',
    description:
      'Verification of incoming material quality and dimensions',
    tools:
      'Vernier, Micrometer, Material Testing',
  },

  {
    stage: 'In Process Inspection',
    description:
      'Monitoring during production process',
    tools:
      'Sample Inspection, CNC Monitoring',
  },

  {
    stage: 'Final Quality Check',
    description:
      'Dimensional verification before dispatch',
    tools:
      'CMM, Optical Instruments',
  },

  {
    stage: 'Packaging Inspection',
    description:
      'Surface finish and dispatch verification',
    tools:
      'Visual Check, Weight Test',
  },
];

const measuringInstruments = [
  {
    name: 'Coordinate Measuring Machine',
    accuracy: '±0.01 mm',
  },

  {
    name: 'Optical Projector',
    accuracy: '±0.005 mm',
  },

  {
    name: 'Micrometer',
    accuracy: '±0.01 mm',
  },

  {
    name: 'Digital Vernier',
    accuracy: '±0.02 mm',
  },

  {
    name: 'Surface Roughness Tester',
    accuracy: '±0.1 μm',
  },

  {
    name: 'Hardness Tester',
    accuracy: '±2%',
  },
];

const gallery = [
  {
    title: 'Quality Inspection Lab',
    image: '/quality-inspection.jpg',
  },

  {
    title: 'CMM Measurement',
    image: '/cmm-machine.jpg',
  },

  {
    title: 'Testing Laboratory',
    image: '/testing-lab.jpg',
  },

  {
    title: 'Precision Verification',
    image: '/precision-testing.jpg',
  },
];

export default function QualityPage() {
  return (
    <main className="min-h-screen bg-white">

      <Navbar />

      {/* HERO */}

      <section className="pt-32 pb-16 bg-gradient-to-b from-white to-blue-50">

        <div className="max-w-7xl mx-auto px-4">

          <div className="text-center space-y-5">

            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900">

              Quality Assurance &

              <span className="text-blue-600">

                {" "}Standards

              </span>

            </h1>

            <p className="text-xl text-slate-600 max-w-3xl mx-auto">

              Advanced inspection systems,
              precision measurement and
              strict manufacturing standards.

            </p>

          </div>

        </div>

      </section>

      {/* CERTIFICATIONS */}

      <section className="py-20">

        <div className="max-w-7xl mx-auto px-4">

          <h2 className="text-4xl font-bold text-center mb-14">

            Certifications & Standards

          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            {certifications.map((cert,index)=>{

              const Icon = cert.icon;

              return(

                <div
                  key={index}
                  className="bg-white rounded-xl p-6 border border-blue-200 shadow hover:shadow-xl transition"
                >

                  <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-5">

                    <Icon className="w-7 h-7 text-blue-600"/>

                  </div>

                  <h3 className="font-bold text-lg mb-2">

                    {cert.title}

                  </h3>

                  <p className="text-slate-600 text-sm mb-3">

                    {cert.description}

                  </p>

                  <span className="text-blue-600 font-semibold text-sm">

                    {cert.year}

                  </span>

                </div>

              )

            })}

          </div>

        </div>

      </section>

      {/* QUALITY GALLERY */}

      <section className="py-20 bg-blue-50">

        <div className="max-w-7xl mx-auto px-4">

          <h2 className="text-4xl font-bold text-center mb-14">

            Quality Laboratory Gallery

          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            {gallery.map((item,index)=>(

              <div
                key={index}
                className="relative h-80 rounded-xl overflow-hidden shadow-lg group"
              >

                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-500"
                />

                <div className="absolute inset-0 bg-black/35"/>

                <div className="absolute bottom-5 left-5 text-white">

                  <h3 className="text-2xl font-bold">

                    {item.title}

                  </h3>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* INSPECTION */}

      <section className="py-20">

        <div className="max-w-7xl mx-auto px-4">

          <h2 className="text-4xl font-bold text-center mb-16">

            Inspection Process

          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            {inspectionProcess.map((item,index)=>(

              <div
                key={index}
                className="bg-white p-7 rounded-xl border shadow"
              >

                <h3 className="text-xl font-bold mb-3 text-blue-600">

                  {index+1}. {item.stage}

                </h3>

                <p className="text-slate-600 mb-4">

                  {item.description}

                </p>

                <div className="bg-blue-50 p-3 rounded">

                  <p className="text-sm">

                    Tools: {item.tools}

                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* INSTRUMENTS */}

      <section className="py-20 bg-blue-50">

        <div className="max-w-7xl mx-auto px-4">

          <h2 className="text-4xl font-bold text-center mb-14">

            Measurement Instruments

          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            {measuringInstruments.map((item,index)=>(

              <div
                key={index}
                className="bg-white rounded-xl p-6 text-center shadow"
              >

                <Gauge className="w-8 h-8 text-blue-600 mx-auto mb-4"/>

                <h3 className="font-bold mb-2">

                  {item.name}

                </h3>

                <p className="text-blue-600 font-semibold">

                  {item.accuracy}

                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* METRICS */}

      <section className="py-20">

        <div className="max-w-7xl mx-auto px-4">

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white border rounded-xl p-8 text-center shadow">

              <h3 className="text-5xl font-bold text-blue-600">

                99.8%

              </h3>

              <p>

                Defect Free Delivery

              </p>

            </div>

            <div className="bg-white border rounded-xl p-8 text-center shadow">

              <h3 className="text-5xl font-bold text-blue-600">

                ±0.02mm

              </h3>

              <p>

                Precision Tolerance

              </p>

            </div>

            <div className="bg-white border rounded-xl p-8 text-center shadow">

              <h3 className="text-5xl font-bold text-blue-600">

                100%

              </h3>

              <p>

                Inspection Coverage

              </p>

            </div>

          </div>

        </div>

      </section>

      {/* CONTACT */}

      <section className="py-20 bg-slate-950 text-white">

        <div className="max-w-5xl mx-auto px-4 text-center">

          <h2 className="text-4xl font-bold mb-10">

            Contact Quality Team

          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div>

              <Phone className="mx-auto mb-3"/>

              <p>

                +91 XXXXX XXXXX

              </p>

            </div>

            <div>

              <Mail className="mx-auto mb-3"/>

              <p>

                info@jeetautotech.com

              </p>

            </div>

            <div>

              <MapPin className="mx-auto mb-3"/>

              <p>

                RIICO Industrial Area,
                Rajasthan, India

              </p>

            </div>

          </div>

        </div>

      </section>

      <Footer />

    </main>
  );
}