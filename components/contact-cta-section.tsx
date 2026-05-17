'use client';

import Link from 'next/link';

import {
  Mail,
  Phone,
  MapPin,
  ArrowRight
} from 'lucide-react';

export default function ContactCTASection() {

  return (

    <section className="
    py-16
    md:py-24
    bg-white
    relative
    overflow-hidden
    ">

      {/* Background Effects */}

      <div className="
      absolute
      top-0
      right-0
      w-96
      h-96
      bg-blue-600/5
      rounded-full
      blur-3xl
      -z-10
      " />

      <div className="
      absolute
      bottom-0
      left-0
      w-72
      h-72
      bg-blue-600/5
      rounded-full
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

        {/* Heading */}

        <div className="
        text-center
        mb-14
        space-y-4
        ">

          <h2 className="
          text-3xl
          md:text-5xl
          font-bold
          text-slate-900
          ">

            Ready to

            <span className="text-blue-600">

              {" "}Partner{" "}

            </span>

            With Us?

          </h2>

          <p className="
          text-lg
          text-slate-600
          max-w-3xl
          mx-auto
          ">

            Discuss your precision engineering,
            cold forging, CNC machining and OEM
            manufacturing requirements with our team.

          </p>

        </div>

        {/* Contact Cards */}

        <div className="
        grid
        grid-cols-1
        md:grid-cols-3
        gap-8
        mb-14
        ">

          {/* Phone */}

          <div className="
          bg-white
          rounded-2xl
          border
          border-blue-100
          p-8
          text-center
          hover:shadow-2xl
          hover:border-blue-400
          transition-all
          duration-300
          group
          ">

            <div className="
            w-14
            h-14
            mx-auto
            mb-5
            rounded-xl
            bg-blue-100
            flex
            items-center
            justify-center
            group-hover:bg-blue-600
            transition
            ">

              <Phone className="
              w-6
              h-6
              text-blue-600
              group-hover:text-white
              " />

            </div>

            <h3 className="
            text-xl
            font-bold
            mb-4
            text-slate-900
            ">

              Call Us

            </h3>

            <a
              href="tel:+919001560326"
              className="
              block
              text-slate-600
              hover:text-blue-600
              mb-2
              "
            >

              +91 9001560326

            </a>

            <a
              href="tel:+919525322057"
              className="
              block
              text-slate-600
              hover:text-blue-600
              "
            >

              +91 9525322057

            </a>

          </div>

          {/* Email */}

          <div className="
          bg-white
          rounded-2xl
          border
          border-blue-100
          p-8
          text-center
          hover:shadow-2xl
          hover:border-blue-400
          transition-all
          duration-300
          group
          ">

            <div className="
            w-14
            h-14
            mx-auto
            mb-5
            rounded-xl
            bg-blue-100
            flex
            items-center
            justify-center
            group-hover:bg-blue-600
            transition
            ">

              <Mail className="
              w-6
              h-6
              text-blue-600
              group-hover:text-white
              " />

            </div>

            <h3 className="
            text-xl
            font-bold
            mb-4
            text-slate-900
            ">

              Email Us

            </h3>

            <a
              href="mailto:jitendrasingh@jeetautotech.com"
              className="
              block
              text-slate-600
              hover:text-blue-600
              break-all
              mb-2
              "
            >

              jitendrasingh@jeetautotech.com

            </a>

            <a
              href="mailto:cbpatel@jeetautotech.com"
              className="
              block
              text-slate-600
              hover:text-blue-600
              break-all
              "
            >

              cbpatel@jeetautotech.com

            </a>

          </div>

          {/* Address */}

          <div className="
          bg-white
          rounded-2xl
          border
          border-blue-100
          p-8
          text-center
          hover:shadow-2xl
          hover:border-blue-400
          transition-all
          duration-300
          group
          ">

            <div className="
            w-14
            h-14
            mx-auto
            mb-5
            rounded-xl
            bg-blue-100
            flex
            items-center
            justify-center
            group-hover:bg-blue-600
            transition
            ">

              <MapPin className="
              w-6
              h-6
              text-blue-600
              group-hover:text-white
              " />

            </div>

            <h3 className="
            text-xl
            font-bold
            mb-4
            text-slate-900
            ">

              Factory Location

            </h3>

            <p className="
            text-slate-600
            leading-relaxed
            ">

              MIA Industrial Area

              <br />

              Alwar – 301030

              <br />

              Rajasthan, India

            </p>

          </div>

        </div>

        {/* CTA */}

        <div className="text-center">

          <Link

            href="/contact"

            className="
            inline-flex
            items-center
            gap-3
            px-8
            py-4
            bg-blue-600
            text-white
            rounded-xl
            font-semibold
            hover:bg-blue-700
            hover:shadow-xl
            transition-all
            duration-300
            "

          >

            Get In Touch

            <ArrowRight className="w-5 h-5" />

          </Link>

        </div>

      </div>

    </section>

  );

}