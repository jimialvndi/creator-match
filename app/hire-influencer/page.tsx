"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { InfluencerCard } from "@/components/influencer-card"
import { AuthProvider, useAuth } from "@/lib/auth-context"
import { influencers, getMatchedInfluencers } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter, Users, Sparkles } from "lucide-react"

function HireInfluencerContent() {
  const { user, isAuthenticated } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedNiche, setSelectedNiche] = useState<string>("All")
  const [sortBy, setSortBy] = useState<string>("match")

  const niches = [
    "All",
    "Food & Beverage",
    "Fashion & Lifestyle",
    "Beauty & Skincare",
    "Technology & Gadgets",
    "Health & Wellness",
    "Business & Finance",
  ]

  const displayedInfluencers = user?.hasCompletedOnboarding ? getMatchedInfluencers(user.businessNiche) : influencers

  const filteredInfluencers = displayedInfluencers
    .filter((influencer) => {
      const matchesSearch =
        influencer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        influencer.niche.toLowerCase().includes(searchQuery.toLowerCase()) ||
        influencer.bio.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesNiche = selectedNiche === "All" || influencer.niche === selectedNiche

      return matchesSearch && matchesNiche
    })
    .sort((a, b) => {
      if (sortBy === "match" && a.matchScore && b.matchScore) {
        return b.matchScore - a.matchScore
      } else if (sortBy === "followers") {
        return Number.parseInt(b.followers.replace(/\D/g, "")) - Number.parseInt(a.followers.replace(/\D/g, ""))
      } else if (sortBy === "rating") {
        return b.rating - a.rating
      }
      return 0
    })

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Header Section */}
      <section className="bg-gradient-to-br from-primary to-indigo-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Hire Top Content Creators</h1>
            <p className="text-xl text-indigo-100 mb-8">
              Find the perfect influencer to elevate your brand and reach your target audience
            </p>

            {user?.hasCompletedOnboarding && (
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                <Sparkles className="w-5 h-5" />
                <span className="font-medium">Personalized matches based on your business profile</span>
              </div>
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
                placeholder="Search by name, niche, or expertise..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border rounded-lg bg-white"
            >
              <option value="match">Best Match</option>
              <option value="followers">Most Followers</option>
              <option value="rating">Highest Rated</option>
            </select>

            <Button variant="outline" className="gap-2 bg-transparent">
              <Filter className="w-4 h-4" />
              More Filters
            </Button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {niches.map((niche) => (
              <Button
                key={niche}
                variant={selectedNiche === niche ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedNiche(niche)}
                className={`flex-shrink-0 ${selectedNiche === niche ? "bg-primary" : ""}`}
              >
                {niche}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Influencers Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-gray-600">
              <span className="font-semibold">{filteredInfluencers.length}</span> creators found
              {selectedNiche !== "All" && <span> in {selectedNiche}</span>}
            </p>
            {user?.hasCompletedOnboarding && (
              <div className="flex items-center gap-2 text-sm text-primary">
                <Sparkles className="w-4 h-4" />
                Sorted by match score
              </div>
            )}
          </div>

          <div className="hidden md:grid md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredInfluencers.map((influencer) => (
              <InfluencerCard
                key={influencer.id}
                influencer={influencer}
                showMatchScore={user?.hasCompletedOnboarding}
              />
            ))}
          </div>

          <div className="md:hidden overflow-x-auto scrollbar-hide">
            <div className="flex gap-3 pb-4 snap-x snap-mandatory">
              {filteredInfluencers.map((influencer) => (
                <div key={influencer.id} className="flex-shrink-0 w-[45vw] snap-start">
                  <InfluencerCard influencer={influencer} showMatchScore={user?.hasCompletedOnboarding} />
                </div>
              ))}
            </div>
          </div>

          {filteredInfluencers.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No creators found matching your criteria</p>
              <p className="text-gray-400">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default function HireInfluencerPage() {
  return (
    <AuthProvider>
      <HireInfluencerContent />
    </AuthProvider>
  )
}
