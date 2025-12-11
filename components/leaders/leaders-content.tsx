import { Mail, Phone } from "lucide-react"

const leaders = [
  {
    name: "Dr. Rajesh Patel",
    role: "President",
    email: "rajesh@jainsangh.ca",
    phone: "+1 (416) 555-0101",
    bio: "30+ years of community service and spiritual guidance",
  },
  {
    name: "Priya Joshi",
    role: "Vice President",
    email: "priya@jainsangh.ca",
    phone: "+1 (416) 555-0102",
    bio: "Education director and pathshala coordinator",
  },
  {
    name: "Amit Sharma",
    role: "Treasurer",
    email: "amit@jainsangh.ca",
    phone: "+1 (416) 555-0103",
    bio: "Financial management and fundraising initiatives",
  },
  {
    name: "Neha Desai",
    role: "Secretary",
    email: "neha@jainsangh.ca",
    phone: "+1 (416) 555-0104",
    bio: "Community communications and event coordination",
  },
  {
    name: "Vikram Chopra",
    role: "Spiritual Director",
    email: "vikram@jainsangh.ca",
    phone: "+1 (416) 555-0105",
    bio: "Jain scripture scholar and meditation guide",
  },
  {
    name: "Anita Nair",
    role: "Youth Program Director",
    email: "anita@jainsangh.ca",
    phone: "+1 (416) 555-0106",
    bio: "Pathshala curriculum development specialist",
  },
]

export default function LeadersContent() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Community Leadership</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Meet the dedicated individuals leading our community with wisdom, compassion, and service
          </p>
        </div>

        {/* Leaders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {leaders.map((leader, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow p-6"
            >
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-xl mb-4">
                {leader.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-1">{leader.name}</h3>
              <p className="text-primary font-semibold mb-3">{leader.role}</p>
              <p className="text-muted-foreground text-sm mb-4">{leader.bio}</p>

              <div className="border-t border-border pt-4 space-y-2">
                <a
                  href={`mailto:${leader.email}`}
                  className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors"
                >
                  <Mail size={16} />
                  <span className="truncate">{leader.email}</span>
                </a>
                <a
                  href={`tel:${leader.phone}`}
                  className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors"
                >
                  <Phone size={16} />
                  <span>{leader.phone}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Board Description */}
        <div className="bg-secondary/10 rounded-lg p-12 mt-16">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-4">About Our Board</h2>
          <p className="text-muted-foreground mb-4">
            Our board of directors is composed of dedicated community members who volunteer their time and expertise to
            guide Shri Jain Sangh Canada. Each leader brings unique skills and deep commitment to preserving and
            promoting Jain traditions while serving our diverse community.
          </p>
          <p className="text-muted-foreground">
            The board meets monthly to discuss strategic initiatives, approve community programs, and ensure that our
            services align with the values and needs of our members. We welcome your participation and feedback.
          </p>
        </div>
      </div>
    </section>
  )
}
