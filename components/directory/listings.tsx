"use client"

import { useState, useMemo } from "react"
import { MapPin, Phone, Globe, Star, Plus, X } from "lucide-react"

interface Service {
  id: number
  name: string
  category: string
  region: string
  description: string
  phone: string
  website: string
  location: string
  rating: number
  reviews: number
  vegetarian: boolean
}

const initialListings: Service[] = [
  {
    id: 1,
    name: "Jain & Associates CPA",
    category: "professional",
    region: "gta",
    description: "Chartered Professional Accountants specializing in tax and business consulting for Jain families.",
    phone: "+1 (416) 555-0101",
    website: "jainassociates.ca",
    location: "Toronto, ON",
    rating: 4.8,
    reviews: 24,
    vegetarian: true,
  },
  {
    id: 2,
    name: "Pure Vegetarian Catering",
    category: "food",
    region: "gta",
    description:
      "100% vegetarian, root-vegetable free catering for all occasions. Specializing in Jain dietary requirements.",
    phone: "+1 (416) 555-0102",
    website: "purevegjain.ca",
    location: "Mississauga, ON",
    rating: 4.9,
    reviews: 67,
    vegetarian: true,
  },
  {
    id: 3,
    name: "Wellness Clinic - Dr. Sharma",
    category: "healthcare",
    region: "gta",
    description: "Holistic healthcare provider with understanding of Jain lifestyle and dietary practices.",
    phone: "+1 (416) 555-0103",
    website: "sharmawellness.ca",
    location: "North York, ON",
    rating: 4.7,
    reviews: 42,
    vegetarian: false,
  },
  {
    id: 4,
    name: "Heritage Real Estate Group",
    category: "realestate",
    region: "vancouver",
    description: "Real estate experts serving South Asian communities with culturally-aware property consultations.",
    phone: "+1 (604) 555-0104",
    website: "heritagerealtybc.ca",
    location: "Vancouver, BC",
    rating: 4.6,
    reviews: 38,
    vegetarian: false,
  },
  {
    id: 5,
    name: "Jain Academy of Arts",
    category: "education",
    region: "gta",
    description: "Offers classical music, dance, and spiritual education programs for children and adults.",
    phone: "+1 (416) 555-0105",
    website: "jainacademy.ca",
    location: "Brampton, ON",
    rating: 4.8,
    reviews: 29,
    vegetarian: false,
  },
]

export default function DirectoryListings() {
  const [searchTerm, setSearchTerm] = useState("")
  const [listings, setListings] = useState(initialListings)
  const [showAddForm, setShowAddForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    category: "professional",
    region: "gta",
    description: "",
    phone: "",
    website: "",
    location: "",
    vegetarian: false,
  })

  const filteredListings = useMemo(() => {
    return listings.filter(
      (listing) =>
        listing.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        listing.description.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  }, [searchTerm, listings])

  const handleAddService = () => {
    if (!formData.name || !formData.phone || !formData.location) {
      alert("Please fill in all required fields")
      return
    }

    const newService: Service = {
      id: Math.max(...listings.map((l) => l.id), 0) + 1,
      ...formData,
      rating: 5.0,
      reviews: 0,
    }

    const updatedListings = [...listings, newService]
    setListings(updatedListings)
    localStorage.setItem("directoryListings", JSON.stringify(updatedListings))

    setFormData({
      name: "",
      category: "professional",
      region: "gta",
      description: "",
      phone: "",
      website: "",
      location: "",
      vegetarian: false,
    })
    setShowAddForm(false)
    alert("Your service has been added to the directory!")
  }

  return (
    <div className="space-y-6">
      {/* Search Bar and Add Button */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search by name or service..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
          />
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          Add Service
        </button>
      </div>

      {/* Listings */}
      <div className="space-y-4">
        {filteredListings.length > 0 ? (
          filteredListings.map((listing) => (
            <div
              key={listing.id}
              className="bg-background rounded-lg border border-border p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <h3 className="text-lg font-semibold text-foreground">{listing.name}</h3>
                    {listing.vegetarian && (
                      <span className="text-xs bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300 px-2 py-1 rounded whitespace-nowrap">
                        Vegetarian Certified
                      </span>
                    )}
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded capitalize whitespace-nowrap">
                      {listing.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <MapPin size={16} />
                    <span>{listing.location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={
                        i < Math.floor(listing.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                      }
                    />
                  ))}
                  <span className="text-sm text-muted-foreground ml-2 whitespace-nowrap">({listing.reviews})</span>
                </div>
              </div>

              <p className="text-muted-foreground mb-4 leading-relaxed">{listing.description}</p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 flex-wrap">
                <a
                  href={`tel:${listing.phone}`}
                  className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 font-medium"
                >
                  <Phone size={16} />
                  <span>{listing.phone}</span>
                </a>
                {listing.website && (
                  <a
                    href={`https://${listing.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 font-medium"
                  >
                    <Globe size={16} />
                    <span className="truncate">{listing.website}</span>
                  </a>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No listings found. Try a different search.</p>
          </div>
        )}
      </div>

      {/* Add Service Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-background rounded-lg max-w-2xl w-full my-8 border border-border shadow-lg">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-2xl font-serif font-bold text-foreground">Add Your Service</h2>
              <button onClick={() => setShowAddForm(false)} className="text-muted-foreground hover:text-foreground">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Business/Service Name*</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                  placeholder="Your business name"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Category*</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                  >
                    <option value="professional">Professional Services</option>
                    <option value="food">Food & Catering</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="realestate">Real Estate</option>
                    <option value="education">Education</option>
                    <option value="business">Business Services</option>
                    <option value="retail">Retail</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Region*</label>
                  <select
                    value={formData.region}
                    onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                  >
                    <option value="gta">Greater Toronto Area</option>
                    <option value="vancouver">Vancouver</option>
                    <option value="calgary">Calgary</option>
                    <option value="montreal">Montreal</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Description*</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                  placeholder="Describe your business and services..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Phone*</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                    placeholder="+1 (416) 555-0000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Location*</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                    placeholder="City, Province"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Website (Optional)</label>
                <input
                  type="text"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                  placeholder="yourwebsite.ca"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="vegetarian"
                  checked={formData.vegetarian}
                  onChange={(e) => setFormData({ ...formData, vegetarian: e.target.checked })}
                  className="rounded border-border"
                />
                <label htmlFor="vegetarian" className="text-sm font-medium text-foreground cursor-pointer">
                  Vegetarian Certified Business
                </label>
              </div>

              <div className="flex gap-3 pt-4 border-t border-border">
                <button
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors font-medium text-foreground"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddService}
                  className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
                >
                  Add Service
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
