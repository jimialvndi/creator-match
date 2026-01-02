"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { VideoClassCard } from "@/components/video-class-card"
import { AuthProvider, useAuth } from "@/lib/auth-context"
import { videoClasses } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter, BookOpen, Crown } from "lucide-react"
import { SubscriptionModal } from "@/components/subscription-modal"
import { AuthModal } from "@/components/auth-modal"

function ClassesContent() {
  const { user, isAuthenticated } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)

  const categories = [
    "All",
    "Social Media Marketing",
    "Content Creation",
    "Personal Branding",
    "Video Production",
    "Content Strategy",
    "Business Strategy",
  ]

  const filteredClasses = videoClasses.filter((videoClass) => {
    const matchesSearch =
      videoClass.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      videoClass.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      videoClass.category.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = selectedCategory === "All" || videoClass.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const handleUpgradeClick = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true)
    } else {
      setShowSubscriptionModal(true)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Header Section */}
      <section className="bg-gradient-to-br from-primary to-indigo-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Learning Center</h1>
            <p className="text-xl text-indigo-100 mb-8">
              Master content creation with expert-led video courses and grow your business
            </p>

            {user?.isMember ? (
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                <BookOpen className="w-5 h-5" />
                <span className="font-medium">Member Access - All Courses Unlocked</span>
              </div>
            ) : (
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100" onClick={handleUpgradeClick}>
                <Crown className="w-5 h-5 mr-2" />
                Upgrade to Member
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Search and Filter Bar */}
      <section className="sticky top-16 z-40 bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="search"
                placeholder="Search courses by title, instructor, or category..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" className="gap-2 bg-transparent">
              <Filter className="w-4 h-4" />
              Filters
            </Button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={`flex-shrink-0 ${selectedCategory === category ? "bg-primary" : ""}`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Classes Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <p className="text-gray-600">
              Showing <span className="font-semibold">{filteredClasses.length}</span> courses
              {selectedCategory !== "All" && <span> in {selectedCategory}</span>}
            </p>
          </div>

          <div className="hidden md:grid md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {filteredClasses.map((videoClass) => (
              <VideoClassCard key={videoClass.id} videoClass={videoClass} />
            ))}
          </div>

          <div className="md:hidden overflow-x-auto scrollbar-hide">
            <div className="flex gap-3 pb-4 snap-x snap-mandatory">
              {filteredClasses.map((videoClass) => (
                <div key={videoClass.id} className="flex-shrink-0 w-[45vw] snap-start">
                  <VideoClassCard videoClass={videoClass} />
                </div>
              ))}
            </div>
          </div>

          {filteredClasses.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No courses found matching your criteria</p>
            </div>
          )}
        </div>
      </section>

      <AuthModal
        open={showAuthModal}
        onOpenChange={setShowAuthModal}
        onSuccess={() => {
          setShowAuthModal(false)
          setShowSubscriptionModal(true)
        }}
      />
      <SubscriptionModal open={showSubscriptionModal} onOpenChange={setShowSubscriptionModal} />
    </div>
  )
}

export default function ClassesPage() {
  return (
    <AuthProvider>
      <ClassesContent />
    </AuthProvider>
  )
}
