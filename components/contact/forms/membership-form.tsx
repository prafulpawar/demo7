"use client"

import type React from "react"

import { useState } from "react"

export default function MembershipForm() {
  const [formData, setFormData] = useState({
    familyName: "",
    headOfFamily: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    familyMembers: "",
    membershipType: "family",
    comments: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Membership application:", formData)
    alert("Thank you for your membership application! We will be in touch soon.")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4 text-sm text-muted-foreground">
        <p className="font-medium text-foreground mb-2">Membership Benefits</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Access to all community events and spiritual programs</li>
          <li>Voting rights in community decisions</li>
          <li>Discounts on facility rentals and events</li>
          <li>Youth Pathshala enrollment and educational resources</li>
          <li>Community newsletter and updates</li>
        </ul>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Family Name *</label>
          <input
            type="text"
            name="familyName"
            value={formData.familyName}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Family surname"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Head of Family *</label>
          <input
            type="text"
            name="headOfFamily"
            value={formData.headOfFamily}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Primary contact name"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Street Address *</label>
        <input
          type="text"
          name="address"
          value={formData.address}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Street address"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">City *</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="City"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Postal Code *</label>
          <input
            type="text"
            name="postalCode"
            value={formData.postalCode}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Postal code"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Number of Family Members *</label>
        <select
          name="familyMembers"
          value={formData.familyMembers}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="">Select family size</option>
          <option value="1">1 person</option>
          <option value="2">2 people</option>
          <option value="3">3 people</option>
          <option value="4">4 people</option>
          <option value="5">5+ people</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Membership Type *</label>
        <select
          name="membershipType"
          value={formData.membershipType}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="family">Family Membership</option>
          <option value="individual">Individual Membership</option>
          <option value="senior">Senior Membership</option>
          <option value="student">Student Membership</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Additional Comments</label>
        <textarea
          name="comments"
          value={formData.comments}
          onChange={handleChange}
          rows={3}
          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          placeholder="Tell us about your family and connection to Jain community..."
        />
      </div>

      <div className="flex items-start gap-3">
        <input type="checkbox" id="terms" required className="w-4 h-4 mt-1 accent-primary" />
        <label htmlFor="terms" className="text-sm text-muted-foreground">
          I agree to follow the community's code of conduct and Jain values of Ahimsa, Satya, and Asteya
        </label>
      </div>

      <button
        type="submit"
        className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
      >
        Submit Membership Application
      </button>
    </form>
  )
}
