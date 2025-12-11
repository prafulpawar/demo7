"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { useState, useMemo } from "react"
import { Search, BookOpen, Video, MessageCircle, Download, Heart } from "lucide-react"

const resources = [
  {
    id: 1,
    title: "Introduction to Jainism",
    category: "article",
    type: "Article",
    author: "Dr. Doshi",
    description: "Comprehensive introduction to Jain philosophy and its core principles",
    content:
      "Jainism is an ancient Indian religion that emphasizes non-violence, non-attachment, and spiritual liberation...",
    readTime: "12 min read",
    date: "2024-01-15",
    likes: 145,
  },
  {
    id: 2,
    title: "24 Tirthankaras Explained",
    category: "article",
    type: "Article",
    author: "Sneha Namdhari",
    description: "Deep dive into the lives and teachings of all 24 Tirthankaras",
    content:
      "The 24 Tirthankaras are the enlightened souls who have attained Kevaljnan (omniscience) and shown the path to liberation...",
    readTime: "18 min read",
    date: "2024-01-20",
    likes: 203,
  },
  {
    id: 3,
    title: "The Five Great Vows",
    category: "article",
    type: "Article",
    author: "Rajesh Modi",
    description: "Understanding Ahimsa, Satya, Asteya, Brahmacharya, and Aparigraha",
    content: "The Mahavratas (five great vows) are the foundation of Jain ethics and spiritual practice...",
    readTime: "15 min read",
    date: "2024-01-25",
    likes: 178,
  },
  {
    id: 4,
    title: "Paryushan Parva: A Spiritual Journey",
    category: "article",
    type: "Article",
    author: "Harshita Sethiya",
    description: "Guide to observing the most important Jain festival",
    content:
      "Paryushan is an eight-day festival of introspection, fasting, and spiritual renewal observed in August-September...",
    readTime: "10 min read",
    date: "2024-02-01",
    likes: 234,
  },
  {
    id: 5,
    title: "Meditation Techniques for Spiritual Growth",
    category: "video",
    type: "Video",
    author: "Spiritual Teacher",
    description: "Learn traditional Jain meditation methods for inner peace",
    content: "This video demonstrates step-by-step meditation techniques used in Jain practice",
    duration: "22:45",
    date: "2024-02-05",
    likes: 312,
  },
  {
    id: 6,
    title: "Lord Mahavira's Life and Teachings",
    category: "video",
    type: "Video",
    author: "Documentary Team",
    description: "Documentary about the 24th Tirthankara and his enlightenment",
    content: "A comprehensive documentary on the life of Lord Mahavira and his philosophy of non-violence",
    duration: "45:30",
    date: "2024-02-08",
    likes: 456,
  },
  {
    id: 7,
    title: "Jain Philosophy Discussion Forum",
    category: "forum",
    type: "Forum",
    author: "Community",
    description: "Active discussion on philosophical concepts and spiritual experiences",
    content: "Join discussions with other community members about Jain teachings",
    threads: "234 active threads",
    date: "2024-02-10",
    likes: 189,
  },
  {
    id: 8,
    title: "Vegetarian Living & Jain Lifestyle",
    category: "article",
    type: "Article",
    author: "Nutrition Expert",
    description: "Practical guide to vegetarian cooking and sustainable living",
    content:
      "Jainism promotes a vegetarian lifestyle that respects all living beings. Here are practical tips for healthy vegetarian living...",
    readTime: "14 min read",
    date: "2024-02-12",
    likes: 267,
  },
  {
    id: 9,
    title: "Jain Mantras & Sacred Chants",
    category: "video",
    type: "Video",
    author: "Spiritual Guide",
    description: "Learn authentic Jain mantras and their spiritual significance",
    content: "Tutorial on reciting sacred Jain mantras with proper pronunciation",
    duration: "18:20",
    date: "2024-02-15",
    likes: 198,
  },
  {
    id: 10,
    title: "Karma & Destiny in Jainism",
    category: "article",
    type: "Article",
    author: "Philosophy Scholar",
    description: "Exploring the concept of karma and soul purification",
    content:
      "In Jainism, karma is not just about action but about the particles that attach to the soul through actions...",
    readTime: "16 min read",
    date: "2024-02-18",
    likes: 287,
  },
]

