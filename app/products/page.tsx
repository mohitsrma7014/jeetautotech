import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import Image from 'next/image';

const categories = [
  {
    title: 'Automotive Components',
    image: '/automotive-parts.jpg',
    items: [
      'Engine cylinder heads and blocks',
      'Transmission parts and gears',
      'Driveline and axle components',
      'Suspension system parts',
      'Brake system components',
    ],
  },
  {
    title: 'CNC Machined Parts',
    image: '/cnc-machining-process.jpg',
    items: [
      'Precision cylindrical components',
      'Complex multi-axis parts',
      'Industrial machinery components',
      'Hydraulic system parts',
      'Electronic equipment housing',
    ],
  },
  {
    title: 'Turned Components',
    image: '/parts-catalog.jpg',
    items: [
      'High-precision shafts',
      'Spindle components',
      'Bearing races',
      'Bushing assemblies',
      'Precision fasteners',
    ],
  },
  {
    title: 'Forged Components',
    image: '/cold-forging-process.jpg',
    items: [
      'High-strength automotive parts',
      'Industrial equipment components',
      'Connecting rods',
      'Steering components',
      'Heavy-duty fasteners',
    ],
  },
];

const specifications = [
  {
    category: 'Precision Range',
    details: ['Tolerance: ±0.02 to ±0.1mm', 'Surface finish: Ra 0.4 to 3.2', 'Dimensional accuracy: ±0.05mm'],
  },
  {
    category: 'Material Options',
    details: ['Cast Iron (FG, SG)', 'Aluminum alloys', 'Steel alloys', 'Stainless Steel', 'Brass & Copper'],
  },
  {
    category: 'Production Capacity',
    details: ['Monthly output: 1M+ units', 'Batch sizes: 100 to 100,000+', 'Turnaround: 2-4 weeks standard'],
  },
];

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-background to-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground text-balance">
              Our Products
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
              Comprehensive range of precision-engineered automotive and industrial components
            </p>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-16 text-balance">
            Product <span className="text-blue-600">Categories</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {categories.map((category, index) => (
              <div
                key={index}
                className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Background Image */}
                <Image
                  src={category.image}
                  alt={category.title}
                  width={600}
                  height={400}
                  className="object-cover w-full h-64 group-hover:scale-110 transition-transform duration-500 brightness-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h3 className="text-2xl font-bold text-white mb-4">{category.title}</h3>
                  <ul className="space-y-2">
                    {category.items.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="flex items-start gap-2 text-slate-200 text-sm"
                      >
                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specifications & Capabilities */}
      <section className="py-20 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground text-center mb-16 text-balance">
            Technical Specifications
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {specifications.map((spec, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 border border-border shadow-sm hover:shadow-lg transition-shadow"
              >
                <h3 className="text-lg font-bold text-foreground mb-4">{spec.category}</h3>
                <ul className="space-y-2">
                  {spec.details.map((detail, detailIndex) => (
                    <li
                      key={detailIndex}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Standards */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-4xl font-bold text-slate-900 text-balance">
              Quality Standards & <span className="text-blue-600">Certifications</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              All our products are manufactured under ISO 9001:2015 certified quality management
              systems. We conduct rigorous testing and inspection at every stage of production to
              ensure consistent excellence and reliability.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mt-8">
              <div className="bg-white rounded-xl p-8 border-2 border-blue-200 shadow-lg hover:shadow-xl hover:border-blue-400 transition-all duration-300">
                <p className="text-5xl font-bold text-blue-600 mb-2">99.8%</p>
                <p className="text-base font-medium text-slate-700">Defect-Free Delivery Rate</p>
              </div>
              <div className="bg-white rounded-xl p-8 border-2 border-blue-200 shadow-lg hover:shadow-xl hover:border-blue-400 transition-all duration-300">
                <p className="text-5xl font-bold text-blue-600 mb-2">±0.02mm</p>
                <p className="text-base font-medium text-slate-700">Minimum Tolerance</p>
              </div>
              <div className="bg-white rounded-xl p-8 border-2 border-blue-200 shadow-lg hover:shadow-xl hover:border-blue-400 transition-all duration-300">
                <p className="text-5xl font-bold text-blue-600 mb-2">1M+</p>
                <p className="text-base font-medium text-slate-700">Monthly Capacity</p>
              </div>
              <div className="bg-white rounded-xl p-8 border-2 border-blue-200 shadow-lg hover:shadow-xl hover:border-blue-400 transition-all duration-300">
                <p className="text-3xl font-bold text-blue-600 mb-2">ISO 9001:2015</p>
                <p className="text-base font-medium text-slate-700">Certified Quality</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Solutions */}
      <section className="py-20 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl p-12 text-center space-y-6 border border-border">
            <h2 className="text-4xl font-bold text-foreground text-balance">
              Custom Solutions Available
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We specialize in developing custom components tailored to your specific requirements.
              Our engineering team works closely with clients to design and manufacture components
              that meet exact specifications, quality standards, and delivery schedules.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-blue-800 transition-colors"
            >
              Request Custom Solution
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
