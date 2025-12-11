"use client"

import { useState } from "react"
import { Search, MapPin, Phone, Globe, ChevronRight } from "lucide-react"

const services = [
  {
    id: 1,
    name: "Jain Grocery Mart",
    category: "Groceries",
    location: "North York, ON",
    phone: "+1 (416) 555-0201",
    website: "jaingrocery.ca",
    description: "Authentic Jain-friendly groceries and specialty items",
    hours: "Mon-Sun 10 AM - 8 PM",
  },
  {
    id: 2,
    name: "Vegetarian Delight Restaurant",
    category: "Food & Dining",
    location: "Downtown Toronto",
    phone: "+1 (416) 555-0202",
    website: "vegdelightto.com",
    description: "100% vegetarian Jain-compliant cuisine",
    hours: "Mon-Sun 11 AM - 10 PM",
  },
  {
    id: 3,
    name: "Wellness Through Yoga",
    category: "Health & Wellness",
    location: "Mississauga, ON",
    phone: "+1 (416) 555-0203",
    website: "wellnessyoga.ca",
    description: "Yoga and meditation classes for spiritual health",
    hours: "By appointment",
  },
  {
    id: 4,
    name: "Beautiful Events Planning",
    category: "Events & Celebrations",
    location: "Greater Toronto Area",
    phone: "+1 (416) 555-0204",
    website: "beautifulevents.ca",
    description: "Specialized event planning for Jain celebrations",
    hours: "By appointment",
  },
  {
    id: 5,
    name: "Heritage Sanskrit Learning",
    category: "Education",
    location: "Online",
    phone: "+1 (416) 555-0205",
    website: "sanskritheritage.ca",
    description: "Sanskrit and Jain philosophy classes",
    hours: "Flexible scheduling",
  },
  {
    id: 6,
    name: "Golden Ayurveda Clinic",
    category: "Healthcare",
    location: "Brampton, ON",
    phone: "+1 (416) 555-0206",
    website: "goldenayurveda.ca",
    description: "Ayurvedic treatments and wellness consultations",
    hours: "Mon-Sat 9 AM - 6 PM",
  },
]

const categories = [
  "All Services",
  "Groceries",
  "Food & Dining",
  "Health & Wellness",
  "Events & Celebrations",
  "Education",
  "Healthcare",
]

export default function CommunityServicesContent() {
  const [searchTerm, setSearchTerm] = useState("")
  const [activeCategory, setActiveCategory] = useState("All Services")

  const filteredServices = services.filter((service) => {
    const matchesSearch =
      service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = activeCategory === "All Services" || service.category === activeCategory

    return matchesSearch && matchesCategory
  })

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Community Services</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover services and businesses offered by community members
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 text-muted-foreground" size={20} />
            <input
              type="text"
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex gap-3 mb-8 flex-wrap">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-lg transition-colors ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground hover:bg-muted/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="space-y-6 mb-12">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between md:gap-4">
                <div className="flex-1 mb-4 md:mb-0">
                  <div className="flex items-start gap-3 mb-2">
                    <h3 className="text-2xl font-semibold text-foreground">{service.name}</h3>
                    <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-semibold rounded-full mt-1">
                      {service.category}
                    </span>
                  </div>

                  <p className="text-muted-foreground mb-4">{service.description}</p>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-primary" />
                      <span className="text-foreground">{service.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone size={16} className="text-primary" />
                      <a href={`tel:${service.phone}`} className="text-primary hover:underline">
                        {service.phone}
                      </a>
                    </div>
                    {service.website && (
                      <div className="flex items-center gap-2">
                        <Globe size={16} className="text-primary" />
                        <a
                          href={`https://${service.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          {service.website}
                        </a>
                      </div>
                    )}
                    <div className="text-muted-foreground">
                      <strong>Hours:</strong> {service.hours}
                    </div>
                  </div>
                </div>

                <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors self-start flex items-center gap-2">
                  Contact <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No services found. Try adjusting your search.</p>
          </div>
        )}

        {/* Add Your Service */}
        <div className="bg-secondary/10 rounded-lg p-12 text-center">
          <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Offer Your Services</h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Are you a community member or business owner? List your services in our directory to reach fellow community
            members.
          </p>
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
            Submit Your Service
          </button>
        </div>
      </div>
    </section>
  )
}
