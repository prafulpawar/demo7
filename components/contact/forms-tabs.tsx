"use client"

import { useState } from "react"
import HallRentalForm from "./forms/hall-rental-form"
import PujaRequestForm from "./forms/puja-request-form"
import MembershipForm from "./forms/membership-form"
import GeneralContactForm from "./forms/general-contact-form"

export default function FormsTabs() {
  const [activeTab, setActiveTab] = useState("contact")

  const tabs = [
    { id: "contact", label: "General Contact" },
    { id: "hall", label: "Hall Rental Request" },
    { id: "puja", label: "Private Puja Request" },
    { id: "membership", label: "Membership Application" },
  ]

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-2 mb-8 border-b border-border overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === tab.id
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-background rounded-lg border border-border p-8">
        {activeTab === "contact" && <GeneralContactForm />}
        {activeTab === "hall" && <HallRentalForm />}
        {activeTab === "puja" && <PujaRequestForm />}
        {activeTab === "membership" && <MembershipForm />}
      </div>
    </div>
  )
}
