"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play, TrendingUp, Users } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

interface HeroSectionProps {
  onGetStarted: () => void
}

export function HeroSection({ onGetStarted }: HeroSectionProps) {
  const { isAuthenticated } = useAuth()

  return (
    <section className="relative bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-20 pb-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                <TrendingUp className="w-4 h-4" />
                <span>Trusted by 10,000+ SMEs</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight text-balance">
                Scale Up Your Business with the{" "}
                <span className="bg-gradient-to-r from-primary to-pink bg-clip-text text-transparent">
                  Right Creator
                </span>
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed text-pretty">
                Find influencers that match your niche and learn how to create viral content. Connect with verified
                creators, access exclusive masterclasses, and grow your brand.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white text-lg px-8 h-14"
                onClick={onGetStarted}
              >
                {isAuthenticated ? "Browse Creators" : "Get Started Free"}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>

              <Button size="lg" variant="outline" className="text-lg px-8 h-14 border-2 bg-transparent">
                <Play className="mr-2 w-5 h-5" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t">
              <div>
                <div className="text-3xl font-bold text-gray-900">500+</div>
                <div className="text-sm text-gray-600">Verified Creators</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">150+</div>
                <div className="text-sm text-gray-600">Video Classes</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">98%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://placehold.co/600x700?text=Professional+content+creator+filming+high+quality+video+with+modern+equipment+in+bright+studio"
                alt="Professional content creator filming high quality video with modern equipment in bright studio"
                className="w-full h-auto"
              />

              {/* Floating Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <Users className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">1,234 SMEs matched today</div>
                    <div className="text-sm text-gray-600">Finding their perfect creators</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
