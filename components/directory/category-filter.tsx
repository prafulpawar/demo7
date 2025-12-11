"use client"

import { useState } from "react"

const categories = [
  { id: "all", label: "All Services", icon: "🌐" },
  { id: "professional", label: "Professional Services", icon: "💼" },
  { id: "food", label: "Jain Food & Catering", icon: "🍽️" },
  { id: "healthcare", label: "Healthcare", icon: "⚕️" },
  { id: "realestate", label: "Real Estate", icon: "🏠" },
  { id: "education", label: "Education", icon: "📚" },
  { id: "business", label: "Business & Finance", icon: "💰" },
  { id: "services", label: "Home & Services", icon: "🔧" },
]

const regions = [
  { id: "all", label: "All Regions" },
  { id: "gta", label: "Greater Toronto Area (GTA)" },
  { id: "vancouver", label: "Vancouver & BC" },
  { id: "calgary", label: "Calgary & Alberta" },
  { id: "ottawa", label: "Ottawa & Eastern Ontario" },
  { id: "montreal", label: "Montreal & Quebec" },
]

interface CategoryFilterProps {
  onCategoryChange?: (category: string) => void
  onRegionChange?: (region: string) => void
}

export default function DirectoryCategoryFilter({ onCategoryChange, onRegionChange }: CategoryFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedRegion, setSelectedRegion] = useState("all")

  const handleCategoryChange = (id: string) => {
    setSelectedCategory(id)
    onCategoryChange?.(id)
  }

  const handleRegionChange = (id: string) => {
    setSelectedRegion(id)
    onRegionChange?.(id)
  }

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="bg-background rounded-lg border border-border p-4 sticky top-20">
        <h3 className="font-semibold text-foreground mb-4">Categories</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryChange(category.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 ${
                selectedCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted"
              }`}
            >
              <span>{category.icon}</span>
              <span>{category.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Region Filter */}
      <div className="bg-background rounded-lg border border-border p-4 sticky top-80">
        <h3 className="font-semibold text-foreground mb-4">Region</h3>
        <div className="space-y-2">
          {regions.map((region) => (
            <button
              key={region.id}
              onClick={() => handleRegionChange(region.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                selectedRegion === region.id
                  ? "bg-secondary text-secondary-foreground"
                  : "text-muted-foreground hover:bg-muted"
              }`}
            >
              {region.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