export default function ResourceLibraryPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedResource, setSelectedResource] = useState(null)
  const [likedResources, setLikedResources] = useState<number[]>([])

  const categories = ["all", "article", "video", "forum"]

  const filteredResources = useMemo(() => {
    return resources.filter((resource) => {
      const matchesSearch =
        resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        resource.author.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCategory = selectedCategory === "all" || resource.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [searchTerm, selectedCategory])

  const toggleLike = (id: number) => {
    setLikedResources((prev) => (prev.includes(id) ? prev.filter((lid) => lid !== id) : [...prev, id]))
  }

  const categoryLabels = {
    all: "All Resources",
    article: "Articles",
    video: "Videos",
    forum: "Forums",
  }

  const categoryIcons = {
    article: <BookOpen className="w-4 h-4" />,
    video: <Video className="w-4 h-4" />,
    forum: <MessageCircle className="w-4 h-4" />,
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Header */}
      <section className="py-12 bg-gradient-to-b from-primary/10 to-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-3">Religious Resource Library</h1>
          <p className="text-lg text-muted-foreground">
            Articles, videos, forums, and learning materials for spiritual growth
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-3 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-8 flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {categoryLabels[cat]}
              </button>
            ))}
          </div>

          {/* Results Count */}
          <div className="mb-6 text-sm text-muted-foreground">
            Found {filteredResources.length} resource{filteredResources.length !== 1 ? "s" : ""}
          </div>

          {/* Resources Grid */}
          {filteredResources.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource) => (
                <div
                  key={resource.id}
                  className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all hover:scale-105 cursor-pointer"
                  onClick={() => setSelectedResource(resource)}
                >
                  {/* Type Badge */}
                  <div className="bg-gradient-to-r from-primary/20 to-secondary/20 px-4 pt-4 flex justify-between items-start">
                    <div className="flex items-center gap-2 bg-primary/20 px-3 py-1 rounded-full">
                      {categoryIcons[resource.category]}
                      <span className="text-xs font-semibold text-primary">{resource.type}</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleLike(resource.id)
                      }}
                      className="p-1"
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          likedResources.includes(resource.id) ? "fill-red-500 text-red-500" : "text-muted-foreground"
                        }`}
                      />
                    </button>
                  </div>

                  <div className="p-4">
                    <h3 className="font-serif font-bold text-lg text-foreground mb-2 line-clamp-2">{resource.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{resource.description}</p>

                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                      <span className="font-medium">{resource.author}</span>
                      <span>{resource.readTime || resource.duration || resource.threads}</span>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-center gap-1 text-sm">
                        <Heart className="w-4 h-4" />
                        <span>{likedResources.includes(resource.id) ? resource.likes + 1 : resource.likes}</span>
                      </div>
                      <button className="text-primary font-medium text-sm hover:underline">View</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No Resources Found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </section>

      {/* Resource Detail Modal */}
      {selectedResource && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-background rounded-lg max-w-2xl w-full my-8 border border-border shadow-2xl">
            {/* Header */}
            <div className="bg-gradient-to-r from-primary/20 to-secondary/20 p-6 border-b border-border flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  {categoryIcons[selectedResource.category]}
                  <span className="text-sm font-semibold text-primary">{selectedResource.type}</span>
                </div>
                <h2 className="text-2xl font-serif font-bold text-foreground">{selectedResource.title}</h2>
              </div>
              <button
                onClick={() => setSelectedResource(null)}
                className="text-2xl text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              <p className="text-muted-foreground mb-4">{selectedResource.description}</p>

              <div className="space-y-4 mb-6 text-sm text-muted-foreground">
                <div>
                  <span className="font-semibold text-foreground">Author:</span> {selectedResource.author}
                </div>
                <div>
                  <span className="font-semibold text-foreground">Date:</span> {selectedResource.date}
                </div>
              </div>

              <div className="bg-muted rounded-lg p-6 mb-6">
                <p className="text-foreground leading-relaxed">{selectedResource.content}</p>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-border">
                <button
                  onClick={() => toggleLike(selectedResource.id)}
                  className="flex items-center gap-2 px-4 py-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      likedResources.includes(selectedResource.id)
                        ? "fill-red-500 text-red-500"
                        : "text-muted-foreground"
                    }`}
                  />
                  <span>
                    {likedResources.includes(selectedResource.id) ? selectedResource.likes + 1 : selectedResource.likes}
                  </span>
                </button>

                <div className="flex gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium">
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                  <button
                    onClick={() => setSelectedResource(null)}
                    className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors font-medium"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  )
}
