import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

const teamMembers = [
  {
    name: 'Rahul Pratap',
    position: 'CEO',
    bio: 'Visionary leader with strategic oversight of company operations and growth. Brings decades of manufacturing experience and industry insight.',
    focus: ['Strategic Planning', 'Business Development', 'Market Leadership'],
  },
  {
    name: 'Jitendra Singh',
    position: 'Managing Director',
    bio: 'Overall management and strategic business development. Focuses on operational excellence and sustainable growth.',
    focus: ['Operations', 'Strategy', 'Growth Initiatives'],
  },
  {
    name: 'Rajendra Sharma',
    position: 'Production Head',
    bio: 'Oversees manufacturing operations and quality standards. Ensures optimal utilization of resources and continuous improvement.',
    focus: ['Manufacturing', 'Quality Control', 'Process Optimization'],
  },
  {
    name: 'C.V. Patel',
    position: 'Marketing Head',
    bio: 'Leads market strategy and customer relationship management. Develops innovative approaches to market positioning and brand building.',
    focus: ['Market Strategy', 'Customer Relations', 'Brand Building'],
  },
  {
    name: 'Ajay Sharma',
    position: 'Finance Manager',
    bio: 'Manages financial operations and resource planning. Ensures fiscal responsibility and optimal financial performance.',
    focus: ['Financial Management', 'Resource Planning', 'Budgeting'],
  },
];

export default function ManagementPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-background to-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground text-balance">
              Leadership Team
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
              Experienced professionals driving manufacturing excellence and innovation
            </p>
          </div>
        </div>
      </section>

      {/* Management Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground text-center mb-16 text-balance">
            Our Executive Team
          </h2>

          <div className="space-y-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="grid md:grid-cols-3 gap-8 bg-secondary/20 rounded-xl p-8 border border-border hover:border-primary hover:shadow-lg transition-all duration-300"
              >
                {/* Avatar */}
                <div className="flex items-center justify-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-4xl font-bold text-white">
                      {member.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </span>
                  </div>
                </div>

                {/* Main Content */}
                <div className="md:col-span-2 space-y-4">
                  <div>
                    <h3 className="text-3xl font-bold text-foreground">{member.name}</h3>
                    <p className="text-lg font-semibold text-primary mt-1">{member.position}</p>
                  </div>

                  <p className="text-lg text-muted-foreground leading-relaxed">{member.bio}</p>

                  <div className="grid sm:grid-cols-3 gap-4">
                    {member.focus.map((focus, focusIndex) => (
                      <div
                        key={focusIndex}
                        className="bg-white rounded-lg p-3 border border-accent text-center"
                      >
                        <p className="text-sm font-semibold text-primary">{focus}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Organizational Structure */}
      <section className="py-20 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground text-center mb-16 text-balance">
            Organizational Structure
          </h2>

          <div className="max-w-4xl mx-auto">
            {/* CEO */}
            <div className="flex justify-center mb-8">
              <div className="bg-white rounded-lg px-6 py-3 border-2 border-primary font-bold text-center">
                CEO
              </div>
            </div>

            {/* Lines */}
            <div className="flex justify-center mb-6">
              <div className="w-0.5 h-8 bg-border" />
            </div>

            {/* First Level */}
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <div className="flex flex-col items-center">
                <div className="bg-white rounded-lg px-4 py-2 border border-border text-sm text-center font-semibold mb-4">
                  Managing Director
                </div>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-white rounded-lg px-4 py-2 border border-border text-sm text-center font-semibold mb-4">
                  Production Head
                </div>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-white rounded-lg px-4 py-2 border border-border text-sm text-center font-semibold mb-4">
                  Finance & Marketing
                </div>
              </div>
            </div>

            {/* Connecting Lines */}
            <div className="flex justify-between px-8 mb-6">
              <div className="w-0.5 h-6 bg-border" />
              <div className="w-0.5 h-6 bg-border" />
              <div className="w-0.5 h-6 bg-border" />
            </div>

            {/* Departments */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-secondary/50 rounded-lg p-4 text-center border border-border">
                <p className="font-semibold text-foreground mb-2">Operations</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Manufacturing</li>
                  <li>Quality Control</li>
                  <li>Maintenance</li>
                </ul>
              </div>

              <div className="bg-secondary/50 rounded-lg p-4 text-center border border-border">
                <p className="font-semibold text-foreground mb-2">Administration</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>HR Management</li>
                  <li>Finance</li>
                  <li>Compliance</li>
                </ul>
              </div>

              <div className="bg-secondary/50 rounded-lg p-4 text-center border border-border">
                <p className="font-semibold text-foreground mb-2">Business</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Sales & Marketing</li>
                  <li>Customer Service</li>
                  <li>Supply Chain</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Culture */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-foreground mb-8 text-balance">
              Our Leadership Values
            </h2>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-accent rounded-lg p-6 text-center">
                <p className="text-lg font-bold text-primary mb-2">Integrity</p>
                <p className="text-muted-foreground text-sm">
                  Honest dealings and ethical practices in all business operations
                </p>
              </div>

              <div className="bg-accent rounded-lg p-6 text-center">
                <p className="text-lg font-bold text-primary mb-2">Excellence</p>
                <p className="text-muted-foreground text-sm">
                  Commitment to highest standards in manufacturing and service
                </p>
              </div>

              <div className="bg-accent rounded-lg p-6 text-center">
                <p className="text-lg font-bold text-primary mb-2">Innovation</p>
                <p className="text-muted-foreground text-sm">
                  Continuous improvement and adoption of modern technologies
                </p>
              </div>

              <div className="bg-accent rounded-lg p-6 text-center">
                <p className="text-lg font-bold text-primary mb-2">Teamwork</p>
                <p className="text-muted-foreground text-sm">
                  Collaborative approach to achieving common goals and success
                </p>
              </div>

              <div className="bg-accent rounded-lg p-6 text-center sm:col-span-2">
                <p className="text-lg font-bold text-primary mb-2">Customer Focus</p>
                <p className="text-muted-foreground text-sm">
                  Understanding and exceeding customer expectations at every step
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
