"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AuthModal } from "@/components/auth-modal"
import { OnboardingModal } from "@/components/onboarding-modal"
import { InfluencerCard } from "@/components/influencer-card"
import { VideoClassCard } from "@/components/video-class-card"
import { AuthProvider, useAuth } from "@/lib/auth-context"
import { influencers, videoClasses, getMatchedInfluencers } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { ChevronRight, TrendingUp, BookOpen, Users } from "lucide-react"
import Link from "next/link"

function HomePageContent() {
  const { user, isAuthenticated } = useAuth()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [displayedInfluencers, setDisplayedInfluencers] = useState(influencers.slice(0, 3))

  useEffect(() => {
    if (user?.hasCompletedOnboarding && user?.businessNiche) {
      const matched = getMatchedInfluencers(user.businessNiche).slice(0, 3)
      setDisplayedInfluencers(matched)
    } else {
      setDisplayedInfluencers(influencers.slice(0, 3))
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

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <HeroSection onGetStarted={handleGetStarted} />

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Untan Creator Hub?</h2>
            <p className="text-lg text-gray-600">Everything you need to grow your business with content creators</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border hover:shadow-lg transition-shadow">
              <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">AI-Powered Matching</h3>
              <p className="text-gray-600">
                Get personalized creator recommendations based on your business niche and target audience
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border hover:shadow-lg transition-shadow">
              <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Verified Creators</h3>
              <p className="text-gray-600">
                All creators are verified with proven track records and authentic engagement rates
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border hover:shadow-lg transition-shadow">
              <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Learn & Grow</h3>
              <p className="text-gray-600">
                Access exclusive masterclasses and learn content creation from industry experts
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hire Influencer Section */}
      <section id="influencers" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                {user?.hasCompletedOnboarding ? "Recommended Creators For You" : "Featured Creators"}
              </h2>
              {user?.hasCompletedOnboarding && user?.businessNiche && (
                <p className="text-gray-600 flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  Based on your profile: <span className="font-semibold text-primary">{user.businessNiche}</span>
                </p>
              )}
              {!isAuthenticated && <p className="text-gray-600">Discover top content creators to elevate your brand</p>}
            </div>
            <Link href="/hire-influencer">
              <Button variant="ghost" className="text-primary hover:text-primary/80">
                View All
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          {/* Unified horizontal scroll layout */}
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex gap-3 pb-4 snap-x snap-mandatory">
              {displayedInfluencers.map((influencer) => (
                <div key={influencer.id} className="flex-shrink-0 w-[20vw] snap-start">
                  <InfluencerCard influencer={influencer} showMatchScore={user?.hasCompletedOnboarding} />
                </div>
              ))}
            </div>
          </div>

          {(!isAuthenticated || !user?.hasCompletedOnboarding) && (
            <div className="mt-8 bg-gradient-to-r from-primary/10 to-pink/10 border-2 border-primary/20 rounded-xl p-8 text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Unlock Personalized Matches</h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                {!isAuthenticated
                  ? "Login and complete a quick profile to see creators perfectly matched to your business niche"
                  : "Complete your profile to unlock personalized creator recommendations with AI-powered matching"}
              </p>
              <Button onClick={handleGetStarted} size="lg" className="bg-primary hover:bg-primary/90">
                {!isAuthenticated ? "Get Started Free" : "Complete Profile"}
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Learning Center Section */}
      <section id="classes" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Learning Center</h2>
              <p className="text-gray-600">Master content creation with expert-led video courses</p>
            </div>
            <Link href="/classes">
              <Button variant="ghost" className="text-primary hover:text-primary/80">
                Browse All Classes
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="hidden md:grid md:grid-cols-4 lg:grid-cols-5 gap-4">
            {videoClasses.slice(0, 5).map((videoClass) => (
              <VideoClassCard key={videoClass.id} videoClass={videoClass} />
            ))}
          </div>

          <div className="md:hidden overflow-x-auto scrollbar-hide">
            <div className="flex gap-3 pb-4 snap-x snap-mandatory">
              {videoClasses.slice(0, 5).map((videoClass) => (
                <div key={videoClass.id} className="flex-shrink-0 w-[45vw] snap-start">
                  <VideoClassCard videoClass={videoClass} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Scale Your Business?</h2>
          <p className="text-xl mb-8 text-indigo-100">Join 10,000+ SMEs already growing with Untan Creator Hub</p>
          <Button
            size="lg"
            onClick={handleGetStarted}
            className="bg-white text-primary hover:bg-gray-100 text-lg px-10 h-14"
          >
            Start Matching Today
            <ChevronRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-primary rounded-lg p-2">
                  <span className="text-white font-bold text-lg">UCH</span>
                </div>
                <span className="text-xl font-bold text-white">Untan Creator Hub</span>
              </div>
              <p className="text-sm">Connecting SMEs with professional content creators for business growth</p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/hire-influencers" className="hover:text-white">
                    Find Creators
                  </Link>
                </li>
                <li>
                  <Link href="/classes" className="hover:text-white">
                    Video Classes
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Pricing
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Careers
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Terms & Privacy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            © 2025 Untan Creator Hub. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AuthModal open={showAuthModal} onOpenChange={setShowAuthModal} onSuccess={handleAuthSuccess} />

      <OnboardingModal open={showOnboarding} onOpenChange={setShowOnboarding} onComplete={handleOnboardingComplete} />
    </div>
  )
}

export default function HomePage() {
  return (
    <AuthProvider>
      <HomePageContent />
    </AuthProvider>
  )
}
