"use client"

import type React from "react"

import { useState } from "react"

export default function PujaRequestForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    pujaType: "",
    date: "",
    reason: "",
    duration: "",
    additionalInfo: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Puja request:", formData)
    alert("Your puja request has been received. Our spiritual team will contact you soon.")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 rounded-lg p-4 text-sm text-muted-foreground">
        <p className="font-medium text-foreground mb-2">Common Puja Types</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Aarti - Ritual worship with light</li>
          <li>Snatra Puja - Ceremonial bathing of deity</li>
          <li>Abhisheka - Anointing ceremony</li>
          <li>Shanti Puja - Peace ritual</li>
          <li>Personal blessing ceremony</li>
        </ul>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Your name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="your@email.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Phone Number *</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="+1 (416) 555-0000"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Preferred Date *</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Type of Puja *</label>
        <select
          name="pujaType"
          value={formData.pujaType}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="">Select puja type</option>
          <option value="aarti">Aarti</option>
          <option value="snatra">Snatra Puja</option>
          <option value="abhisheka">Abhisheka</option>
          <option value="shanti">Shanti Puja</option>
          <option value="blessing">Personal Blessing</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Reason for Puja</label>
        <input
          type="text"
          name="reason"
          value={formData.reason}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="e.g., Spiritual blessing, Life milestone, Personal intention"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Expected Duration</label>
        <select
          name="duration"
          value={formData.duration}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="">Select duration</option>
          <option value="30">30 minutes</option>
          <option value="60">1 hour</option>
          <option value="90">1.5 hours</option>
          <option value="120">2 hours</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Additional Information</label>
        <textarea
          name="additionalInfo"
          value={formData.additionalInfo}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          placeholder="Any special requests or important details for the spiritual guide?"
        />
      </div>

      <button
        type="submit"
        className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
      >
        Request Puja Ceremony
      </button>
    </form>
  )
}
