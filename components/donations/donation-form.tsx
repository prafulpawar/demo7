"use client"

import type React from "react"

import { useState } from "react"

export default function DonationForm() {
  const [selectedCategory, setSelectedCategory] = useState("dev-dravya")
  const [donationAmount, setDonationAmount] = useState("")
  const [customAmount, setCustomAmount] = useState("")
  const [donorInfo, setDonorInfo] = useState({ name: "", email: "", phone: "" })

  const presetAmounts = [50, 100, 250, 500, 1000]

  const handleDonate = (e: React.FormEvent) => {
    e.preventDefault()
    const amount = customAmount || donationAmount
    console.log("Processing donation:", {
      category: selectedCategory,
      amount,
      donor: donorInfo,
    })
  }

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-8 text-center">
          Make Your Donation
        </h2>

        <form onSubmit={handleDonate} className="bg-background rounded-lg border border-border p-8 space-y-8">
          {/* Category Selection */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-4">Select Donation Category</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { value: "dev-dravya", label: "Dev Dravya (Temple)" },
                { value: "sadharan-khata", label: "Sadharan Khata (General)" },
                { value: "jivdaya", label: "Jivdaya (Animal Welfare)" },
                { value: "pathshala", label: "Pathshala (Youth Education)" },
              ].map((option) => (
                <label key={option.value} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    value={option.value}
                    checked={selectedCategory === option.value}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-4 h-4 accent-primary"
                  />
                  <span className="text-foreground">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Amount Selection */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-4">Donation Amount (CAD)</label>
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {presetAmounts.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => {
                      setDonationAmount(amount.toString())
                      setCustomAmount("")
                    }}
                    className={`py-3 rounded-lg font-medium transition-colors ${
                      donationAmount === amount.toString()
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground hover:bg-muted/80"
                    }`}
                  >
                    ${amount}
                  </button>
                ))}
              </div>

              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Or enter custom amount</label>
                <input
                  type="number"
                  placeholder="Enter amount"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value)
                    setDonationAmount("")
                  }}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  min="1"
                />
              </div>
            </div>
          </div>

          {/* Donor Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Your Information</h3>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
              <input
                type="text"
                value={donorInfo.name}
                onChange={(e) => setDonorInfo({ ...donorInfo, name: e.target.value })}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Your name"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                <input
                  type="email"
                  value={donorInfo.email}
                  onChange={(e) => setDonorInfo({ ...donorInfo, email: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Phone (Optional)</label>
                <input
                  type="tel"
                  value={donorInfo.phone}
                  onChange={(e) => setDonorInfo({ ...donorInfo, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="+1 (416) 555-0000"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="receipt" className="w-4 h-4 accent-primary" defaultChecked />
              <label htmlFor="receipt" className="text-sm text-muted-foreground">
                Send me a tax receipt (Registered Charity #XXXX)
              </label>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors text-lg"
          >
            Donate ${customAmount || donationAmount || "0"} Now
          </button>

          <p className="text-xs text-muted-foreground text-center">
            Your donation supports our community. All donations are secure and confidential.
          </p>
        </form>
      </div>
    </section>
  )
}
