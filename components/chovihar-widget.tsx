"use client"

import { useState, useEffect } from "react"
import { Sun, Moon } from "lucide-react"

interface SunriseSunset {
  sunrise: string
  sunset: string
  city: string
}

export default function ChoviharWidget() {
  const [times, setTimes] = useState<SunriseSunset>({
    sunrise: "6:42 AM",
    sunset: "4:15 PM",
    city: "Toronto, ON",
  })

  useEffect(() => {
    // In a real app, this would fetch actual sunrise/sunset times based on user location
    // Using Toronto, ON as example
    const now = new Date()
    const sunrise = new Date(now)
    sunrise.setHours(6, 42, 0)
    const sunset = new Date(now)
    sunset.setHours(16, 15, 0)

    setTimes({
      sunrise: sunrise.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      sunset: sunset.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      city: "Toronto, ON",
    })
  }, [])

  return (
    <section className="py-12 bg-white border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Chovihar Widget */}
          <div className="md:col-span-2 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg p-8 border border-border">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-6">
              Daily Chovihar - {times.city}
            </h3>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Sun className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Sunrise</p>
                  <p className="text-2xl font-serif font-bold text-foreground">{times.sunrise}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Moon className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Sunset</p>
                  <p className="text-2xl font-serif font-bold text-foreground">{times.sunset}</p>
                </div>
              </div>
            </div>

            <p className="text-sm text-muted-foreground italic">
              Essential for practicing daily Digambara observance and dining before sunset (Pachan Nivriti).
            </p>
          </div>

          {/* Navkar Mantra */}
          <div className="bg-muted rounded-lg p-8 border border-border flex flex-col justify-between">
            <div>
              <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
                Navkar Mantra
              </h4>
              <p className="text-sm leading-relaxed text-foreground font-serif italic mb-4">
                "Namo Arihantanam Namo Siddhananam..."
              </p>
            </div>
            <button className="text-primary font-medium text-sm hover:text-primary/80 transition-colors">
              Read Full Mantra →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
