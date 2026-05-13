'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Linkedin, Twitter } from 'lucide-react';

const footerLinks = {
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Infrastructure', href: '/infrastructure' },
    { label: 'Quality', href: '/quality' },
    { label: 'Contact', href: '/contact' },
  ],
  services: [
    { label: 'Products', href: '/products' },
    { label: 'CNC Machining', href: '/products' },
    { label: 'OEM Supply', href: '/products' },
    { label: 'Custom Solutions', href: '/contact' },
  ],
  contact: [
    { icon: 'Phone', label: '+91-XXX-XXX-XXXX' },
    { icon: 'Email', label: 'info@jeetautotech.com' },
    { icon: 'Location', label: 'Industrial Area, India' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Image
                src="/jeet-autotech-logo.png"
                alt="Jeet Autotech"
                width={100}
                height={40}
                className="h-10 w-auto"
              />
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Precision engineering solutions for modern manufacturing needs.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3 pt-2">
              <a href="#" className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors text-white">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors text-white">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors text-white">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-bold text-base md:text-lg mb-4 text-white">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-blue-400 transition-colors text-xs md:text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-bold text-base md:text-lg mb-4 text-white">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
  <li key={`${link.href}-${index}`}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-blue-400 transition-colors text-xs md:text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-base md:text-lg mb-4 text-white">Contact</h4>
            <ul className="space-y-2 md:space-y-3">
              <li className="text-slate-300 text-xs md:text-sm hover:text-blue-400 transition-colors cursor-pointer">+91-XXX-XXX-XXXX</li>
              <li className="text-slate-300 text-xs md:text-sm hover:text-blue-400 transition-colors cursor-pointer">info@jeetautotech.com</li>
              <li className="text-slate-300 text-xs md:text-sm hover:text-blue-400 transition-colors cursor-pointer">Industrial Area, India</li>
            </ul>
          </div>
        </div>

        {/* Footer Divider */}
        <div className="border-t border-gray-700 my-8" />

        {/* Footer Bottom */}
        <div className="text-center text-gray-400 text-sm">
          <p>© 2026 Jeet Autotech. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
