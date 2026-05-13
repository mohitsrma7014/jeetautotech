import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import Image from 'next/image';
import { Zap, Settings, Gauge, ArrowRight } from 'lucide-react';

const machinery = [
  {
    icon: Settings,
    title: 'CNC Turning Centers',
    description: 'Multi-axis precision turning equipment for complex cylindrical components',
    specs: 'Capacity: 200 x 300mm | Tolerance: ±0.02mm',
  },
  {
    icon: Gauge,
    title: 'CNC Milling Centers',
    description: 'Advanced milling machines for precision rectangular and irregular parts',
    specs: 'Capacity: 600 x 800mm | Speed: Up to 2000 RPM',
  },
  {
    icon: Zap,
    title: 'Cold Forging Press',
    description: 'High-capacity forging equipment for high-strength components',
    specs: 'Capacity: 150-250 Tons | Output: 5000+ units/day',
  },
  {
    icon: Settings,
    title: 'Precision Inspection Equipment',
    description: 'State-of-the-art CMM and optical inspection systems',
    specs: 'Accuracy: ±0.01mm | Full dimensional verification',
  },
  {
    icon: Gauge,
    title: 'Assembly & Testing Lines',
    description: 'Automated assembly lines with quality verification systems',
    specs: 'Capacity: 10000+ units/day | Full functional testing',
  },
  {
    icon: Zap,
    title: 'Surface Treatment Plants',
    description: 'Coating and finishing facilities for enhanced durability',
    specs: 'Processes: Plating, Anodizing, Painting | Capacity: 500+ units/day',
  },
];

const capabilities = [
  { label: 'Production Capacity', value: '1M+ units/month' },
  { label: 'Quality Control Centers', value: '5 ISO certified labs' },
  { label: 'Total Factory Area', value: '50,000 sqm' },
  { label: 'Total CNC Equipment', value: '150+ machines' },
];

export default function InfrastructurePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-background to-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground text-balance">
              Our Manufacturing Infrastructure
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
              State-of-the-art facilities equipped with advanced technology and precision equipment
            </p>
          </div>
        </div>
      </section>

      {/* Capability Highlights */}
      <section className="py-20 relative overflow-hidden bg-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="/production-capacity.jpg"
            alt="Production capacity"
            fill
            className="object-cover brightness-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/70 to-slate-900/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((item, index) => (
              <div
                key={index}
                className="bg-white/95 backdrop-blur rounded-xl p-6 text-center border border-blue-200 hover:border-blue-400 hover:shadow-xl hover:bg-white transition-all duration-300 hover:scale-105"
              >
                <p className="text-sm font-medium text-slate-600 mb-2">{item.label}</p>
                <p className="text-2xl lg:text-3xl font-bold text-blue-600">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Gallery */}
      <section className="py-20 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground text-center mb-16 text-balance">
            Manufacturing Facilities
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative h-80 rounded-xl overflow-hidden shadow-lg group">
              <Image
                src="/factory-floor.jpg"
                alt="Factory floor overview"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold">Production Floor</h3>
                <p className="text-sm opacity-90">Multi-purpose manufacturing area</p>
              </div>
            </div>

            <div className="relative h-80 rounded-xl overflow-hidden shadow-lg group">
              <Image
                src="/cnc-machinery.jpg"
                alt="CNC machinery"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold">CNC Center</h3>
                <p className="text-sm opacity-90">Precision machining equipment</p>
              </div>
            </div>

            <div className="relative h-80 rounded-xl overflow-hidden shadow-lg group">
              <Image
                src="/quality-inspection.jpg"
                alt="Quality control"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold">Quality Lab</h3>
                <p className="text-sm opacity-90">Precision measurement & testing</p>
              </div>
            </div>

            <div className="relative h-80 rounded-xl overflow-hidden shadow-lg group">
              <Image
                src="/hero-industrial.jpg"
                alt="Assembly area"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold">Assembly Line</h3>
                <p className="text-sm opacity-90">Automated assembly & testing</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Machinery Details */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-16 text-balance">
            Equipment & <span className="text-blue-600">Technology</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {machinery.map((item, index) => (
              <div
                key={index}
                className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-64 cursor-pointer"
              >
                {/* Background Image */}
                <Image
                  src="/machinery-equipment.jpg"
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500 brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 z-10">
                  <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-slate-200 text-sm mb-3 line-clamp-2">{item.description}</p>
                  <p className="text-xs text-blue-300 font-mono">{item.specs}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Process */}
      <section className="py-20 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground text-center mb-16 text-balance">
            Manufacturing Process
          </h2>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="space-y-6">
                <div className="flex gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary text-white font-bold">
                      1
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Raw Material Selection</h3>
                    <p className="text-muted-foreground mt-2">
                      Selection of premium quality raw materials meeting international standards
                    </p>
                  </div>
                </div>

                <div className="border-l-2 border-primary ml-5" />

                <div className="flex gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary text-white font-bold">
                      2
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Precision Machining</h3>
                    <p className="text-muted-foreground mt-2">
                      Advanced CNC machining with multi-axis capabilities for complex geometries
                    </p>
                  </div>
                </div>

                <div className="border-l-2 border-primary ml-5" />

                <div className="flex gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary text-white font-bold">
                      3
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Surface Treatment</h3>
                    <p className="text-muted-foreground mt-2">
                      Coating, plating, and finishing processes for enhanced durability
                    </p>
                  </div>
                </div>

                <div className="border-l-2 border-primary ml-5" />

                <div className="flex gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary text-white font-bold">
                      4
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Quality Inspection</h3>
                    <p className="text-muted-foreground mt-2">
                      Rigorous testing using CMM and precision measurement instruments
                    </p>
                  </div>
                </div>

                <div className="border-l-2 border-primary ml-5" />

                <div className="flex gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary text-white font-bold">
                      5
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Packaging & Dispatch</h3>
                    <p className="text-muted-foreground mt-2">
                      Secure packaging and timely delivery to customer locations
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
