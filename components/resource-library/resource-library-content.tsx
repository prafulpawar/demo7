"use client"

import { useState } from "react"
import { BookOpen, Video, MessageCircle, Search } from "lucide-react"

const resources = [
  {
    id: 1,
    type: "article",
    title: "The Five Great Vows of Jainism",
    description: "Understanding Mahavratas and their significance in daily life",
    author: "Dr. Vikram Chopra",
    date: "Jan 15, 2025",
  },
  {
    id: 2,
    type: "video",
    title: "Introduction to Jain Philosophy",
    description: "A comprehensive overview for beginners",
    duration: "45 minutes",
    date: "Jan 10, 2025",
  },
  {
    id: 3,
    type: "article",
    title: "Jain Diet and Vegetarianism",
    description: "Nutritious and spiritual approach to eating",
    author: "Priya Joshi",
    date: "Jan 8, 2025",
  },
  {
    id: 4,
    type: "forum",
    title: "Meditation Techniques Discussion",
    description: "Community forum for sharing meditation experiences",
    replies: 24,
    date: "Jan 20, 2025",
  },
  {
    id: 5,
    type: "video",
    title: "Ancient Jain Texts Explained",
    description: "Exploring Agamas and their wisdom",
    duration: "60 minutes",
    date: "Jan 5, 2025",
  },
  {
    id: 6,
    type: "article",
    title: "Ahimsa in Modern World",
    description: "Non-violence principle in contemporary society",
    author: "Anita Sharma",
    date: "Dec 28, 2024",
  },
]

export default function ResourceLibraryContent() {
  const [searchTerm, setSearchTerm] = useState("")
  const [activeFilter, setActiveFilter] = useState("all")

  const filteredResources = resources.filter((resource) => {
    const matchesSearch =
      resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = activeFilter === "all" || resource.type === activeFilter

    return matchesSearch && matchesFilter
  })

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Resource Library</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore articles, videos, and forums for spiritual learning and community engagement
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 text-muted-foreground" size={20} />
            <input
              type="text"
              placeholder="Search resources..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-4 mb-8 flex-wrap">
          {[
            { value: "all", label: "All Resources" },
            { value: "article", label: "Articles", icon: BookOpen },
            { value: "video", label: "Videos", icon: Video },
            { value: "forum", label: "Forums", icon: MessageCircle },
          ].map((filter) => {
            const Icon = filter.icon
            return (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`flex items-center gap-2 px-6 py-2 rounded-lg transition-colors ${
                  activeFilter === filter.value
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {Icon && <Icon size={18} />}
                {filter.label}
              </button>
            )
          })}
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {filteredResources.map((resource) => {
            let Icon = BookOpen
            let typeLabel = "Article"

            if (resource.type === "video") {
              Icon = Video
              typeLabel = "Video"
            } else if (resource.type === "forum") {
              Icon = MessageCircle
              typeLabel = "Forum"
            }

            return (
              <div
                key={resource.id}
                className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Icon className="text-primary" size={24} />
                  </div>
                  <div className="flex-1">
                    <span className="inline-block px-3 py-1 bg-primary/20 text-primary text-xs font-semibold rounded-full mb-2">
                      {typeLabel}
                    </span>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{resource.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{resource.description}</p>

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        {resource.author && `By ${resource.author}`}
                        {resource.duration && `Duration: ${resource.duration}`}
                        {resource.replies !== undefined && `${resource.replies} replies`}
                      </span>
                      <span>{resource.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {filteredResources.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No resources found. Try adjusting your search.</p>
          </div>
        )}

        {/* Call to Action */}
        <div className="bg-secondary/10 rounded-lg p-12 text-center">
          <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Can't Find What You're Looking For?</h3>
          <p className="text-muted-foreground mb-8">Submit a topic request for our resource library</p>
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
            Request Resource
          </button>
        </div>
      </div>
    </section>
  )
}
