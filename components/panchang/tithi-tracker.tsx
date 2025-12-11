"use client"

import { useState } from "react"
import { Info } from "lucide-react"

const monthData = {
  Chaitra: {
    sud: "1-15",
    vad: "16-30",
    description: "Chaitra (March-April) - Month of spring equinox and new beginnings",
    significance: "Start of Jain new year after Diwali",
    ashtami: "8th",
    pancham: "5th",
    chaudas: "14th",
    bij: "29th",
  },
  Vaishakh: {
    sud: "1-15",
    vad: "16-30",
    description: "Vaishakh (April-May) - Month of Lord Mahavira",
    significance: "Mahavir Jayanti celebrated on Sud 13",
    ashtami: "8th",
    pancham: "5th",
    chaudas: "14th",
    bij: "30th",
  },
  Jyeshtha: {
    sud: "1-15",
    vad: "16-30",
    description: "Jyeshtha (May-June) - Hot season begins",
    significance: "Month of intense spiritual practice",
    ashtami: "8th",
    pancham: "5th",
    chaudas: "14th",
    bij: "31st",
  },
  Aashadh: {
    sud: "1-15",
    vad: "16-30",
    description: "Aashadh (June-July) - Monsoon season begins",
    significance: "Start of Chaturmas (4-month period)",
    ashtami: "8th",
    pancham: "5th",
    chaudas: "14th",
    bij: "30th",
  },
  Shravan: {
    sud: "1-15",
    vad: "16-30",
    description: "Shravan (July-August) - Peak monsoon",
    significance: "Month of pilgrimage and devotion",
    ashtami: "8th",
    pancham: "5th",
    chaudas: "14th",
    bij: "29th",
  },
  Bhadrapad: {
    sud: "1-15",
    vad: "16-30",
    description: "Bhadrapad (August-September) - End of monsoon",
    significance: "Paryushan Parva in Sud phase",
    ashtami: "8th",
    pancham: "5th",
    chaudas: "14th",
    bij: "30th",
  },
  Ashwin: {
    sud: "1-15",
    vad: "16-30",
    description: "Ashwin (September-October) - Harvest season",
    significance: "Das Lakshan Parva begins in Vad phase",
    ashtami: "8th",
    pancham: "5th",
    chaudas: "14th",
    bij: "29th",
  },
  Kartik: {
    sud: "1-15",
    vad: "16-30",
    description: "Kartik (October-November) - Festival month",
    significance: "Diwali and New Year celebrated",
    ashtami: "8th",
    pancham: "5th",
    chaudas: "14th",
    bij: "29th",
  },
  Margshirsh: {
    sud: "1-15",
    vad: "16-30",
    description: "Margshirsh (November-December) - Month of festivals",
    significance: "Kartik Purnima celebrations",
    ashtami: "8th",
    pancham: "5th",
    chaudas: "14th",
    bij: "30th",
  },
  Paush: {
    sud: "1-15",
    vad: "16-30",
    description: "Paush (December-January) - Winter begins",
    significance: "Cold season and spiritual introspection",
    ashtami: "8th",
    pancham: "5th",
    chaudas: "14th",
    bij: "30th",
  },
  Magh: {
    sud: "1-15",
    vad: "16-30",
    description: "Magh (January-February) - Deepest winter",
    significance: "Time of austerity and penance",
    ashtami: "8th",
    pancham: "5th",
    chaudas: "14th",
    bij: "29th",
  },
  Phalgun: {
    sud: "1-15",
    vad: "16-30",
    description: "Phalgun (February-March) - Spring approaches",
    significance: "Preparation for new year",
    ashtami: "8th",
    pancham: "5th",
    chaudas: "14th",
    bij: "30th",
  },
}

export default function TithiTracker() {
  const [selectedMonth, setSelectedMonth] = useState("Kartik")
  const [expandedMonth, setExpandedMonth] = useState(null)

  const months = Object.keys(monthData)
  const currentMonthData = monthData[selectedMonth]

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-8">
          Jain Lunar Calendar (Panchang)
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Month Selector */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold text-foreground mb-4">Select Month</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {months.map((month) => (
                <button
                  key={month}
                  onClick={() => {
                    setSelectedMonth(month)
                    setExpandedMonth(null)
                  }}
                  className={`w-full p-3 rounded-lg text-sm font-medium transition-all text-left ${
                    selectedMonth === month
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-muted text-foreground hover:bg-muted/80"
                  }`}
                >
                  {month}
                </button>
              ))}
            </div>
          </div>

          {/* Tithi Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Month Info Card */}
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg p-6 border border-border">
              <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                {selectedMonth} Month
              </h4>
              <h3 className="text-2xl font-serif font-bold text-foreground mb-2">{selectedMonth}</h3>
              <p className="text-muted-foreground mb-4">{currentMonthData.description}</p>
              <div className="flex items-center gap-2 text-sm">
                <span className="inline-block w-2 h-2 bg-primary rounded-full" />
                <span className="text-foreground font-medium">{currentMonthData.significance}</span>
              </div>
            </div>

            {/* Lunar Dates Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/40 dark:to-blue-950/60 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
                <p className="text-xs font-semibold text-blue-700 dark:text-blue-300 uppercase mb-2">
                  Sud (Bright Fortnight)
                </p>
                <p className="text-2xl font-serif font-bold text-blue-900 dark:text-blue-100">{currentMonthData.sud}</p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/40 dark:to-purple-950/60 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
                <p className="text-xs font-semibold text-purple-700 dark:text-purple-300 uppercase mb-2">
                  Vad (Dark Fortnight)
                </p>
                <p className="text-2xl font-serif font-bold text-purple-900 dark:text-purple-100">
                  {currentMonthData.vad}
                </p>
              </div>

              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-950/40 dark:to-yellow-950/60 rounded-lg p-4 border border-yellow-200 dark:border-yellow-800">
                <p className="text-xs font-semibold text-yellow-700 dark:text-yellow-300 uppercase mb-2">
                  Ashtami (8th)
                </p>
                <p className="text-2xl font-serif font-bold text-yellow-900 dark:text-yellow-100">
                  {currentMonthData.ashtami}
                </p>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/40 dark:to-orange-950/60 rounded-lg p-4 border border-orange-200 dark:border-orange-800">
                <p className="text-xs font-semibold text-orange-700 dark:text-orange-300 uppercase mb-2">
                  Pancham (5th)
                </p>
                <p className="text-2xl font-serif font-bold text-orange-900 dark:text-orange-100">
                  {currentMonthData.pancham}
                </p>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950/40 dark:to-red-950/60 rounded-lg p-4 border border-red-200 dark:border-red-800">
                <p className="text-xs font-semibold text-red-700 dark:text-red-300 uppercase mb-2">Chaudas (14th)</p>
                <p className="text-2xl font-serif font-bold text-red-900 dark:text-red-100">
                  {currentMonthData.chaudas}
                </p>
              </div>

              <div className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950/40 dark:to-slate-950/60 rounded-lg p-4 border border-slate-200 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-2">
                  Bij (New Moon)
                </p>
                <p className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100">
                  {currentMonthData.bij}
                </p>
              </div>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 dark:bg-blue-950/30 rounded-lg p-4 border border-blue-200 dark:border-blue-800 flex gap-3">
              <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-900 dark:text-blue-100">
                <p className="font-semibold mb-1">About Tithi</p>
                <p>
                  Click on any month to view its sacred days. Ashtami, Pancham, Chaudas, and Bij are important for
                  fasting and spiritual practices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
