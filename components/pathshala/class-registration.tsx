"use client"

import { useState, useEffect } from "react"
import { Calendar, Clock, Users, CheckCircle } from "lucide-react"

const classes = [
  {
    id: 1,
    level: "Level 1",
    ageGroup: "Ages 5-7",
    time: "10:00 AM - 11:00 AM",
    day: "Sunday",
    teacher: "Praful Jain",
    capacity: 25,
    enrolled: 22,
    location: "Main Hall",
    curriculum: "Basic Jain principles, storytelling, and values",
  },
  {
    id: 2,
    level: "Level 2",
    ageGroup: "Ages 8-10",
    time: "11:15 AM - 12:15 PM",
    day: "Sunday",
    teacher: "Sneha Namdhari",
    capacity: 20,
    enrolled: 18,
    location: "Room A",
    curriculum: "Jain philosophy, Tirthankaras, and rituals",
  },
  {
    id: 3,
    level: "Level 3",
    ageGroup: "Ages 11-13",
    time: "12:30 PM - 1:30 PM",
    day: "Sunday",
    teacher: "Dr. Rajesh Modi",
    capacity: 18,
    enrolled: 16,
    location: "Room B",
    curriculum: "Advanced texts, meditation, and discipline",
  },
  {
    id: 4,
    level: "Level 4",
    ageGroup: "Ages 14-18",
    time: "1:45 PM - 3:00 PM",
    day: "Sunday",
    teacher: "Harshita Sethiya",
    capacity: 15,
    enrolled: 14,
    location: "Library",
    curriculum: "Spiritual leadership, community service, and ethics",
  },
]

interface Registration {
  childName: string
  dob: string
  email: string
  phone: string
  parentName: string
  classId: number
}

export default function ClassRegistration() {
  const [selectedClass, setSelectedClass] = useState<number | null>(null)
  const [registrations, setRegistrations] = useState<Registration[]>([])
  const [successMessage, setSuccessMessage] = useState("")
  const [formData, setFormData] = useState({
    childName: "",
    dob: "",
    email: "",
    phone: "",
    parentName: "",
  })

  useEffect(() => {
    const saved = localStorage.getItem("pathshalaRegistrations")
    if (saved) {
      setRegistrations(JSON.parse(saved))
    }
  }, [])

  const saveRegistration = () => {
    if (!formData.childName || !formData.dob || !formData.email || !selectedClass) {
      alert("Please fill in all required fields")
      return
    }

    const newRegistration = {
      ...formData,
      classId: selectedClass,
    }

    const updatedRegistrations = [...registrations, newRegistration]
    setRegistrations(updatedRegistrations)
    localStorage.setItem("pathshalaRegistrations", JSON.stringify(updatedRegistrations))

    setSuccessMessage(`${formData.childName} has been registered successfully!`)
    setTimeout(() => {
      setSelectedClass(null)
      setFormData({ childName: "", dob: "", email: "", phone: "", parentName: "" })
      setSuccessMessage("")
    }, 2000)
  }

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-8">
          Sunday Classes & Registration
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {classes.map((cls) => {
            const isRegistered = registrations.some((r) => r.classId === cls.id)
            return (
              <div
                key={cls.id}
                className={`bg-background rounded-lg border-2 transition-all ${
                  isRegistered ? "border-green-500 shadow-lg" : "border-border hover:shadow-md"
                } p-6`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-serif font-bold text-foreground">{cls.level}</h3>
                    <p className="text-sm text-muted-foreground">{cls.ageGroup}</p>
                    <p className="text-xs text-muted-foreground mt-1">Taught by {cls.teacher}</p>
                  </div>
                  {isRegistered && <CheckCircle className="w-6 h-6 text-green-500" />}
                </div>

                <p className="text-sm text-muted-foreground mb-4 italic">{cls.curriculum}</p>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar size={16} />
                    <span>{cls.day}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock size={16} />
                    <span>{cls.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users size={16} />
                    <span>
                      {cls.location} • {cls.enrolled}/{cls.capacity} Enrolled
                    </span>
                  </div>
                </div>

                <div className="w-full bg-muted rounded-full h-2 mb-4">
                  <div
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{ width: `${(cls.enrolled / cls.capacity) * 100}%` }}
                  />
                </div>

                <button
                  onClick={() => setSelectedClass(cls.id)}
                  disabled={isRegistered}
                  className={`w-full py-2 rounded-lg font-medium transition-all ${
                    isRegistered
                      ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 cursor-default"
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  }`}
                >
                  {isRegistered ? "Registered" : "Register Now"}
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {selectedClass && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-background rounded-lg max-w-md w-full p-6 border border-border shadow-lg">
            <h3 className="text-xl font-serif font-bold mb-1">Class Registration</h3>
            <p className="text-sm text-muted-foreground mb-4">{classes.find((c) => c.id === selectedClass)?.level}</p>

            {successMessage && (
              <div className="mb-4 p-3 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-lg text-sm">
                {successMessage}
              </div>
            )}

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Child's Name*</label>
                <input
                  type="text"
                  value={formData.childName}
                  onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Date of Birth*</label>
                <input
                  type="date"
                  value={formData.dob}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Parent's Name</label>
                <input
                  type="text"
                  value={formData.parentName}
                  onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Email*</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedClass(null)}
                  className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={saveRegistration}
                  className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
                >
                  Register
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  )
}
