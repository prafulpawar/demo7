import { MapPin, Store, Utensils } from "lucide-react"

const jainStores = [
  {
    name: "Ashoka Spices & Groceries",
    location: "Brampton, ON",
    phone: "(416) 555-0150",
    specialties: "Vegetarian groceries, root-vegetable free products, Indian spices",
  },
  {
    name: "Pure Organic Stores",
    location: "Toronto, ON",
    phone: "(416) 555-0151",
    specialties: "Organic vegetables, fruits, vegan dairy alternatives",
  },
  {
    name: "Vegetarian Paradise Supermarket",
    location: "Mississauga, ON",
    phone: "(905) 555-0152",
    specialties: "Complete vegetarian range, soy-based products, specialty items",
  },
]

const restaurants = [
  {
    name: "Ahimsa Restaurant",
    location: "Toronto",
    cuisine: "North Indian Vegetarian",
    specialties: "Jain-compliant menu, root-vegetable free options",
  },
  {
    name: "Satvic Kitchen",
    location: "Brampton",
    cuisine: "Vegetarian Indian",
    specialties: "Sattvic food, vegan options, Jain accommodations",
  },
]

export default function JainGuide() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-8">Jain Living Guide in Canada</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Jain Living Introduction */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-foreground">Living Your Values</h3>
            <p className="text-muted-foreground leading-relaxed">
              In our diverse, multicultural Canadian home, we can fully practice Jain values while embracing our new
              community. This guide helps bridge ancient wisdom with modern Canadian life.
            </p>

            <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <p className="text-sm font-semibold text-foreground mb-2">Core Principles to Practice Daily:</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Ahimsa (Non-violence) - in thoughts, words, and actions</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Satya (Truthfulness) - honest communication with integrity</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Asteya (Non-stealing) - ethical conduct in all dealings</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Quick Tips */}
          <div className="bg-muted rounded-lg p-6 border border-border">
            <h3 className="text-xl font-semibold text-foreground mb-4">Practical Tips</h3>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-primary text-lg">✓</span>
                <div>
                  <p className="font-medium text-foreground">Dining Mindfully</p>
                  <p className="text-sm text-muted-foreground">Plan meals before sunset, communicate dietary needs</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-primary text-lg">✓</span>
                <div>
                  <p className="font-medium text-foreground">Community Connection</p>
                  <p className="text-sm text-muted-foreground">Join Pathshala, attend pujas, engage in seva</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-primary text-lg">✓</span>
                <div>
                  <p className="font-medium text-foreground">Environmental Care</p>
                  <p className="text-sm text-muted-foreground">Reduce waste, choose sustainable products</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Grocery Stores */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <Store size={20} />
            Jain-Friendly Stores
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {jainStores.map((store, idx) => (
              <div key={idx} className="bg-muted rounded-lg p-4 border border-border">
                <h4 className="font-semibold text-foreground mb-2">{store.name}</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    <span>{store.location}</span>
                  </div>
                  <p className="text-xs">{store.specialties}</p>
                  <p className="font-medium text-foreground pt-2">{store.phone}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Restaurants */}
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <Utensils size={20} />
            Vegetarian Restaurants
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {restaurants.map((restaurant, idx) => (
              <div key={idx} className="bg-muted rounded-lg p-4 border border-border">
                <h4 className="font-semibold text-foreground mb-2">{restaurant.name}</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-medium">{restaurant.cuisine}</span> • {restaurant.location}
                </p>
                <p className="text-xs text-muted-foreground bg-yellow-50 dark:bg-yellow-950/30 p-2 rounded border border-yellow-200 dark:border-yellow-800">
                  {restaurant.specialties}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
