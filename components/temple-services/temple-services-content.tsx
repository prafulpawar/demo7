"use client"

import { useState } from "react"
import { Calendar, Clock, ChevronDown } from "lucide-react"

const services = [
  {
    category: "Daily Services",
    items: [
      {
        name: "Morning Aarti",
        time: "6:00 AM - 7:00 AM",
        description: "Sacred morning prayers and rituals",
        frequency: "Daily",
      },
      {
        name: "Evening Aarti",
        time: "6:00 PM - 7:00 PM",
        description: "Evening meditation and worship",
        frequency: "Daily",
      },
      {
        name: "Meditation Sanctuary",
        time: "5:30 AM - 8:00 AM",
        description: "Quiet meditation space for personal practice",
        frequency: "Daily",
      },
    ],
  },
  {
    category: "Weekly Programs",
    items: [
      {
        name: "Satsang - Spiritual Discourse",
        time: "Sunday 7:00 PM",
        description: "Religious talks and spiritual guidance",
        frequency: "Weekly",
      },
      {
        name: "Youth Group Meeting",
        time: "Saturday 5:00 PM",
        description: "Community activities for young members",
        frequency: "Weekly",
      },
      {
        name: "Women's Circle",
        time: "Wednesday 6:30 PM",
        description: "Discussion on spirituality and community",
        frequency: "Weekly",
      },
    ],
  },
]

const festivals = [
  {
    name: "Paryushan Parv",
    date: "Aug 25 - Sep 2, 2025",
    description: "8-day festival of spiritual purification with fasting and reflection",
  },
  {
    name: "Mahavir Jayanti",
    date: "Apr 21, 2025",
    description: "Celebration of Lord Mahavir's birth with processions and prayers",
  },
  {
    name: "Diwali",
    date: "Oct 20, 2025",
    description: "Festival of lights celebrating the triumph of good over evil",
  },
  {
    name: "Navratri",
    date: "Oct 3-11, 2025",
    description: "Nine nights of divine worship and celebrations",
  },
]

export default function TempleServicesContent() {
  const [expandedService, setExpandedService] = useState(0)

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Temple Services & Events</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join us for daily prayers, weekly programs, and spiritual celebrations throughout the year
          </p>
        </div>

        {/* Services */}
        <div className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-8">Our Services</h2>
          <div className="space-y-4">
            {services.map((service, serviceIndex) => (
              <div key={serviceIndex} className="bg-card border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => setExpandedService(expandedService === serviceIndex ? -1 : serviceIndex)}
                  className="w-full p-6 flex items-center justify-between hover:bg-muted transition-colors"
                >
                  <h3 className="text-xl font-semibold text-foreground">{service.category}</h3>
                  <ChevronDown
                    className={`transition-transform ${expandedService === serviceIndex ? "rotate-180" : ""}`}
                  />
                </button>

                {expandedService === serviceIndex && (
                  <div className="border-t border-border bg-muted/30 p-6">
                    <div className="space-y-4">
                      {service.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="pb-4 border-b border-border last:border-b-0 last:pb-0">
                          <h4 className="text-lg font-semibold text-foreground mb-2">{item.name}</h4>
                          <div className="space-y-1 text-sm text-muted-foreground mb-2">
                            <div className="flex items-center gap-2">
                              <Clock size={16} />
                              <span>{item.time}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar size={16} />
                              <span>{item.frequency}</span>
                            </div>
                          </div>
                          <p className="text-foreground">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Calendar Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-8">Festival & Celebration Calendar</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {festivals.map((festival, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-border rounded-lg p-6"
              >
                <h3 className="text-2xl font-semibold text-foreground mb-2">{festival.name}</h3>
                <div className="flex items-center gap-2 text-primary font-semibold mb-3">
                  <Calendar size={18} />
                  <span>{festival.date}</span>
                </div>
                <p className="text-muted-foreground">{festival.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Facility Information */}
        <div className="bg-secondary/10 rounded-lg p-12">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-8">Temple Facilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Main Hall</h3>
              <p className="text-muted-foreground mb-4">
                Spacious prayer hall accommodating 200+ members with marble floors, traditional architectural design,
                and wheelchair accessible entrances.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Climate controlled
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Acoustic system
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Ablution facilities
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Community Center</h3>
              <p className="text-muted-foreground mb-4">
                Multi-purpose facility for classes, meetings, celebrations, and community events with full catering
                capabilities.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Flexible seating
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Full kitchen
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Audio/visual setup
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
