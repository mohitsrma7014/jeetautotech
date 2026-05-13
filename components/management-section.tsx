'use client';

const team = [
  {
    name: 'Rahul Pratap',
    position: 'CEO',
    description: 'Visionary leader with strategic oversight of company operations and growth',
  },
  {
    name: 'Jitendra Singh',
    position: 'Managing Director',
    description: 'Overall management and strategic business development',
  },
  {
    name: 'Rajendra Sharma',
    position: 'Production Head',
    description: 'Oversees manufacturing operations and quality standards',
  },
  {
    name: 'C.V. Patel',
    position: 'Marketing Head',
    description: 'Leads market strategy and customer relationship management',
  },
  {
    name: 'Ajay Sharma',
    position: 'Finance Manager',
    description: 'Manages financial operations and resource planning',
  },
];

export default function ManagementSection() {
  return (
    <section className="py-12 md:py-20 bg-white relative overflow-hidden">
      {/* Decorative accent */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 text-balance">
            Our <span className="text-blue-600">Leadership</span>
          </h2>
          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto text-balance">
            Experienced professionals driving manufacturing excellence
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-blue-50 rounded-lg md:rounded-xl p-6 md:p-8 text-center hover:shadow-xl hover:shadow-blue-200 hover:border-blue-300 transition-all duration-300 border border-blue-200 hover:scale-105 animate-fade-in-up group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Placeholder Avatar */}
              <div className="w-16 h-16 md:w-20 md:h-20 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
                <span className="text-lg md:text-xl font-bold text-blue-600 group-hover:text-white transition-colors">
                  {member.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
              </div>
              <h3 className="text-base md:text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{member.name}</h3>
              <p className="text-blue-600 font-semibold text-xs md:text-sm mb-2">{member.position}</p>
              <p className="text-xs md:text-sm text-slate-600 leading-relaxed">{member.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
