'use client';

import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Building2
} from 'lucide-react';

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
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    console.log(formData);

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
    <section className="py-16 lg:py-24 bg-slate-50 relative overflow-hidden">

      {/* Background Blur */}

      <div className="
      absolute
      top-0
      left-0
      w-[400px]
      h-[400px]
      rounded-full
      bg-blue-600/5
      blur-3xl
      -z-10
      " />

      <div className="
      max-w-7xl
      mx-auto
      px-4
      sm:px-6
      lg:px-8
      ">

        <div className="
        grid
        grid-cols-1
        lg:grid-cols-3
        gap-10
        ">

          {/* LEFT CONTACT SIDE */}

          <div className="space-y-8">

            <div>

              <span className="
              inline-block
              px-4
              py-2
              rounded-full
              bg-blue-100
              text-blue-700
              text-sm
              font-semibold
              mb-4
              ">

                Contact Jeet Autotech

              </span>

              <h2 className="
              text-3xl
              lg:text-4xl
              font-bold
              text-slate-900
              mb-4
              ">

                Let’s Discuss Your Manufacturing Requirements

              </h2>

              <p className="
              text-slate-600
              leading-relaxed
              ">

                Contact our team for precision turned components,
                CNC machined parts, cold forged products,
                OEM manufacturing support and custom solutions.

              </p>

            </div>

            {/* CONTACT CARDS */}

            <div className="space-y-5">

              {/* Phone */}

              <div className="
              bg-white
              rounded-2xl
              p-5
              shadow-sm
              border
              border-slate-200
              hover:shadow-lg
              transition
              flex
              gap-4
              ">

                <div className="
                w-12
                h-12
                rounded-xl
                bg-blue-100
                flex
                items-center
                justify-center
                ">

                  <Phone className="
                  w-5
                  h-5
                  text-blue-600
                  " />

                </div>

                <div>

                  <h4 className="
                  font-bold
                  text-slate-900
                  ">

                    Phone Numbers

                  </h4>

                  {/* Replace with PPT numbers */}

                  <p className="text-slate-600 text-sm">

                    +91 XXXXX XXXXX

                  </p>

                  <p className="text-slate-600 text-sm">

                    +91 XXXXX XXXXX

                  </p>

                </div>

              </div>

              {/* Email */}

              <div className="
              bg-white
              rounded-2xl
              p-5
              shadow-sm
              border
              border-slate-200
              hover:shadow-lg
              transition
              flex
              gap-4
              ">

                <div className="
                w-12
                h-12
                rounded-xl
                bg-blue-100
                flex
                items-center
                justify-center
                ">

                  <Mail className="
                  w-5
                  h-5
                  text-blue-600
                  " />

                </div>

                <div>

                  <h4 className="
                  font-bold
                  text-slate-900
                  ">

                    Email Address

                  </h4>

                  {/* Replace with PPT mail */}

                  <p className="text-slate-600 text-sm">

                    info@jeetautotech.com

                  </p>

                  <p className="text-slate-600 text-sm">

                    sales@jeetautotech.com

                  </p>

                </div>

              </div>

              {/* Address */}

              <div className="
              bg-white
              rounded-2xl
              p-5
              shadow-sm
              border
              border-slate-200
              hover:shadow-lg
              transition
              flex
              gap-4
              ">

                <div className="
                w-12
                h-12
                rounded-xl
                bg-blue-100
                flex
                items-center
                justify-center
                ">

                  <MapPin className="
                  w-5
                  h-5
                  text-blue-600
                  " />

                </div>

                <div>

                  <h4 className="
                  font-bold
                  text-slate-900
                  ">

                    Manufacturing Unit

                  </h4>

                  {/* Replace PPT address */}

                  <p className="
                  text-slate-600
                  text-sm
                  leading-relaxed
                  ">

                    Industrial Area,
                    Rajasthan,
                    India

                  </p>

                </div>

              </div>

              {/* Business Hours */}

              <div className="
              bg-white
              rounded-2xl
              p-5
              shadow-sm
              border
              border-slate-200
              flex
              gap-4
              ">

                <div className="
                w-12
                h-12
                rounded-xl
                bg-blue-100
                flex
                items-center
                justify-center
                ">

                  <Clock className="
                  w-5
                  h-5
                  text-blue-600
                  " />

                </div>

                <div>

                  <h4 className="
                  font-bold
                  text-slate-900
                  ">

                    Working Hours

                  </h4>

                  <p className="text-slate-600 text-sm">

                    Mon – Sat

                  </p>

                  <p className="text-slate-600 text-sm">

                    9:00 AM – 6:00 PM

                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* RIGHT FORM */}

          <div className="
          lg:col-span-2
          bg-white
          rounded-3xl
          p-8
          shadow-xl
          border
          border-slate-200
          ">

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              <div className="
              grid
              md:grid-cols-2
              gap-6
              ">

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  required
                  className="
                  w-full
                  p-4
                  rounded-xl
                  border
                  border-slate-300
                  focus:border-blue-600
                  outline-none
                  "
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                  className="
                  w-full
                  p-4
                  rounded-xl
                  border
                  border-slate-300
                  focus:border-blue-600
                  outline-none
                  "
                />

              </div>

              <div className="
              grid
              md:grid-cols-2
              gap-6
              ">

                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="
                  w-full
                  p-4
                  rounded-xl
                  border
                  border-slate-300
                  "
                />

                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company Name"
                  className="
                  w-full
                  p-4
                  rounded-xl
                  border
                  border-slate-300
                  "
                />

              </div>

              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="
                w-full
                p-4
                rounded-xl
                border
                border-slate-300
                "
              >

                <option value="">
                  Select Requirement
                </option>

                <option>
                  CNC Components
                </option>

                <option>
                  Cold Forged Parts
                </option>

                <option>
                  OEM Manufacturing
                </option>

                <option>
                  Product Inquiry
                </option>

                <option>
                  Quote Request
                </option>

              </select>

              <textarea
                rows={6}
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Enter your requirement..."
                required
                className="
                w-full
                p-4
                rounded-xl
                border
                border-slate-300
                resize-none
                "
              />

              <button
                type="submit"
                className="
                w-full
                py-4
                rounded-xl
                bg-blue-600
                text-white
                font-semibold
                hover:bg-blue-700
                transition
                "
              >

                Send Inquiry

              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}