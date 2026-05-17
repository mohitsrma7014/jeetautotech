'use client';

import {
  Crown,
  Briefcase,
  Factory,
  BarChart3,
  Users
} from 'lucide-react';

const team = [
  {
    name: 'Pooja Singh',
    position: 'Chief Executive Officer',

    description:
      'Leading company vision, strategic growth and long-term business development.',

    icon: Crown
  },

  {
    name: 'Jitendra Singh',

    position: 'Managing Director',

    description:
      'Responsible for company management, operations and manufacturing direction.',

    icon: Briefcase
  },

  {
    name: 'Rajendra Sharma',

    position: 'Production Head',

    description:
      'Managing production planning, manufacturing activities and quality standards.',

    icon: Factory
  },

  {
    name: 'C. V. Patel',

    position: 'Marketing Head',

    description:
      'Driving market expansion, customer relations and business opportunities.',

    icon: Users
  },

  {
    name: 'Ajay Sharma',

    position: 'Finance Manager',

    description:
      'Handling finance operations, budgeting and resource planning.',

    icon: BarChart3
  }
];

export default function ManagementSection() {

  return (

    <section className="
    py-16
    md:py-24
    bg-slate-50
    relative
    overflow-hidden
    ">

      {/* Background Effects */}

      <div className="
      absolute
      top-0
      left-0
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
      right-0
      w-80
      h-80
      bg-slate-200/40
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

        {/* Header */}

        <div className="
        text-center
        mb-16
        space-y-5
        ">

          <span className="
          inline-block
          px-5
          py-2
          rounded-full
          bg-blue-50
          text-blue-600
          border
          border-blue-100
          font-semibold
          text-sm
          ">

            LEADERSHIP TEAM

          </span>

          <h2 className="
          text-4xl
          md:text-5xl
          lg:text-6xl
          font-bold
          text-slate-900
          ">

            Our

            <span className="text-blue-600">
              {" "}Management
            </span>

          </h2>

          <p className="
          text-lg
          text-slate-600
          max-w-3xl
          mx-auto
          leading-relaxed
          ">

            Experienced leadership driving manufacturing excellence,
            innovation and sustainable business growth at Jeet Autotech.

          </p>

        </div>

        {/* Featured Leadership */}

        <div className="
        grid
        lg:grid-cols-2
        gap-8
        mb-10
        ">

          {team.slice(0,2).map((member,index)=>{

            const Icon = member.icon;

            return(

              <div

                key={index}

                className="
                bg-white
                rounded-3xl
                p-8
                shadow-xl
                border
                border-slate-100
                hover:-translate-y-2
                transition-all
                duration-300
                "

              >

                <div className="
                w-20
                h-20
                rounded-2xl
                bg-blue-100
                flex
                items-center
                justify-center
                mb-6
                ">

                  <Icon className="
                  w-10
                  h-10
                  text-blue-600
                  "/>

                </div>

                <h3 className="
                text-2xl
                font-bold
                text-slate-900
                mb-2
                ">

                  {member.name}

                </h3>

                <p className="
                text-blue-600
                font-semibold
                mb-4
                ">

                  {member.position}

                </p>

                <p className="
                text-slate-600
                leading-relaxed
                ">

                  {member.description}

                </p>

              </div>

            )

          })}

        </div>

        {/* Remaining Team */}

        <div className="
        grid
        grid-cols-1
        md:grid-cols-2
        lg:grid-cols-3
        gap-7
        ">

          {team.slice(2).map((member,index)=>{

            const Icon = member.icon;

            return(

              <div

                key={index}

                className="
                bg-white
                rounded-2xl
                p-7
                text-center
                border
                border-slate-100
                shadow-md
                hover:shadow-xl
                hover:-translate-y-2
                transition-all
                duration-300
                "

              >

                <div className="
                w-16
                h-16
                rounded-full
                bg-blue-100
                mx-auto
                flex
                items-center
                justify-center
                mb-5
                ">

                  <Icon className="
                  w-8
                  h-8
                  text-blue-600
                  "/>

                </div>

                <h3 className="
                text-xl
                font-bold
                text-slate-900
                mb-2
                ">

                  {member.name}

                </h3>

                <p className="
                text-blue-600
                font-semibold
                text-sm
                mb-3
                ">

                  {member.position}

                </p>

                <p className="
                text-slate-600
                text-sm
                leading-relaxed
                ">

                  {member.description}

                </p>

              </div>

            )

          })}

        </div>

      </div>

    </section>

  );

}