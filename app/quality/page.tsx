import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import Image from 'next/image';
import { Award, CheckCircle, Gauge, Shield } from 'lucide-react';

const certifications = [
  {
    icon: Award,
    title: 'ISO 9001:2015',
    description: 'International quality management system certification',
    year: '2015',
  },
  {
    icon: Shield,
    title: 'ISO/TS 16949',
    description: 'Automotive industry quality standard compliance',
    year: '2018',
  },
  {
    icon: CheckCircle,
    title: 'OEM Approved',
    description: 'Certified supplier for multiple OEM manufacturers',
    year: 'Current',
  },
  {
    icon: Gauge,
    title: 'Environment Certified',
    description: 'Environmental management and sustainability standards',
    year: '2020',
  },
];

const inspectionProcess = [
  {
    stage: 'Raw Material Inspection',
    description: 'Chemical composition and physical property verification',
    tools: 'Spectrometer, Hardness tester, Dimensional check',
  },
  {
    stage: 'In-Process Inspection',
    description: 'Real-time monitoring during manufacturing',
    tools: 'CNC sensors, Visual inspection, Sample testing',
  },
  {
    stage: 'Final Inspection',
    description: 'Complete dimensional and functional verification',
    tools: 'CMM, Optical inspection, Functional testing',
  },
  {
    stage: 'Packaging Inspection',
    description: 'Pre-dispatch quality verification and documentation',
    tools: 'Weight verification, Surface inspection, Documentation check',
  },
];

const measuringInstruments = [
  { name: 'Coordinate Measuring Machine (CMM)', accuracy: '±0.01mm' },
  { name: 'Optical Projector', accuracy: '±0.005mm' },
  { name: 'Vernier Caliper', accuracy: '±0.05mm' },
  { name: 'Micrometer Screw Gauge', accuracy: '±0.01mm' },
  { name: 'Surface Roughness Tester', accuracy: '±0.1μm' },
  { name: 'Hardness Testing Machine', accuracy: '±2%' },
];

export default function QualityPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-background to-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground text-balance">
              Quality Assurance & Standards
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
              Unwavering commitment to excellence at every stage of manufacturing
            </p>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-16 text-balance">
            Certifications & <span className="text-blue-600">Standards</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 text-center border border-blue-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-4">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{cert.title}</h3>
                  <p className="text-sm text-slate-600 mb-4">{cert.description}</p>
                  <p className="text-xs font-semibold text-blue-600">{cert.year}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quality Policy */}
      <section className="py-20 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground text-center mb-8 text-balance">
              Our Quality Policy
            </h2>
            <div className="bg-white rounded-xl p-8 border border-border shadow-lg space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                At Jeet Autotech, quality is not just a goal—it is our fundamental commitment to
                every customer. We believe that excellence is achieved through:
              </p>
              <ul className="space-y-3 ml-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span>Continuous improvement in manufacturing processes and systems</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span>Rigorous inspection and testing at every stage of production</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span>Investment in advanced equipment and skilled workforce</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span>Compliance with international quality standards and regulations</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span>Customer feedback integration and responsive improvements</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Inspection Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground text-center mb-16 text-balance">
            Quality Control Process
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative h-80 rounded-xl overflow-hidden shadow-lg">
              <Image
                src="/quality-inspection.jpg"
                alt="Quality control inspection"
                fill
                className="object-cover"
              />
            </div>

            <div className="space-y-4">
              {inspectionProcess.map((process, index) => (
                <div
                  key={index}
                  className="bg-secondary/30 rounded-lg p-6 border border-transparent hover:border-primary hover:bg-white transition-all"
                >
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {index + 1}. {process.stage}
                  </h3>
                  <p className="text-muted-foreground mb-3">{process.description}</p>
                  <p className="text-sm font-mono bg-accent/50 text-primary p-2 rounded">
                    Tools: {process.tools}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Measuring Instruments */}
      <section className="py-20 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground text-center mb-16 text-balance">
            Precision Measurement Instruments
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {measuringInstruments.map((instrument, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-6 border border-border hover:shadow-lg transition-shadow text-center"
              >
                <h3 className="text-lg font-bold text-foreground mb-2">{instrument.name}</h3>
                <div className="flex items-center justify-center gap-2">
                  <Gauge className="w-5 h-5 text-primary" />
                  <p className="font-mono text-primary font-semibold">{instrument.accuracy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-16 text-balance">
            Quality <span className="text-blue-600">Metrics</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border-2 border-blue-200 rounded-xl p-8 text-center shadow-lg hover:shadow-xl hover:border-blue-400 transition-all duration-300">
              <p className="text-5xl lg:text-6xl font-bold text-blue-600 mb-2">99.8%</p>
              <p className="text-lg font-medium text-slate-700">Defect-Free Delivery Rate</p>
            </div>

            <div className="bg-white border-2 border-blue-200 rounded-xl p-8 text-center shadow-lg hover:shadow-xl hover:border-blue-400 transition-all duration-300">
              <p className="text-5xl lg:text-6xl font-bold text-blue-600 mb-2">±0.02mm</p>
              <p className="text-lg font-medium text-slate-700">Dimensional Tolerance</p>
            </div>

            <div className="bg-white border-2 border-blue-200 rounded-xl p-8 text-center shadow-lg hover:shadow-xl hover:border-blue-400 transition-all duration-300">
              <p className="text-5xl lg:text-6xl font-bold text-blue-600 mb-2">100%</p>
              <p className="text-lg font-medium text-slate-700">First-Pass Inspection Rate</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
