"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Send, CheckCircle, Clock, DollarSign } from "lucide-react"
import type { Influencer } from "@/lib/data"
import { useToast } from "@/hooks/use-toast"

interface ChatModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  influencer: Influencer
}

export function ChatModal({ open, onOpenChange, influencer }: ChatModalProps) {
  const [step, setStep] = useState<"chat" | "payment">("chat")
  const [message, setMessage] = useState("")
  const [projectDetails, setProjectDetails] = useState({
    type: "",
    budget: "",
    timeline: "",
  })
  const { toast } = useToast()

  const handleSendMessage = () => {
    if (!message.trim()) return

    toast({
      title: "Message Sent",
      description: `Your message has been sent to ${influencer.name}. They will respond within 24 hours.`,
    })

    setMessage("")
    setStep("payment")
  }

  const handlePayment = () => {
    toast({
      title: "Payment Processing",
      description: "Redirecting to payment gateway...",
    })

    setTimeout(() => {
      toast({
        title: "Booking Confirmed!",
        description: `Your project with ${influencer.name} has been booked. Check your email for details.`,
      })
      onOpenChange(false)
      setStep("chat")
      setProjectDetails({ type: "", budget: "", timeline: "" })
    }, 2000)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <img
              src={influencer.avatar || "/placeholder.svg"}
              alt={influencer.name}
              className="w-12 h-12 rounded-full"
            />
            <div>
              <div className="text-xl font-bold">{influencer.name}</div>
              <div className="text-sm text-gray-500 font-normal">{influencer.niche}</div>
            </div>
          </DialogTitle>
          <DialogDescription>Discuss your project requirements and book this creator</DialogDescription>
        </DialogHeader>

        {step === "chat" && (
          <div className="space-y-6">
            {/* Rate Card */}
            <div className="bg-gradient-to-br from-primary/5 to-pink/5 border border-primary/20 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold">Rate Card</h3>
                </div>
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  Starting Price
                </Badge>
              </div>
              <div className="text-3xl font-bold text-primary mb-2">{influencer.priceStart}</div>
              <p className="text-sm text-gray-600">
                Final pricing depends on project scope, deliverables, and timeline. Booking fee: 30% of total.
              </p>
            </div>

            {/* Project Details Form */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="project-type">Project Type</Label>
                <Input
                  id="project-type"
                  placeholder="e.g., Product Review, Brand Ambassador, Social Media Campaign"
                  value={projectDetails.type}
                  onChange={(e) => setProjectDetails({ ...projectDetails, type: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="budget">Your Budget</Label>
                  <Input
                    id="budget"
                    placeholder="Rp 2.000.000"
                    value={projectDetails.budget}
                    onChange={(e) => setProjectDetails({ ...projectDetails, budget: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="timeline">Timeline</Label>
                  <Input
                    id="timeline"
                    placeholder="e.g., 2 weeks"
                    value={projectDetails.timeline}
                    onChange={(e) => setProjectDetails({ ...projectDetails, timeline: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="message">Message to Creator</Label>
                <Textarea
                  id="message"
                  placeholder="Describe your project, goals, and what you expect from this collaboration..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={5}
                  className="resize-none"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={handleSendMessage}
                className="flex-1 bg-pink hover:bg-pink/90"
                disabled={!message.trim()}
              >
                <Send className="w-4 h-4 mr-2" />
                Send Message & Continue
              </Button>
            </div>

            {/* Info Note */}
            <div className="flex items-start gap-3 bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
              <Clock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-blue-900 mb-1">Response Time</div>
                <div className="text-blue-700">
                  {influencer.name} typically responds within 24 hours. You'll receive a quote based on your project
                  details.
                </div>
              </div>
            </div>
          </div>
        )}

        {step === "payment" && (
          <div className="space-y-6">
            {/* Success Message */}
            <div className="text-center py-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Message Sent Successfully!</h3>
              <p className="text-gray-600">
                {influencer.name} has received your inquiry. To secure your booking, pay the booking fee.
              </p>
            </div>

            {/* Payment Summary */}
            <div className="bg-gray-50 border rounded-lg p-6 space-y-4">
              <h3 className="font-bold text-lg">Payment Summary</h3>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Estimated Project Cost</span>
                  <span className="font-semibold">{projectDetails.budget || influencer.priceStart}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Booking Fee (30%)</span>
                  <span>
                    Rp{" "}
                    {Math.floor(Number.parseInt(influencer.priceStart.replace(/[^0-9]/g, "")) * 0.3).toLocaleString(
                      "id-ID",
                    )}
                  </span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold text-lg">
                  <span>Pay Now</span>
                  <span className="text-primary">
                    Rp{" "}
                    {Math.floor(Number.parseInt(influencer.priceStart.replace(/[^0-9]/g, "")) * 0.3).toLocaleString(
                      "id-ID",
                    )}
                  </span>
                </div>
              </div>

              <p className="text-xs text-gray-500">
                Remaining 70% will be charged after project completion and your approval.
              </p>
            </div>

            {/* Payment Methods */}
            <div className="space-y-3">
              <Label>Payment Method</Label>
              <div className="grid grid-cols-3 gap-3">
                <button className="border-2 border-primary bg-primary/5 rounded-lg p-4 hover:bg-primary/10 transition-colors">
                  <div className="font-semibold text-sm">Bank Transfer</div>
                </button>
                <button className="border-2 border-gray-200 rounded-lg p-4 hover:border-primary transition-colors">
                  <div className="font-semibold text-sm">E-Wallet</div>
                </button>
                <button className="border-2 border-gray-200 rounded-lg p-4 hover:border-primary transition-colors">
                  <div className="font-semibold text-sm">Credit Card</div>
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
                Pay Later
              </Button>
              <Button onClick={handlePayment} className="flex-1 bg-primary hover:bg-primary/90">
                Proceed to Payment
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
