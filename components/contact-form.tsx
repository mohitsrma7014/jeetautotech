'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      subject: '',
      message: '',
    });
  };

  return (
    <section className="py-12 md:py-20 bg-white relative overflow-hidden">
      {/* Decorative accent */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Contact Information */}
          <div className="space-y-6 md:space-y-8 animate-fade-in-left">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3 md:mb-4">Get in Touch</h3>
              <p className="text-sm md:text-base text-muted-foreground mb-6 md:mb-8 leading-relaxed">
                Have questions? Our team is ready to help. Contact us today for more information
                about our products and services.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-4 md:space-y-6">
              <div className="flex gap-4 group hover:bg-accent/30 p-3 rounded-lg transition-colors">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-10 h-10 bg-accent rounded-lg group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <Phone className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1 text-sm md:text-base">Phone</h4>
                  <p className="text-muted-foreground text-xs md:text-sm">+91-XXX-XXX-XXXX</p>
                </div>
              </div>

              <div className="flex gap-4 group hover:bg-accent/30 p-3 rounded-lg transition-colors">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-10 h-10 bg-accent rounded-lg group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <Mail className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1 text-sm md:text-base">Email</h4>
                  <p className="text-muted-foreground text-xs md:text-sm">info@jeetautotech.com</p>
                </div>
              </div>

              <div className="flex gap-4 group hover:bg-accent/30 p-3 rounded-lg transition-colors">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-10 h-10 bg-accent rounded-lg group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <MapPin className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1 text-sm md:text-base">Location</h4>
                  <p className="text-muted-foreground text-xs md:text-sm">Industrial Area, India</p>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-gradient-to-br from-secondary/30 to-accent/10 rounded-lg p-4 md:p-6 border border-border/50 hover:shadow-lg transition-shadow">
              <h4 className="font-semibold text-foreground mb-3 text-sm md:text-base">Business Hours</h4>
              <ul className="space-y-2 text-xs md:text-sm text-muted-foreground">
                <li className="flex justify-between hover:text-primary transition-colors">
                  <span>Monday - Friday:</span>
                  <span className="font-medium">9:00 AM - 6:00 PM</span>
                </li>
                <li className="flex justify-between hover:text-primary transition-colors">
                  <span>Saturday:</span>
                  <span className="font-medium">10:00 AM - 4:00 PM</span>
                </li>
                <li className="flex justify-between hover:text-primary transition-colors">
                  <span>Sunday:</span>
                  <span className="font-medium">Closed</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-4 md:space-y-6 animate-fade-in-right">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div>
                <label htmlFor="name" className="block text-xs md:text-sm font-semibold text-foreground mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 md:px-4 py-2 md:py-3 bg-secondary rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs md:text-sm font-semibold text-foreground mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 md:px-4 py-2 md:py-3 bg-secondary rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                  placeholder="john@company.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div>
                <label htmlFor="phone" className="block text-xs md:text-sm font-semibold text-foreground mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-3 md:px-4 py-2 md:py-3 bg-secondary rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                  placeholder="+91-XXX-XXX-XXXX"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-xs md:text-sm font-semibold text-foreground mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-3 md:px-4 py-2 md:py-3 bg-secondary rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                  placeholder="Your Company"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-xs md:text-sm font-semibold text-foreground mb-2">
                Subject
              </label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-3 md:px-4 py-2 md:py-3 bg-secondary rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
              >
                <option value="">Select a subject</option>
                <option value="product-inquiry">Product Inquiry</option>
                <option value="quote">Request a Quote</option>
                <option value="partnership">Partnership Opportunity</option>
                <option value="support">Technical Support</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-xs md:text-sm font-semibold text-foreground mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-3 md:px-4 py-2 md:py-3 bg-secondary rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none text-sm"
                placeholder="Tell us about your requirements..."
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 md:py-4 bg-primary text-white rounded-lg font-semibold hover:bg-blue-800 active:scale-95 transition-all duration-200 shadow-lg hover:shadow-xl text-sm md:text-base"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
