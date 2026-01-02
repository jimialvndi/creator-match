"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Crown, Sparkles, Video, Users, TrendingUp } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"

interface SubscriptionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SubscriptionModal({ open, onOpenChange }: SubscriptionModalProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const { updateUserProfile } = useAuth()
  const { toast } = useToast()

  const handleSubscribe = async () => {
    setIsProcessing(true)

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    updateUserProfile({ isMember: true })

    toast({
      title: "Welcome to Untan Creator Hub Premium!",
      description: "You now have unlimited access to all video classes and advanced features.",
    })

    setIsProcessing(false)
    onOpenChange(false)
  }

  const benefits = [
    {
      icon: Video,
      title: "Unlimited Video Access",
      description: "Watch all premium courses and masterclasses",
    },
    {
      icon: Users,
      title: "Advanced Matching",
      description: "Get higher priority in creator recommendations",
    },
    {
      icon: TrendingUp,
      title: "Analytics Dashboard",
      description: "Track your collaborations and ROI",
    },
    {
      icon: Sparkles,
      title: "Exclusive Content",
      description: "Early access to new creators and courses",
    },
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Crown className="w-7 h-7 text-yellow-500" />
            Upgrade to Premium
          </DialogTitle>
          <DialogDescription>Unlock unlimited access to all features and grow your business faster</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Pricing Card */}
          <div className="bg-gradient-to-br from-primary to-indigo-700 text-white rounded-xl p-6 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16"></div>

            <div className="relative z-10">
              <Badge className="bg-yellow-400 text-yellow-900 mb-3">Limited Time Offer - 30% OFF</Badge>
              <div className="mb-2">
                <span className="text-4xl font-bold">Rp 149.000</span>
                <span className="text-lg text-indigo-200 ml-2">/year</span>
              </div>
              <div className="text-indigo-200 line-through text-base mb-3">Rp 213.000</div>
              <p className="text-sm text-indigo-100">That's only Rp 12.416 per month - less than a cup of coffee!</p>
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-2 gap-3">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="bg-primary/10 w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-sm mb-1">{benefit.title}</div>
                  <div className="text-xs text-gray-600">{benefit.description}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Features List */}
          <div className="border rounded-lg p-4 space-y-2">
            <h3 className="font-bold text-sm mb-3">Everything included:</h3>
            {[
              "Access to 100+ premium video courses",
              "Personalized creator matching algorithm",
              "Priority customer support",
              "Monthly exclusive webinars with top creators",
              "Downloadable resources and templates",
              "Cancel anytime - No hidden fees",
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                <span className="text-xs">{feature}</span>
              </div>
            ))}
          </div>

          {/* Payment Methods */}
          <div>
            <div className="text-xs text-gray-600 mb-2">Secure payment powered by:</div>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="text-xs">
                Bank Transfer
              </Badge>
              <Badge variant="outline" className="text-xs">
                GoPay
              </Badge>
              <Badge variant="outline" className="text-xs">
                OVO
              </Badge>
              <Badge variant="outline" className="text-xs">
                Credit Card
              </Badge>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1" disabled={isProcessing}>
              Maybe Later
            </Button>
            <Button onClick={handleSubscribe} className="flex-1 bg-primary hover:bg-primary/90" disabled={isProcessing}>
              {isProcessing ? "Processing..." : "Subscribe Now"}
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="text-center text-xs text-gray-500">
            <p>Trusted by 10,000+ SMEs across Indonesia</p>
            <p className="mt-1">30-day money-back guarantee</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
