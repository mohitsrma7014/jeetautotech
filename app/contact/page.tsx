import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import ContactForm from '@/components/contact-form';

import {
  MapPin,
  Phone,
  Mail,
  Clock
} from 'lucide-react';

export default function ContactPage() {

  const faqs = [

    {
      q: 'What products does Jeet Autotech manufacture?',
      a: 'We manufacture precision turned components, CNC machined parts, cold forged components, automotive parts and OEM products.'
    },

    {
      q: 'Do you provide custom manufacturing?',
      a: 'Yes. We develop custom engineered components according to customer drawings and specifications.'
    },

    {
      q: 'Do you supply OEM manufacturers?',
      a: 'Yes. We provide OEM manufacturing support and bulk production for automotive and industrial customers.'
    },

    {
      q: 'What industries do you serve?',
      a: 'We serve automotive, engineering, industrial machinery and precision manufacturing sectors.'
    },

    {
      q: 'Do you support prototype development?',
      a: 'Yes. Prototype development and component customization are available depending on requirements.'
    },

    {
      q: 'Do you follow quality standards?',
      a: 'Yes. Production follows strict quality checks and inspection processes as per company standards.'
    }

  ];

  return (

    <main className="
    min-h-screen
    bg-slate-50
    ">

      <Navbar />

      {/* HERO */}

      <section className="
      pt-36
      pb-20
      bg-white
      relative
      overflow-hidden
      ">

        <div className="
        absolute
        top-0
        right-0
        w-[450px]
        h-[450px]
        rounded-full
        bg-blue-600/5
        blur-3xl
        " />

        <div className="
        max-w-7xl
        mx-auto
        px-4
        sm:px-6
        lg:px-8
        text-center
        ">

          <span className="
          inline-block
          px-5
          py-2
          rounded-full
          bg-blue-100
          text-blue-700
          font-semibold
          mb-6
          ">

            Contact Jeet Autotech

          </span>

          <h1 className="
          text-5xl
          lg:text-7xl
          font-bold
          text-slate-900
          mb-6
          ">

            Let’s Build With

            <span className="
            text-blue-600
            ml-3
            ">

              Precision

            </span>

          </h1>

          <p className="
          text-xl
          text-slate-600
          max-w-3xl
          mx-auto
          leading-relaxed
          ">

            Reach out for product inquiries,
            CNC machining requirements,
            cold forging solutions,
            OEM manufacturing support
            and custom components.

          </p>

        </div>

      </section>

      {/* QUICK CONTACT */}

      <section className="
      py-16
      bg-white
      ">

        <div className="
        max-w-7xl
        mx-auto
        px-4
        sm:px-6
        lg:px-8
        ">

          <div className="
          grid
          md:grid-cols-4
          gap-6
          ">

            {/* PHONE */}

            <div className="
            bg-white
            rounded-2xl
            p-8
            border
            border-blue-200
            shadow-sm
            hover:shadow-xl
            transition
            text-center
            ">

              <div className="
              w-14
              h-14
              rounded-xl
              bg-blue-100
              mx-auto
              mb-5
              flex
              items-center
              justify-center
              ">

                <Phone className="
                text-blue-600
                w-6
                h-6
                " />

              </div>

              <h3 className="
              font-bold
              text-slate-900
              mb-3
              ">

                Phone

              </h3>

              {/* Replace from PPT */}

              <p className="text-slate-600">

                +91 XXXXX XXXXX

              </p>

            </div>

            {/* EMAIL */}

            <div className="
            bg-white
            rounded-2xl
            p-8
            border
            border-blue-200
            shadow-sm
            hover:shadow-xl
            transition
            text-center
            ">

              <div className="
              w-14
              h-14
              rounded-xl
              bg-blue-100
              mx-auto
              mb-5
              flex
              items-center
              justify-center
              ">

                <Mail className="
                text-blue-600
                w-6
                h-6
                " />

              </div>

              <h3 className="
              font-bold
              text-slate-900
              mb-3
              ">

                Email

              </h3>

              {/* Replace */}

              <p className="text-slate-600">

                info@jeetautotech.com

              </p>

            </div>

            {/* ADDRESS */}

            <div className="
            bg-white
            rounded-2xl
            p-8
            border
            border-blue-200
            shadow-sm
            hover:shadow-xl
            transition
            text-center
            ">

              <div className="
              w-14
              h-14
              rounded-xl
              bg-blue-100
              mx-auto
              mb-5
              flex
              items-center
              justify-center
              ">

                <MapPin className="
                text-blue-600
                w-6
                h-6
                " />

              </div>

              <h3 className="
              font-bold
              text-slate-900
              mb-3
              ">

                Factory Location

              </h3>

              {/* Replace */}

              <p className="text-slate-600">

                Rajasthan, India

              </p>

            </div>

            {/* HOURS */}

            <div className="
            bg-white
            rounded-2xl
            p-8
            border
            border-blue-200
            shadow-sm
            hover:shadow-xl
            transition
            text-center
            ">

              <div className="
              w-14
              h-14
              rounded-xl
              bg-blue-100
              mx-auto
              mb-5
              flex
              items-center
              justify-center
              ">

                <Clock className="
                text-blue-600
                w-6
                h-6
                " />

              </div>

              <h3 className="
              font-bold
              text-slate-900
              mb-3
              ">

                Working Hours

              </h3>

              <p className="text-slate-600">

                Mon – Sat

              </p>

              <p className="text-slate-600">

                9 AM – 6 PM

              </p>

            </div>

          </div>

        </div>

      </section>

      {/* CONTACT FORM */}

      <ContactForm />

      {/* MAP */}

      <section className="
      py-20
      bg-gradient-to-br
      from-blue-50
      to-white
      ">

        <div className="
        max-w-7xl
        mx-auto
        px-4
        ">

          <h2 className="
          text-4xl
          font-bold
          text-center
          mb-12
          ">

            Manufacturing Location

          </h2>

          <div className="
          h-[450px]
          rounded-3xl
          overflow-hidden
          shadow-2xl
          border
          border-blue-200
          ">

            {/* Replace map iframe with actual company map */}

            <iframe
              src="YOUR_GOOGLE_MAP_EMBED_LINK"
              width="100%"
              height="100%"
              loading="lazy"
              allowFullScreen
            />

          </div>

        </div>

      </section>

      {/* FAQ */}

      <section className="
      py-20
      bg-white
      ">

        <div className="
        max-w-4xl
        mx-auto
        px-4
        ">

          <h2 className="
          text-4xl
          font-bold
          text-center
          mb-12
          ">

            Frequently Asked Questions

          </h2>

          <div className="space-y-5">

            {faqs.map((faq,index)=>(

              <details
                key={index}
                className="
                rounded-2xl
                border
                border-slate-200
                overflow-hidden
                hover:border-blue-400
                transition
                "
              >

                <summary className="
                p-6
                font-semibold
                cursor-pointer
                bg-slate-50
                "
                >

                  {faq.q}

                </summary>

                <div className="
                p-6
                text-slate-600
                "
                >

                  {faq.a}

                </div>

              </details>

            ))}

          </div>

        </div>

      </section>

      <Footer />

    </main>

  );

}