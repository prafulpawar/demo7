"use client"

import { useState, useEffect } from "react"
import { Heart, Users, BookOpen, Lightbulb, CheckCircle } from "lucide-react"

const benefits = [
  {
    icon: Heart,
    title: "Spiritual Growth",
    description: "Access to meditation, prayers, and spiritual guidance",
  },
  {
    icon: Users,
    title: "Community Support",
    description: "Connect with like-minded individuals and families",
  },
  {
    icon: BookOpen,
    title: "Education",
    description: "Pathshala classes for youth and adult learning programs",
  },
  {
    icon: Lightbulb,
    title: "Resources",
    description: "Access to religious texts, articles, and spiritual resources",
  },
]

interface Membership {
  name: string
  email: string
  phone: string
  tier: string
  address: string
}

export default function JoinUsContent() {
  const [showMembershipForm, setShowMembershipForm] = useState(false)
  const [showVolunteerForm, setShowVolunteerForm] = useState(false)
  const [memberships, setMemberships] = useState<Membership[]>([])
  const [successMessage, setSuccessMessage] = useState("")
  const [selectedTier, setSelectedTier] = useState("Family")

  const [membershipData, setMembershipData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    tier: "Family",
  })

  const [volunteerData, setVolunteerData] = useState({
    name: "",
    email: "",
    phone: "",
    interests: [] as string[],
    availability: "weekends",
    experience: "",
  })

  useEffect(() => {
    const saved = localStorage.getItem("memberships")
    if (saved) {
      setMemberships(JSON.parse(saved))
    }
  }, [])

  const handleMembershipSubmit = () => {
    if (!membershipData.name || !membershipData.email || !membershipData.phone) {
      alert("Please fill in all required fields")
      return
    }

    const newMembership = { ...membershipData, tier: selectedTier }
    const updated = [...memberships, newMembership]
    setMemberships(updated)
    localStorage.setItem("memberships", JSON.stringify(updated))

    setSuccessMessage(`Welcome to Shri Jain Sangh, ${membershipData.name}! Your membership has been confirmed.`)
    setTimeout(() => {
      setMembershipData({ name: "", email: "", phone: "", address: "", tier: "Family" })
      setShowMembershipForm(false)
      setSuccessMessage("")
    }, 3000)
  }

  const handleVolunteerSubmit = () => {
    if (!volunteerData.name || !volunteerData.email || volunteerData.interests.length === 0) {
      alert("Please fill in all required fields")
      return
    }

    const volunteerInfo = JSON.stringify({
      ...volunteerData,
      timestamp: new Date().toLocaleString(),
    })

    const saved = localStorage.getItem("volunteers") || "[]"
    const volunteers = JSON.parse(saved)
    volunteers.push(JSON.parse(volunteerInfo))
    localStorage.setItem("volunteers", JSON.stringify(volunteers))

    setSuccessMessage(`Thank you for volunteering, ${volunteerData.name}! We will contact you soon.`)
    setTimeout(() => {
      setVolunteerData({
        name: "",
        email: "",
        phone: "",
        interests: [],
        availability: "weekends",
        experience: "",
      })
      setShowVolunteerForm(false)
      setSuccessMessage("")
    }, 3000)
  }

  const toggleInterest = (interest: string) => {
    setVolunteerData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }))
  }

  return (
    <>
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Join Our Community</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Welcome to Shri Jain Sangh. Whether you're new to the community or seeking a deeper spiritual connection,
              we invite you to become part of our growing family.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <div
                  key={index}
                  className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow text-center"
                >
                  <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </div>
              )
            })}
          </div>

          {/* Membership Tiers */}
          <div className="mb-16">
            <h2 className="text-3xl font-serif font-bold text-foreground mb-8 text-center">Membership Options</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  name: "Individual",
                  price: "$75/year",
                  benefits: [
                    "Temple access for prayers and events",
                    "Newsletter and updates",
                    "Community directory listing",
                    "Pathshala discounts",
                  ],
                },
                {
                  name: "Family",
                  price: "$150/year",
                  highlighted: true,
                  benefits: [
                    "All Individual benefits for family members",
                    "Family voting rights",
                    "Youth pathshala enrollment",
                    "Event registration priority",
                    "Special celebrations access",
                  ],
                },
                {
                  name: "Supporter",
                  price: "$500/year",
                  benefits: [
                    "All Family benefits",
                    "Recognition in annual report",
                    "Special donor events",
                    "Temple naming opportunity",
                    "Legacy membership",
                  ],
                },
              ].map((tier, index) => (
                <div
                  key={index}
                  className={`rounded-lg p-8 transition-all ${
                    tier.highlighted
                      ? "bg-primary text-primary-foreground border-2 border-primary shadow-lg scale-105"
                      : "bg-card border border-border text-foreground"
                  }`}
                >
                  <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                  <p className={`text-3xl font-serif font-bold mb-6 ${tier.highlighted ? "" : "text-primary"}`}>
                    {tier.price}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {tier.benefits.map((benefit, bIndex) => (
                      <li key={bIndex} className="flex items-start gap-2">
                        <span className={`font-bold ${tier.highlighted ? "" : "text-primary"}`}>✓</span>
                        <span className="text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => {
                      setSelectedTier(tier.name)
                      setShowMembershipForm(true)
                    }}
                    className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                      tier.highlighted
                        ? "bg-white text-primary hover:bg-white/90"
                        : "bg-primary text-primary-foreground hover:bg-primary/90"
                    }`}
                  >
                    Join Now
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-secondary/20 rounded-lg p-12 text-center">
            <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Ready to Join?</h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Fill out our membership application form to get started. You can also volunteer to serve our community!
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button
                onClick={() => {
                  setSelectedTier("Family")
                  setShowMembershipForm(true)
                }}
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                Apply for Membership
              </button>
              <button
                onClick={() => setShowVolunteerForm(true)}
                className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors"
              >
                Become a Volunteer
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Membership Form Modal */}
      {showMembershipForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-background rounded-lg max-w-md w-full my-8 border border-border shadow-lg">
            <div className="p-6 border-b border-border">
              <h2 className="text-2xl font-serif font-bold text-foreground">{selectedTier} Membership</h2>
              <p className="text-sm text-muted-foreground mt-1">Join Shri Jain Sangh Canada</p>
            </div>

            {successMessage && (
              <div className="mx-6 mt-6 p-4 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-lg flex items-start gap-3">
                <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <p className="text-sm">{successMessage}</p>
              </div>
            )}

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Full Name*</label>
                <input
                  type="text"
                  value={membershipData.name}
                  onChange={(e) => setMembershipData({ ...membershipData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Email*</label>
                <input
                  type="email"
                  value={membershipData.email}
                  onChange={(e) => setMembershipData({ ...membershipData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Phone Number*</label>
                <input
                  type="tel"
                  value={membershipData.phone}
                  onChange={(e) => setMembershipData({ ...membershipData, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Address</label>
                <input
                  type="text"
                  value={membershipData.address}
                  onChange={(e) => setMembershipData({ ...membershipData, address: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                  placeholder="Street address"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowMembershipForm(false)}
                  className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors font-medium text-foreground"
                >
                  Cancel
                </button>
                <button
                  onClick={handleMembershipSubmit}
                  className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Volunteer Form Modal */}
      {showVolunteerForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-background rounded-lg max-w-md w-full my-8 border border-border shadow-lg">
            <div className="p-6 border-b border-border">
              <h2 className="text-2xl font-serif font-bold text-foreground">Become a Volunteer</h2>
              <p className="text-sm text-muted-foreground mt-1">Help serve our community</p>
            </div>

            {successMessage && (
              <div className="mx-6 mt-6 p-4 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-lg flex items-start gap-3">
                <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <p className="text-sm">{successMessage}</p>
              </div>
            )}

            <div className="p-6 space-y-4 max-h-96 overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Full Name*</label>
                <input
                  type="text"
                  value={volunteerData.name}
                  onChange={(e) => setVolunteerData({ ...volunteerData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Email*</label>
                <input
                  type="email"
                  value={volunteerData.email}
                  onChange={(e) => setVolunteerData({ ...volunteerData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={volunteerData.phone}
                  onChange={(e) => setVolunteerData({ ...volunteerData, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Interests*</label>
                <div className="space-y-2">
                  {[
                    "Pathshala Teaching",
                    "Temple Events",
                    "Community Outreach",
                    "Administrative Work",
                    "Event Planning",
                    "Fundraising",
                  ].map((interest) => (
                    <label key={interest} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={volunteerData.interests.includes(interest)}
                        onChange={() => toggleInterest(interest)}
                        className="rounded border-border"
                      />
                      <span className="text-sm text-foreground">{interest}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Availability</label>
                <select
                  value={volunteerData.availability}
                  onChange={(e) => setVolunteerData({ ...volunteerData, availability: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                >
                  <option value="weekdays">Weekdays</option>
                  <option value="weekends">Weekends</option>
                  <option value="flexible">Flexible</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Experience/Skills</label>
                <textarea
                  value={volunteerData.experience}
                  onChange={(e) => setVolunteerData({ ...volunteerData, experience: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground text-sm"
                  placeholder="Tell us about your skills or relevant experience"
                />
              </div>

              <div className="flex gap-3 pt-4 border-t border-border">
                <button
                  onClick={() => setShowVolunteerForm(false)}
                  className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors font-medium text-foreground"
                >
                  Cancel
                </button>
                <button
                  onClick={handleVolunteerSubmit}
                  className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
