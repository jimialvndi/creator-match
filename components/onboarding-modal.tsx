"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useAuth } from "@/lib/auth-context"
import { ChevronRight, ChevronLeft, Sparkles } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface OnboardingModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onComplete: () => void
}

export function OnboardingModal({ open, onOpenChange, onComplete }: OnboardingModalProps) {
  const [step, setStep] = useState(1)
  const [businessNiche, setBusinessNiche] = useState("")
  const [targetAudience, setTargetAudience] = useState("")
  const [contentStyle, setContentStyle] = useState("")

  const { updateUserProfile } = useAuth()
  const { toast } = useToast()

  const handleComplete = () => {
    updateUserProfile({
      businessNiche,
      targetAudience,
      contentStyle,
      hasCompletedOnboarding: true,
    })

    toast({
      title: "Profile Complete! ✨",
      description: "We've found the perfect creators for your business.",
    })

    onComplete()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <DialogTitle className="text-2xl font-bold">Let's Find Your Match</DialogTitle>
          </div>
          <DialogDescription>Answer 3 quick questions to get personalized creator recommendations</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Progress Indicator */}
          <div className="flex items-center justify-center space-x-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all ${i === step ? "w-8 bg-primary" : "w-2 bg-gray-300"}`}
              />
            ))}
          </div>

          {/* Step 1: Business Niche */}
          {step === 1 && (
            <div className="space-y-4">
              <Label className="text-lg font-semibold">What's your business category?</Label>
              <RadioGroup value={businessNiche} onValueChange={setBusinessNiche}>
                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:border-primary cursor-pointer transition-colors">
                  <RadioGroupItem value="Kuliner & F&B" id="kuliner" />
                  <Label htmlFor="kuliner" className="flex-1 cursor-pointer">
                    <div className="font-medium">Kuliner & F&B</div>
                    <div className="text-sm text-muted-foreground">Restaurant, cafe, food products</div>
                  </Label>
                </div>

                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:border-primary cursor-pointer transition-colors">
                  <RadioGroupItem value="Fashion & Apparel" id="fashion" />
                  <Label htmlFor="fashion" className="flex-1 cursor-pointer">
                    <div className="font-medium">Fashion & Apparel</div>
                    <div className="text-sm text-muted-foreground">Clothing, accessories, shoes</div>
                  </Label>
                </div>

                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:border-primary cursor-pointer transition-colors">
                  <RadioGroupItem value="Kecantikan & Kesehatan" id="beauty" />
                  <Label htmlFor="beauty" className="flex-1 cursor-pointer">
                    <div className="font-medium">Kecantikan & Kesehatan</div>
                    <div className="text-sm text-muted-foreground">Beauty products, skincare, wellness</div>
                  </Label>
                </div>

                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:border-primary cursor-pointer transition-colors">
                  <RadioGroupItem value="Jasa & Consulting" id="jasa" />
                  <Label htmlFor="jasa" className="flex-1 cursor-pointer">
                    <div className="font-medium">Jasa & Consulting</div>
                    <div className="text-sm text-muted-foreground">Professional services, consulting</div>
                  </Label>
                </div>
              </RadioGroup>
            </div>
          )}

          {/* Step 2: Target Audience */}
          {step === 2 && (
            <div className="space-y-4">
              <Label className="text-lg font-semibold">Who is your target audience?</Label>
              <RadioGroup value={targetAudience} onValueChange={setTargetAudience}>
                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:border-primary cursor-pointer transition-colors">
                  <RadioGroupItem value="Gen Z (18-25)" id="genz" />
                  <Label htmlFor="genz" className="flex-1 cursor-pointer">
                    <div className="font-medium">Gen Z (18-25)</div>
                    <div className="text-sm text-muted-foreground">Young adults, students, early career</div>
                  </Label>
                </div>

                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:border-primary cursor-pointer transition-colors">
                  <RadioGroupItem value="Millennials (26-40)" id="millennials" />
                  <Label htmlFor="millennials" className="flex-1 cursor-pointer">
                    <div className="font-medium">Millennials (26-40)</div>
                    <div className="text-sm text-muted-foreground">Working professionals, families</div>
                  </Label>
                </div>

                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:border-primary cursor-pointer transition-colors">
                  <RadioGroupItem value="Gen X & Boomers (40+)" id="genx" />
                  <Label htmlFor="genx" className="flex-1 cursor-pointer">
                    <div className="font-medium">Gen X & Boomers (40+)</div>
                    <div className="text-sm text-muted-foreground">Mature audience, established careers</div>
                  </Label>
                </div>

                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:border-primary cursor-pointer transition-colors">
                  <RadioGroupItem value="All Ages" id="all" />
                  <Label htmlFor="all" className="flex-1 cursor-pointer">
                    <div className="font-medium">All Ages</div>
                    <div className="text-sm text-muted-foreground">Broad demographic appeal</div>
                  </Label>
                </div>
              </RadioGroup>
            </div>
          )}

          {/* Step 3: Content Style */}
          {step === 3 && (
            <div className="space-y-4">
              <Label className="text-lg font-semibold">What content style do you prefer?</Label>
              <RadioGroup value={contentStyle} onValueChange={setContentStyle}>
                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:border-primary cursor-pointer transition-colors">
                  <RadioGroupItem value="Professional & Educational" id="professional" />
                  <Label htmlFor="professional" className="flex-1 cursor-pointer">
                    <div className="font-medium">Professional & Educational</div>
                    <div className="text-sm text-muted-foreground">Informative, expert-led content</div>
                  </Label>
                </div>

                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:border-primary cursor-pointer transition-colors">
                  <RadioGroupItem value="Fun & Entertaining" id="fun" />
                  <Label htmlFor="fun" className="flex-1 cursor-pointer">
                    <div className="font-medium">Fun & Entertaining</div>
                    <div className="text-sm text-muted-foreground">Engaging, casual, humorous</div>
                  </Label>
                </div>

                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:border-primary cursor-pointer transition-colors">
                  <RadioGroupItem value="Lifestyle & Aspirational" id="lifestyle" />
                  <Label htmlFor="lifestyle" className="flex-1 cursor-pointer">
                    <div className="font-medium">Lifestyle & Aspirational</div>
                    <div className="text-sm text-muted-foreground">Inspirational, aesthetic-focused</div>
                  </Label>
                </div>

                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:border-primary cursor-pointer transition-colors">
                  <RadioGroupItem value="Authentic & Relatable" id="authentic" />
                  <Label htmlFor="authentic" className="flex-1 cursor-pointer">
                    <div className="font-medium">Authentic & Relatable</div>
                    <div className="text-sm text-muted-foreground">Real stories, genuine connections</div>
                  </Label>
                </div>
              </RadioGroup>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-4">
            {step > 1 ? (
              <Button type="button" variant="outline" onClick={() => setStep(step - 1)}>
                <ChevronLeft className="w-4 h-4 mr-1" />
                Back
              </Button>
            ) : (
              <div></div>
            )}

            {step < 3 ? (
              <Button
                type="button"
                onClick={() => setStep(step + 1)}
                disabled={(step === 1 && !businessNiche) || (step === 2 && !targetAudience)}
                className="bg-primary"
              >
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            ) : (
              <Button type="button" onClick={handleComplete} disabled={!contentStyle} className="bg-primary">
                Complete Setup
                <Sparkles className="w-4 h-4 ml-1" />
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
