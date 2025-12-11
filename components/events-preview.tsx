"use client"

import { useState } from "react"
import Link from "next/link"
import { Calendar, MapPin, ChevronRight, Clock } from "lucide-react"

const upcomingEvents = [
  {
    id: 1,
    title: "Bhagwan Mahaveer Janma Kalyanak Celebrations",
    date: "April 21, 2025",
    location: "Main Temple",
    time: "9:00 AM - 6:00 PM",
    description: "Grand celebration of Lord Mahavira's birth - Major religious festival",
    image: "/mahavir-jayanti-celebration-temple.jpg",
    type: "major-festival",
  },
  {
    id: 2,
    title: "JCA NY Rath Yatra (Grand Procession)",
    date: "November 17, 2025",
    location: "Community Streets",
    time: "10:00 AM - 2:00 PM",
    description: "Traditional chariot procession (Varghoda) with community participation",
    image: "/rath-yatra-jain-procession.jpg",
    type: "festival",
  },
  {
    id: 3,
    title: "Paryushan Parva - Festival of Forgiveness",
    date: "August 25 - September 2, 2025",
    location: "Temple Complex",
    time: "Sunrise to Sunset",
    description: "8 days of spiritual renewal, fasting, and introspection",
    image: "/paryushan-parva-jain-festival.jpg",
    type: "major-festival",
  },
  {
    id: 4,
    title: "Das Lakshan Parva",
    date: "September 3-12, 2025",
    location: "Upashray",
    time: "7:00 PM - 8:30 PM",
    description: "10 days celebrating the Dash Virtues - forgiveness, humility, and more",
    image: "/das-lakshan-parva-virtues.jpg",
    type: "festival",
  },
  {
    id: 5,
    title: "Diwali & Deepavali - Festival of Lights",
    date: "November 1, 2025",
    location: "Temple & Community Homes",
    time: "Evening Celebration",
    description: "Festival celebrating Lord Mahavira's Nirvana with lights, prayers, and community feast",
    image: "/diwali-jain-festival-lights.jpg",
    type: "major-festival",
  },
  {
    id: 6,
    title: "Monthly Snatra Puja",
    date: "Every 25th of month",
    location: "Main Sanctum",
    time: "10:00 AM",
    description: "Ceremonial bathing and worship of the deity - Monthly ritual",
    image: "/snatra-puja-deity-worship.jpg",
    type: "ritual",
  },
]

export default function EventsPreview() {
  const [hoveredId, setHoveredId] = useState(null)
  const [showCalendarModal, setShowCalendarModal] = useState(false)

  const typeColors = {
    "major-festival": "border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-950/30",
    festival: "border-yellow-300 dark:border-yellow-700 bg-yellow-50 dark:bg-yellow-950/30",
    ritual: "border-blue-300 dark:border-blue-700 bg-blue-50 dark:bg-blue-950/30",
  }

  const typeBadgeColors = {
    "major-festival": "bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300",
    festival: "bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-300",
    ritual: "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300",
  }

  return (
    <section className="py-16 bg-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Upcoming Events & Services</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Join us for spiritual celebrations, festivals, and community gatherings throughout the year
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              onMouseEnter={() => setHoveredId(event.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`bg-card border-2 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all ${typeColors[event.type]}`}
            >
              <div className="relative h-48 bg-muted overflow-hidden">
                <img src={event.image || "/placeholder.svg"} alt={event.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-lg font-semibold text-foreground line-clamp-2">{event.title}</h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${typeBadgeColors[event.type]}`}
                  >
                    {event.type === "major-festival" ? "Major" : event.type === "festival" ? "Festival" : "Ritual"}
                  </span>
                </div>

                <div className="space-y-2 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span className="font-medium">{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    <span>{event.location}</span>
                  </div>
                </div>

                <p className="text-foreground/80 mb-4 text-sm leading-relaxed">{event.description}</p>

                <Link
                  href="/temple-services"
                  className="inline-flex items-center gap-2 text-primary hover:text-primary/90 font-medium transition-colors"
                >
                  Learn More
                  <ChevronRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Google Calendar Integration Section */}
        <div className="mt-12 bg-gradient-to-b from-primary/5 to-secondary/5 rounded-lg border border-border p-8">
          <h3 className="text-2xl font-serif font-bold text-foreground mb-4 text-center">Full Event Calendar</h3>
          <p className="text-muted-foreground text-center mb-6 max-w-2xl mx-auto">
            View all upcoming events, festivals, and temple schedules. Our Google Calendar is updated regularly with the
            latest events and services.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setShowCalendarModal(true)}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              View Full Calendar
            </button>
            <Link
              href="/calendar"
              className="px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Jain Panchang
            </Link>
          </div>
        </div>

        {/* Calendar Modal */}
        {showCalendarModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-background rounded-lg max-w-4xl w-full my-8 border border-border shadow-2xl">
              <div className="flex items-center justify-between p-6 border-b border-border">
                <h2 className="text-2xl font-serif font-bold text-foreground">Event Calendar</h2>
                <button onClick={() => setShowCalendarModal(false)} className="text-2xl text-muted-foreground">
                  ✕
                </button>
              </div>

              <div className="p-6">
                {/* Embedded Google Calendar Placeholder */}
                <div className="bg-muted rounded-lg p-8 text-center">
                  <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">Google Calendar</h3>
                  <p className="text-muted-foreground mb-6">Our complete event calendar is maintained at:</p>
                  <div className="bg-background rounded-lg p-4 mb-6 border border-border">
                    <p className="font-mono text-sm text-foreground break-all">manager@nyjaincenter.org</p>
                  </div>
                  <p className="text-sm text-muted-foreground mb-6">
                    Multiple calendars include: Temple Events, Adinath Jinalaya, Das Lakshan, Diwali, Bhojanshala,
                    Mahavir Temple, Shrimad Rajchandra, and Sthanak events.
                  </p>

                  {/* Event List Preview */}
                  <div className="mt-8 text-left">
                    <h4 className="font-semibold text-foreground mb-4">Upcoming Events:</h4>
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {upcomingEvents.slice(0, 4).map((event) => (
                        <div key={event.id} className="bg-card border border-border rounded-lg p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="text-left flex-1">
                              <p className="font-semibold text-foreground">{event.title}</p>
                              <p className="text-sm text-muted-foreground">{event.date}</p>
                              <p className="text-xs text-muted-foreground mt-1">{event.location}</p>
                            </div>
                            <span
                              className={`px-3 py-1 rounded text-xs font-semibold whitespace-nowrap ${typeBadgeColors[event.type]}`}
                            >
                              {event.type === "major-festival" ? "Major" : event.type}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      onClick={() => setShowCalendarModal(false)}
                      className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* View All Events Button */}
        <div className="text-center mt-8">
          <Link
            href="/temple-services"
            className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            View All Events & Services
            <ChevronRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  )
}
