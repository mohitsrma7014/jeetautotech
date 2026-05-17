'use client';

import Link from 'next/link';
import Image from 'next/image';

import {
  Facebook,
  Linkedin,
  Instagram,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight
} from 'lucide-react';

const footerLinks = {

  company: [

    {
      label: 'About Us',
      href: '/about'
    },

    {
      label: 'Infrastructure',
      href: '/infrastructure'
    },

    {
      label: 'Quality Assurance',
      href: '/quality'
    },

    {
      label: 'Leadership',
      href: '/management'
    },

    {
      label: 'Contact',
      href: '/contact'
    }

  ],

  products: [

    {
      label: 'Precision Turned Components',
      href: '/products'
    },

    {
      label: 'CNC Machined Parts',
      href: '/products'
    },

    {
      label: 'Cold Forged Components',
      href: '/products'
    },

    {
      label: 'Automotive Components',
      href: '/products'
    },

    {
      label: 'OEM Manufacturing',
      href: '/products'
    }

  ]

};

export default function Footer() {

  return (

    <footer className="
    relative
    overflow-hidden
    bg-slate-950
    text-white
    ">

      {/* Background Effect */}

      <div className="
      absolute
      top-0
      right-0
      w-[420px]
      h-[420px]
      rounded-full
      bg-blue-600/10
      blur-3xl
      -z-10
      " />

      <div className="
      max-w-7xl
      mx-auto
      px-4
      sm:px-6
      lg:px-8
      py-16
      ">

        <div className="
        grid
        grid-cols-1
        md:grid-cols-2
        lg:grid-cols-4
        gap-10
        ">

          {/* Company Info */}

          <div>

            <Image
              src="/jeet-autotech-logo.png"
              alt="Jeet Autotech"
              width={160}
              height={60}
              className="h-12 w-auto mb-6"
            />

            <p className="
            text-slate-400
            leading-relaxed
            mb-6
            ">

              Jeet Autotech delivers precision engineering
              solutions through CNC machining, cold forging,
              automotive components and OEM manufacturing.

            </p>

            <div className="flex gap-3">

              <a
                href="#"
                className="
                w-10
                h-10
                rounded-xl
                bg-slate-800
                flex
                items-center
                justify-center
                hover:bg-blue-600
                transition-all
                duration-300
                "
              >
                <Facebook size={18}/>
              </a>

              <a
                href="#"
                className="
                w-10
                h-10
                rounded-xl
                bg-slate-800
                flex
                items-center
                justify-center
                hover:bg-blue-600
                transition-all
                duration-300
                "
              >
                <Linkedin size={18}/>
              </a>

              <a
                href="#"
                className="
                w-10
                h-10
                rounded-xl
                bg-slate-800
                flex
                items-center
                justify-center
                hover:bg-blue-600
                transition-all
                duration-300
                "
              >
                <Instagram size={18}/>
              </a>

            </div>

          </div>

          {/* Company */}

          <div>

            <h3 className="
            text-lg
            font-bold
            mb-6
            ">

              Company

            </h3>

            <div className="space-y-4">

              {footerLinks.company.map((item)=>(

                <Link
                  key={item.label}
                  href={item.href}
                  className="
                  flex
                  items-center
                  gap-2
                  text-slate-400
                  hover:text-blue-400
                  transition
                  "
                >

                  {item.label}

                  <ArrowUpRight size={14}/>

                </Link>

              ))}

            </div>

          </div>

          {/* Products */}

          <div>

            <h3 className="
            text-lg
            font-bold
            mb-6
            ">

              Products

            </h3>

            <div className="space-y-4">

              {footerLinks.products.map((item)=>(

                <Link
                  key={item.label}
                  href={item.href}
                  className="
                  block
                  text-slate-400
                  hover:text-blue-400
                  transition
                  "
                >

                  {item.label}

                </Link>

              ))}

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3 className="
            text-lg
            font-bold
            mb-6
            ">

              Contact Us

            </h3>

            <div className="
            space-y-6
            ">

              {/* Phone */}

              <div className="
              flex
              gap-4
              items-start
              ">

                <div className="
                w-10
                h-10
                rounded-xl
                bg-slate-800
                flex
                items-center
                justify-center
                shrink-0
                ">

                  <Phone size={18}/>

                </div>

                <div>

                  <p className="
                  text-white
                  font-medium
                  mb-1
                  ">

                    Call Us

                  </p>

                  <a
                    href="tel:+919001560326"
                    className="
                    block
                    text-slate-400
                    hover:text-blue-400
                    "
                  >

                    +91 9001560326

                  </a>

                  <a
                    href="tel:+919525322057"
                    className="
                    block
                    text-slate-400
                    hover:text-blue-400
                    "
                  >

                    +91 9525322057

                  </a>

                </div>

              </div>

              {/* Email */}

              <div className="
              flex
              gap-4
              items-start
              ">

                <div className="
                w-10
                h-10
                rounded-xl
                bg-slate-800
                flex
                items-center
                justify-center
                shrink-0
                ">

                  <Mail size={18}/>

                </div>

                <div>

                  <p className="
                  text-white
                  font-medium
                  mb-1
                  ">

                    Email

                  </p>

                  <a
                    href="mailto:jitendrasingh@jeetautotech.com"
                    className="
                    block
                    text-slate-400
                    hover:text-blue-400
                    break-all
                    "
                  >

                    jitendrasingh@jeetautotech.com

                  </a>

                  <a
                    href="mailto:cbpatel@jeetautotech.com"
                    className="
                    block
                    text-slate-400
                    hover:text-blue-400
                    break-all
                    "
                  >

                    cbpatel@jeetautotech.com

                  </a>

                </div>

              </div>

              {/* Address */}

              <div className="
              flex
              gap-4
              items-start
              ">

                <div className="
                w-10
                h-10
                rounded-xl
                bg-slate-800
                flex
                items-center
                justify-center
                shrink-0
                ">

                  <MapPin size={18}/>

                </div>

                <div>

                  <p className="
                  text-white
                  font-medium
                  mb-1
                  ">

                    Factory Address

                  </p>

                  <p className="
                  text-slate-400
                  leading-relaxed
                  ">

                    MIA Industrial Area

                    <br/>

                    Alwar – 301030

                    <br/>

                    Rajasthan, India

                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Divider */}

        <div className="
        border-t
        border-slate-800
        mt-14
        pt-8
        ">

          <div className="
          flex
          flex-col
          lg:flex-row
          justify-between
          items-center
          gap-4
          text-slate-500
          text-sm
          ">

            <p>

              © 2026 Jeet Autotech Pvt. Ltd.
              All Rights Reserved.

            </p>

            <p className="text-center">

              Precision Turned Components • CNC Machining • Cold Forging • Automotive Parts • OEM Development

            </p>

          </div>

        </div>

      </div>

    </footer>

  );

}