import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import Image from 'next/image';

const categories = [
  {
    title: 'Precision Turned Components',
    image: '/precision-turned.jpg',

    items: [
      'Bushes',
      'Pins',
      'Shafts',
      'Spacers',
      'Sleeves',
      'Threaded Components',
    ],
  },

  {
    title: 'CNC Machined Components',
    image: '/cnc-machined.jpg',

    items: [
      'Automotive Parts',
      'Industrial Components',
      'Custom Machining',
      'OEM Parts',
      'High Accuracy Components',
    ],
  },

  {
    title: 'Cold Forged Components',
    image: '/cold-forging.jpg',

    items: [
      'Forged Parts',
      'Heavy Duty Fasteners',
      'Industrial Components',
      'Custom Forged Items',
    ],
  },

  {
    title: 'OEM Manufacturing',
    image: '/oem-products.jpg',

    items: [
      'Bulk Production',
      'Client Drawings',
      'Prototype Development',
      'Custom Solutions',
    ],
  },
];

const gallery = [
  {
    image: '/product1.jpg',
    title: 'Precision Bushes',
  },

  {
    image: '/product2.jpg',
    title: 'CNC Shafts',
  },

  {
    image: '/product3.jpg',
    title: 'Forged Components',
  },

  {
    image: '/product4.jpg',
    title: 'OEM Parts',
  },

  {
    image: '/product5.jpg',
    title: 'Threaded Components',
  },

  {
    image: '/product6.jpg',
    title: 'Industrial Pins',
  },
];

const specifications = [
  {
    title: 'Precision',

    details: [
      'Tolerance ±0.02 mm',
      'Fine Surface Finish',
      'High Accuracy Machining',
    ],
  },

  {
    title: 'Materials',

    details: [
      'MS',
      'EN Steel',
      'Stainless Steel',
      'Brass',
      'Aluminium',
    ],
  },

  {
    title: 'Production',

    details: [
      'Bulk Manufacturing',
      'OEM Supply',
      'Fast Delivery',
      'Custom Orders',
    ],
  },
];

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-white">

      <Navbar />

      {/* HERO */}

      <section className="pt-32 pb-20 bg-gradient-to-b from-white to-blue-50">

        <div className="max-w-7xl mx-auto px-4">

          <div className="text-center">

            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900">

              Our <span className="text-blue-600">

                Products

              </span>

            </h1>

            <p className="mt-6 text-xl text-slate-600 max-w-3xl mx-auto">

              Precision engineered automotive and industrial
              components manufactured using advanced CNC,
              turning and forging technology.

            </p>

          </div>

        </div>

      </section>

      {/* PRODUCT CATEGORIES */}

      <section className="py-20">

        <div className="max-w-7xl mx-auto px-4">

          <h2 className="text-4xl font-bold text-center mb-14">

            Product Categories

          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            {categories.map((item,index)=>(

              <div
                key={index}
                className="
                relative
                rounded-2xl
                overflow-hidden
                shadow-xl
                group
                "
              >

                <Image
                  src={item.image}
                  alt={item.title}
                  width={700}
                  height={450}
                  className="
                  w-full
                  h-80
                  object-cover
                  brightness-50
                  group-hover:scale-110
                  transition
                  duration-500
                  "
                />

                <div className="
                absolute
                inset-0
                bg-gradient-to-t
                from-black
                to-transparent
                " />

                <div className="
                absolute
                bottom-0
                p-8
                text-white
                ">

                  <h3 className="text-2xl font-bold mb-4">

                    {item.title}

                  </h3>

                  <ul className="space-y-2">

                    {item.items.map((x,i)=>(

                      <li key={i}>

                        • {x}

                      </li>

                    ))}

                  </ul>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* PRODUCT GALLERY */}

      <section className="py-20 bg-slate-50">

        <div className="max-w-7xl mx-auto px-4">

          <h2 className="text-4xl font-bold text-center mb-14">

            Product Gallery

          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {gallery.map((item,index)=>(

              <div
                key={index}
                className="
                bg-white
                rounded-2xl
                overflow-hidden
                shadow-lg
                hover:shadow-2xl
                transition
                "
              >

                <Image
                  src={item.image}
                  alt={item.title}
                  width={500}
                  height={350}
                  className="
                  w-full
                  h-64
                  object-cover
                  hover:scale-105
                  transition
                  duration-500
                  "
                />

                <div className="p-6">

                  <h3 className="
                  text-xl
                  font-semibold
                  text-slate-900
                  ">

                    {item.title}

                  </h3>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* PRODUCT DETAILS */}

      <section className="py-20 bg-white">

        <div className="max-w-7xl mx-auto px-4">

          <h2 className="
          text-4xl
          font-bold
          text-center
          mb-16
          ">

            Product Features

          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {specifications.map((item,index)=>(

              <div
                key={index}
                className="
                bg-blue-50
                p-8
                rounded-2xl
                border
                border-blue-100
                hover:border-blue-400
                transition
                "
              >

                <h3 className="
                text-2xl
                font-bold
                text-blue-600
                mb-5
                ">

                  {item.title}

                </h3>

                <ul className="space-y-3">

                  {item.details.map((detail,i)=>(

                    <li
                      key={i}
                      className="text-slate-700"
                    >

                      • {detail}

                    </li>

                  ))}

                </ul>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* CUSTOM OEM */}

      <section className="py-20 bg-blue-50">

        <div className="max-w-5xl mx-auto px-4">

          <div className="
          bg-white
          p-12
          rounded-3xl
          shadow-xl
          text-center
          ">

            <h2 className="
            text-4xl
            font-bold
            mb-6
            ">

              Custom OEM Manufacturing

            </h2>

            <p className="
            text-lg
            text-slate-600
            mb-8
            leading-relaxed
            ">

              Jeet Autotech develops custom precision parts
              according to client drawings, dimensions,
              tolerance requirements and industrial standards.

            </p>

            <a
              href="/contact"
              className="
              inline-block
              px-8
              py-4
              rounded-xl
              bg-blue-600
              text-white
              font-semibold
              hover:bg-blue-700
              transition
              "
            >

              Request Custom Product

            </a>

          </div>

        </div>

      </section>

      <Footer />

    </main>
  );
}