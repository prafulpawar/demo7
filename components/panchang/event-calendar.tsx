"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Clock, MapPin } from "lucide-react"

const jainCalendarEvents = {
  2025: {
    1: [
      {
        date: 15,
        title: "Makar Sankranti",
        type: "festival",
        description: "Solar transition marking the beginning of the sun's northward journey",
        time: "All day",
        location: "Temple",
      },
    ],
    2: [
      {
        date: 4,
        title: "Mahavir Jayanti",
        type: "major-festival",
        description: "Celebration of Lord Mahavira's birth - 24th Tirthankara",
        time: "9:00 AM - 6:00 PM",
        location: "Main Temple Hall",
      },
    ],
    8: [
      {
        date: 1,
        title: "Paryushan Parva Begins",
        type: "major-festival",
        description: "8 days of intense spiritual practice, fasting, and meditation",
        time: "Sunrise",
        location: "All Temples",
      },
      {
        date: 10,
        title: "Das Lakshan Parva",
        type: "major-festival",
        description: "10 days of virtues (Dash Virtues) - Forgiveness, Humility, etc",
        time: "Daily - 7:00 PM",
        location: "Upashray",
      },
    ],
    10: [
      {
        date: 2,
        title: "Diwali (Deepavali)",
        type: "major-festival",
        description: "Festival of lights - Anniversary of Lord Mahavira's nirvana",
        time: "Evening celebration",
        location: "Main Temple",
      },
      {
        date: 3,
        title: "New Year (Jain New Year)",
        type: "festival",
        description: "Jain New Year begins the day after Diwali",
        time: "All day",
        location: "Throughout Community",
      },
    ],
    11: [
      {
        date: 20,
        title: "Kartik Purnima",
        type: "festival",
        description: "Full moon in Kartik - Sacred day of spiritual significance",
        time: "Evening",
        location: "Temple",
      },
    ],
    12: [
      {
        date: 25,
        title: "Monthly Snatra Puja",
        type: "ritual",
        description: "Ceremonial bathing and worship of the deity",
        time: "10:00 AM",
        location: "Main Sanctum",
      },
    ],
  },
  2026: {
    1: [
      {
        date: 14,
        title: "Makar Sankranti",
        type: "festival",
        description: "Solar transition - auspicious day",
        time: "All day",
        location: "Temple",
      },
    ],
    2: [
      {
        date: 23,
        title: "Mahavir Jayanti",
        type: "major-festival",
        description: "Birth of Lord Mahavira",
        time: "9:00 AM - 6:00 PM",
        location: "Main Temple Hall",
      },
    ],
  },
}

export default function EventCalendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedEvent, setSelectedEvent] = useState(null)

  const month = currentMonth.getMonth() + 1
  const year = currentMonth.getFullYear()
  const monthEvents = jainCalendarEvents[year]?.[month] || []

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))
  }

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))
  }

  const monthName = currentMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const daysInMonth = getDaysInMonth(currentMonth)
  const firstDay = getFirstDayOfMonth(currentMonth)
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)

  const typeColors = {
    "major-festival": "bg-red-100 dark:bg-red-950 border-red-300 dark:border-red-700 text-red-700 dark:text-red-300",
    festival:
      "bg-yellow-100 dark:bg-yellow-950 border-yellow-300 dark:border-yellow-700 text-yellow-700 dark:text-yellow-300",
    ritual: "bg-blue-100 dark:bg-blue-950 border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-300",
  }

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-8">
          Jain Festivals & Events Calendar
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendar Grid */}
          <div className="lg:col-span-2 bg-background rounded-lg border border-border p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">{monthName}</h3>
              <div className="flex gap-2">
                <button
                  onClick={handlePrevMonth}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                  aria-label="Previous month"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={handleNextMonth}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                  aria-label="Next month"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2 mb-2">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div key={day} className="text-center text-sm font-semibold text-muted-foreground py-2">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: firstDay }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square" />
              ))}

              {days.map((day) => {
                const dayEvent = monthEvents.find((e) => e.date === day)
                return (
                  <div key={day} className="aspect-square flex items-center justify-center">
                    <button
                      onClick={() => dayEvent && setSelectedEvent(dayEvent)}
                      className={`w-full h-full rounded-lg text-sm font-medium transition-all flex items-center justify-center ${
                        dayEvent
                          ? `${typeColors[dayEvent.type]} border cursor-pointer hover:shadow-md hover:scale-105`
                          : "bg-muted text-muted-foreground hover:bg-muted/80"
                      }`}
                    >
                      {day}
                    </button>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Events List */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold text-foreground mb-4">
              {monthEvents.length > 0 ? `Events in ${monthName}` : "No Events This Month"}
            </h3>
            <div className="space-y-3">
              {monthEvents.map((event, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedEvent(event)}
                  className={`w-full text-left p-4 rounded-lg border transition-all hover:shadow-md ${typeColors[event.type]}`}
                >
                  <div className="flex items-start gap-2">
                    <span className="font-bold">{event.date}</span>
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm">{event.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{event.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Event Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-background rounded-lg max-w-md w-full p-6 border border-border shadow-lg">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-serif font-bold text-foreground">{selectedEvent.title}</h2>
              <button onClick={() => setSelectedEvent(null)} className="text-muted-foreground hover:text-foreground">
                ✕
              </button>
            </div>

            <p className="text-muted-foreground mb-4">{selectedEvent.description}</p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <span className="text-sm text-foreground">{selectedEvent.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-sm text-foreground">{selectedEvent.location}</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedEvent(null)}
              className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
