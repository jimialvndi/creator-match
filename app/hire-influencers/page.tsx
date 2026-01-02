"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { InfluencerCard } from "@/components/influencer-card"
import { AuthModal } from "@/components/auth-modal"
import { OnboardingModal } from "@/components/onboarding-modal"
import { AuthProvider, useAuth } from "@/lib/auth-context"
import { getMatchedInfluencers } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Award, Users, Filter, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

function HireInfluencersContent() {
  const { user, isAuthenticated } = useAuth()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [matchedInfluencers, setMatchedInfluencers] = useState(getMatchedInfluencers())
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    if (user?.hasCompletedOnboarding) {
      setMatchedInfluencers(getMatchedInfluencers(user.businessNiche))
    }
  }, [user])

  const handleGetStarted = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true)
    } else if (!user?.hasCompletedOnboarding) {
      setShowOnboarding(true)
    }
  }

  const handleAuthSuccess = () => {
    setShowAuthModal(false)
    setShowOnboarding(true)
  }

  const handleOnboardingComplete = () => {
    setShowOnboarding(false)
  }

  const showBlurred = !isAuthenticated || !user?.hasCompletedOnboarding

  const filteredInfluencers = matchedInfluencers.filter(
    (influencer) =>
      influencer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      influencer.niche.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Header Section */}
      <section className="bg-gradient-to-br from-primary to-indigo-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Hire Top Content Creators</h1>
            <p className="text-xl text-indigo-100 mb-8">
              {user?.hasCompletedOnboarding
                ? "Personalized recommendations based on your business profile"
                : "Connect with verified influencers to grow your business"}
            </p>

            {user?.hasCompletedOnboarding && (
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                <Award className="w-5 h-5" />
                <span className="font-medium">
                  Matched for: <span className="font-bold">{user.businessNiche}</span>
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Search and Filter Bar */}
      <section className="sticky top-16 z-40 bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="search"
                placeholder="Search by name or niche..."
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
        </div>
      </section>

      {/* Influencers List */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`space-y-4 ${showBlurred ? "relative" : ""}`}>
            {filteredInfluencers.map((influencer) => (
              <InfluencerCard
                key={influencer.id}
                influencer={influencer}
                showMatchScore={user?.hasCompletedOnboarding}
              />
            ))}

            {filteredInfluencers.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No creators found matching your search</p>
              </div>
            )}

            {/* Blur Overlay for Non-Authenticated Users */}
            {showBlurred && (
              <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center rounded-xl">
                <div className="bg-white p-8 rounded-xl shadow-2xl border-2 border-primary text-center max-w-md">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Unlock Personalized Matches</h3>
                  <p className="text-gray-600 mb-6">
                    {!isAuthenticated
                      ? "Login and complete a quick profile to see creators perfectly matched to your business"
                      : "Complete your profile to unlock personalized creator recommendations"}
                  </p>
                  <Button onClick={handleGetStarted} size="lg" className="bg-primary hover:bg-primary/90 w-full">
                    {!isAuthenticated ? "Get Started Free" : "Complete Profile"}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Modals */}
      <AuthModal open={showAuthModal} onOpenChange={setShowAuthModal} onSuccess={handleAuthSuccess} />
      <OnboardingModal open={showOnboarding} onOpenChange={setShowOnboarding} onComplete={handleOnboardingComplete} />
    </div>
  )
}

export default function HireInfluencersPage() {
  return (
    <AuthProvider>
      <HireInfluencersContent />
    </AuthProvider>
  )
}
