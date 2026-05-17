import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import Image from 'next/image';
import {
  Users,
  Briefcase,
  Award,
  Phone,
  Mail,
  MapPin,
} from 'lucide-react';

const teamMembers = [
  {
    name: 'Pooja Singh',
    position: 'Chief Executive Officer',
    image: '/team/ceo.jpg',
    bio:
      'Leads company vision, strategic planning and long-term industrial growth initiatives.',

    focus: [
      'Strategic Planning',
      'Business Expansion',
      'Leadership'
    ],
  },

  {
    name: 'Jitendra Singh',
    position: 'Managing Director',
    image: '/team/md.jpg',

    bio:
      'Responsible for overall operations, production planning and business development.',

    focus: [
      'Operations',
      'Management',
      'Growth'
    ],
  },

  {
    name: 'Rajendra Sharma',
    position: 'Production Head',
    image: '/team/production.jpg',

    bio:
      'Monitors production efficiency, manufacturing standards and process control.',

    focus: [
      'Production',
      'Quality',
      'Optimization'
    ],
  },

  {
    name: 'C.V. Patel',
    position: 'Marketing Head',
    image: '/team/marketing.jpg',

    bio:
      'Handles customer relations, marketing strategy and brand positioning.',

    focus: [
      'Sales',
      'Marketing',
      'Brand'
    ],
  },

  {
    name: 'Ajay Sharma',
    position: 'Finance Manager',
    image: '/team/finance.jpg',

    bio:
      'Manages finance, budgeting and company resource planning.',

    focus: [
      'Finance',
      'Budgeting',
      'Planning'
    ],
  },
];

const values = [
  {
    title: 'Integrity',
    desc:
      'Transparent and ethical business practices.',
  },

  {
    title: 'Innovation',
    desc:
      'Continuous improvement through technology.',
  },

  {
    title: 'Excellence',
    desc:
      'Highest manufacturing standards.',
  },

  {
    title: 'Customer Focus',
    desc:
      'Long-term partnerships and satisfaction.',
  }
];

export default function ManagementPage() {
  return (
    <main className="min-h-screen bg-white">

      <Navbar />

      {/* HERO */}

      <section className="pt-32 pb-20 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white">

        <div className="max-w-7xl mx-auto px-4">

          <div className="text-center">

            <h1 className="text-5xl lg:text-7xl font-bold mb-6">

              Leadership

              <span className="text-blue-500">

                {" "}Team

              </span>

            </h1>

            <p className="text-slate-300 max-w-3xl mx-auto text-xl">

              Experienced professionals driving
              innovation, manufacturing excellence
              and customer success.

            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-14">

            <div className="bg-white/10 backdrop-blur rounded-xl p-8 text-center">

              <Users className="mx-auto mb-4 text-blue-400"/>

              <h3 className="text-4xl font-bold">

                50+

              </h3>

              <p>

                Skilled Professionals

              </p>

            </div>

            <div className="bg-white/10 backdrop-blur rounded-xl p-8 text-center">

              <Award className="mx-auto mb-4 text-blue-400"/>

              <h3 className="text-4xl font-bold">

                20+

              </h3>

              <p>

                Years Experience

              </p>

            </div>

            <div className="bg-white/10 backdrop-blur rounded-xl p-8 text-center">

              <Briefcase className="mx-auto mb-4 text-blue-400"/>

              <h3 className="text-4xl font-bold">

                100+

              </h3>

              <p>

                Industrial Projects

              </p>

            </div>

          </div>

        </div>

      </section>

      {/* TEAM */}

      <section className="py-24 bg-slate-50">

        <div className="max-w-7xl mx-auto px-4">

          <h2 className="text-5xl font-bold text-center mb-16">

            Executive Team

          </h2>

          <div className="grid lg:grid-cols-2 gap-8">

            {teamMembers.map((member,index)=>(

              <div
                key={index}
                className="
                bg-white
                rounded-3xl
                overflow-hidden
                shadow-lg
                hover:shadow-2xl
                transition
                group
                "
              >

                <div className="grid md:grid-cols-3">

                  <div className="relative h-72">

                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="
                      object-cover
                      group-hover:scale-105
                      transition
                      "
                    />

                  </div>

                  <div className="md:col-span-2 p-8">

                    <h3 className="text-3xl font-bold">

                      {member.name}

                    </h3>

                    <p className="text-blue-600 font-semibold mb-5">

                      {member.position}

                    </p>

                    <p className="text-slate-600 mb-6">

                      {member.bio}

                    </p>

                    <div className="flex flex-wrap gap-3">

                      {member.focus.map((item,i)=>(

                        <span
                          key={i}
                          className="
                          px-4
                          py-2
                          bg-blue-100
                          text-blue-700
                          rounded-full
                          text-sm
                          font-medium
                          "
                        >

                          {item}

                        </span>

                      ))}

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ORGANIZATION */}

      <section className="py-24 bg-white">

        <div className="max-w-6xl mx-auto px-4">

          <h2 className="text-center text-5xl font-bold mb-20">

            Organization Structure

          </h2>

          <div className="flex justify-center mb-10">

            <div className="
            bg-blue-600
            text-white
            px-10
            py-5
            rounded-2xl
            shadow-xl
            ">

              CEO

            </div>

          </div>

          <div className="grid md:grid-cols-4 gap-6">

            {[
              'Managing Director',
              'Production Head',
              'Marketing Head',
              'Finance Manager'
            ].map((item,index)=>(

              <div
                key={index}
                className="
                bg-slate-50
                rounded-2xl
                p-8
                text-center
                shadow
                "
              >

                {item}

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* VALUES */}

      <section className="py-24 bg-slate-950 text-white">

        <div className="max-w-7xl mx-auto px-4">

          <h2 className="text-center text-5xl font-bold mb-16">

            Leadership Values

          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {values.map((item,index)=>(

              <div
                key={index}
                className="
                bg-white/5
                rounded-2xl
                p-8
                border
                border-slate-800
                hover:border-blue-500
                transition
                "
              >

                <h3 className="text-2xl font-bold mb-4 text-blue-400">

                  {item.title}

                </h3>

                <p className="text-slate-300">

                  {item.desc}

                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* CONTACT */}

      <section className="py-24 bg-white">

        <div className="max-w-5xl mx-auto px-4">

          <div className="
          bg-gradient-to-r
          from-blue-600
          to-slate-900
          rounded-3xl
          p-12
          text-white
          ">

            <h2 className="text-4xl font-bold text-center mb-10">

              Contact Management Team

            </h2>

            <div className="grid md:grid-cols-3 gap-8 text-center">

              <div>

                <Phone className="mx-auto mb-4"/>

                <p>

                  +91 XXXXX XXXXX

                </p>

              </div>

              <div>

                <Mail className="mx-auto mb-4"/>

                <p>

                  info@jeetautotech.com

                </p>

              </div>

              <div>

                <MapPin className="mx-auto mb-4"/>

                <p>

                  RIICO Industrial Area,
                  Rajasthan, India

                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      <Footer />

    </main>
  );
}