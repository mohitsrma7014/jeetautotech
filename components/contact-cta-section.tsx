'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactCTASection() {
  return (
    <section className="py-12 md:py-20 bg-white relative overflow-hidden">
      {/* Decorative accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-600/5 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 text-balance">
            Ready to <span className="text-blue-600">Partner</span> With Us?
          </h2>
          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto text-balance">
            Let's discuss your manufacturing needs and find the perfect solution
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
          <div className="bg-white border border-blue-200 rounded-lg md:rounded-xl p-6 md:p-8 text-center hover:shadow-xl hover:shadow-blue-200 hover:border-blue-400 hover:scale-105 transition-all duration-300 animate-fade-in-up group" style={{ animationDelay: '0s' }}>
            <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-4 group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
              <Phone className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-base md:text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">Phone</h3>
            <p className="text-xs md:text-sm text-slate-600">+91-XXX-XXX-XXXX</p>
          </div>

          <div className="bg-white border border-blue-200 rounded-lg md:rounded-xl p-6 md:p-8 text-center hover:shadow-xl hover:shadow-blue-200 hover:border-blue-400 hover:scale-105 transition-all duration-300 animate-fade-in-up group" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-4 group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
              <Mail className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-base md:text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">Email</h3>
            <p className="text-xs md:text-sm text-slate-600">info@jeetautotech.com</p>
          </div>

          <div className="bg-white border border-blue-200 rounded-lg md:rounded-xl p-6 md:p-8 text-center hover:shadow-xl hover:shadow-blue-200 hover:border-blue-400 hover:scale-105 transition-all duration-300 animate-fade-in-up group" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-4 group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
              <MapPin className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-base md:text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">Location</h3>
            <p className="text-xs md:text-sm text-slate-600">Industrial Area, India</p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <Link
            href="/contact"
            className="inline-flex px-6 md:px-8 py-3 md:py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </section>
  );
}
