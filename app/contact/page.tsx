import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import ContactForm from '@/components/contact-form';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 text-balance">
              Contact <span className="text-blue-600">Us</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto text-balance">
              Get in touch with our team for inquiries, quotes, and partnership opportunities
            </p>
          </div>
        </div>
      </section>

      {/* Quick Info Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 text-center border border-blue-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-4">
                <Phone className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Phone</h3>
              <p className="text-slate-600">+91-XXX-XXX-XXXX</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 text-center border border-blue-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-4">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Email</h3>
              <p className="text-slate-600">info@jeetautotech.com</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 text-center border border-blue-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-4">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Location</h3>
              <p className="text-slate-600">Industrial Area, India</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 text-center border border-blue-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-4">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Hours</h3>
              <p className="text-slate-600">Mon-Fri 9AM-6PM IST</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <ContactForm />

      {/* Map Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-12 text-balance">
            Our <span className="text-blue-600">Location</span>
          </h2>

          <div className="rounded-xl overflow-hidden shadow-lg h-96 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center border-2 border-blue-300">
            <div className="text-center space-y-4">
              <MapPin className="w-16 h-16 text-blue-600 mx-auto" />
              <div>
                <p className="text-lg font-semibold text-slate-900">Jeet Autotech</p>
                <p className="text-slate-600">Industrial Area, India</p>
              </div>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-2 bg-primary text-white rounded-lg hover:bg-blue-800 transition-colors"
              >
                View on Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground text-center mb-12 text-balance">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {[
              {
                q: 'What is your minimum order quantity?',
                a: 'Our minimum order quantity varies depending on the product. For most items, we accept orders from 100 units. Contact us for specific details.',
              },
              {
                q: 'Do you provide custom manufacturing solutions?',
                a: 'Yes, we specialize in custom manufacturing. Our engineering team can work with you to design and produce components per your specifications.',
              },
              {
                q: 'What is your typical delivery timeframe?',
                a: 'Standard orders are delivered within 2-4 weeks. Rush orders can be accommodated based on capacity. Contact us for specific timelines.',
              },
              {
                q: 'Do you have international clients?',
                a: 'Yes, we supply to clients globally. We have experience with international shipping, documentation, and compliance requirements.',
              },
              {
                q: 'What quality certifications do you have?',
                a: 'We are ISO 9001:2015 certified and comply with ISO/TS 16949 automotive standards. We are approved suppliers for multiple OEM manufacturers.',
              },
              {
                q: 'Can you handle rush orders?',
                a: 'Yes, we can accommodate rush orders based on our production capacity. Contact us immediately with your requirements for quick turnaround.',
              },
            ].map((faq, index) => (
              <details
                key={index}
                className="group border border-border rounded-lg overflow-hidden hover:border-primary transition-colors"
              >
                <summary className="px-6 py-4 font-semibold text-foreground cursor-pointer bg-secondary/30 hover:bg-secondary group-open:bg-accent group-open:text-primary transition-colors">
                  {faq.q}
                </summary>
                <div className="px-6 py-4 text-muted-foreground">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
