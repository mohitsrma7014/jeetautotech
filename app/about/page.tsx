import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import Image from 'next/image';
import { CheckCircle, Award, Users, Zap } from 'lucide-react';

const visionMission = [
  {
    icon: Award,
    title: 'Vision',
    description:
      'To be a globally recognized leader in precision manufacturing, known for innovation, quality, and customer excellence.',
  },
  {
    icon: Users,
    title: 'Mission',
    description:
      'To deliver exceptional precision-engineered components through advanced manufacturing processes, skilled expertise, and unwavering commitment to quality.',
  },
];

const strengths = [
  'Decades of manufacturing expertise and industry knowledge',
  'State-of-the-art machinery and technology infrastructure',
  'Highly skilled and experienced technical workforce',
  'ISO 9001:2015 certified quality management systems',
  'Reliable supply chain and on-time delivery',
  'Customer-centric approach and flexible solutions',
  'Continuous innovation and process improvement',
  'Competitive pricing without quality compromise',
];

const timeline = [
  { year: '2000s', event: 'Company founded with vision for precision manufacturing' },
  { year: '2010', event: 'Expanded manufacturing capabilities with advanced machinery' },
  { year: '2015', event: 'Achieved ISO 9001:2015 certification' },
  { year: '2020', event: 'Expanded client base to global OEM partners' },
  { year: 'Present', event: 'Continuing growth and innovation in automotive sector' },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-background to-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground text-balance">
              About Jeet Autotech
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
              Precision engineering solutions delivered with integrity, innovation, and excellence
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-xl overflow-hidden shadow-lg">
              <Image
                src="/factory-floor.jpg"
                alt="Jeet Autotech facility"
                fill
                className="object-cover"
              />
            </div>

            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-foreground text-balance">
                Our Company Story
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Jeet Autotech is a professionally managed manufacturing company with decades of
                expertise in precision engineering. We specialize in automotive and industrial
                components, delivering solutions that meet the highest quality standards.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our commitment to excellence, combined with advanced manufacturing capabilities and
                a skilled workforce, has made us a trusted partner for global OEM suppliers and
                industrial clients.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We believe in continuous innovation, sustainable practices, and building
                long-term relationships based on trust, quality, and mutual growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {visionMission.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-8 border border-transparent hover:border-primary shadow-lg transition-all"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                    <h3 className="text-2xl font-bold text-foreground">{item.title}</h3>
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Strengths */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground text-center mb-16 text-balance">
            Our Core Strengths
          </h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {strengths.map((strength, index) => (
              <div key={index} className="flex gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-lg text-muted-foreground">{strength}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground text-center mb-16 text-balance">
            Our Journey
          </h2>

          <div className="max-w-3xl mx-auto">
            {timeline.map((item, index) => (
              <div key={index} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 bg-primary rounded-full" />
                  {index < timeline.length - 1 && (
                    <div className="w-0.5 h-24 bg-border mt-2" />
                  )}
                </div>
                <div>
                  <p className="text-lg font-bold text-primary">{item.year}</p>
                  <p className="text-lg text-foreground">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing Philosophy */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary/10 to-accent rounded-xl p-12 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6 text-balance">
              Our Manufacturing Philosophy
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-balance">
              We believe in combining traditional manufacturing excellence with modern technology
              and innovation. Every component we produce represents our commitment to precision,
              reliability, and customer satisfaction. Quality is not just a goal—it&apos;s a fundamental
              principle embedded in every step of our manufacturing process.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
