import { DollarSign, Users, Heart, Leaf } from "lucide-react"

const categories = [
  {
    title: "Dev Dravya",
    icon: DollarSign,
    description: "Temple Maintenance & Deity Worship",
    details: "Funds dedicated to maintaining our Derasar, idol worship, and sacred ceremonies",
    color: "bg-yellow-50 dark:bg-yellow-950/30 border-yellow-300",
    iconColor: "text-yellow-600",
  },
  {
    title: "Sadharan Khata",
    icon: Users,
    description: "General Community Fund",
    details: "Community halls, utilities, programs, and operational expenses",
    color: "bg-blue-50 dark:bg-blue-950/30 border-blue-300",
    iconColor: "text-blue-600",
  },
  {
    title: "Jivdaya",
    icon: Leaf,
    description: "Animal Welfare Initiative",
    details: "Animal sanctuary support and compassionate animal care programs",
    color: "bg-green-50 dark:bg-green-950/30 border-green-300",
    iconColor: "text-green-600",
  },
  {
    title: "Pathshala",
    icon: Heart,
    description: "Youth Education Programs",
    details: "Scholarships, educational resources, and spiritual mentorship for youth",
    color: "bg-purple-50 dark:bg-purple-950/30 border-purple-300",
    iconColor: "text-purple-600",
  },
]

export default function DonationCategories() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-8">Ways to Give</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, idx) => {
            const Icon = category.icon
            return (
              <div key={idx} className={`p-6 rounded-lg border-2 ${category.color} hover:shadow-md transition-shadow`}>
                <div
                  className={`w-10 h-10 rounded-lg bg-white dark:bg-slate-900 flex items-center justify-center mb-4`}
                >
                  <Icon className={`w-6 h-6 ${category.iconColor}`} />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{category.title}</h3>
                <p className="text-sm font-medium text-foreground mb-2">{category.description}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{category.details}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
