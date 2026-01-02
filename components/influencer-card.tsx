"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Eye, MessageCircle, Sparkles } from "lucide-react"
import type { Influencer } from "@/lib/data"
import { ChatModal } from "@/components/chat-modal"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"

interface InfluencerCardProps {
  influencer: Influencer
  showMatchScore?: boolean
}

export function InfluencerCard({ influencer, showMatchScore }: InfluencerCardProps) {
  const [showChatModal, setShowChatModal] = useState(false)
  const { isAuthenticated } = useAuth()
  const { toast } = useToast()

  const handleChat = () => {
    if (!isAuthenticated) {
      toast({
        title: "Login Required",
        description: "Please login to start a conversation with creators.",
        variant: "destructive",
      })
      return
    }
    setShowChatModal(true)
  }

  return (
    <>
      <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden border hover:border-primary/50 bg-white max-w-xs">
        <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-primary/20 to-indigo-600/20">
          <img
            src={influencer.avatar || "https://placehold.co/400x300?text=Creator+Profile+Photo"}
            alt={influencer.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {showMatchScore && influencer.matchScore && influencer.matchScore > 90 && (
            <div className="absolute top-2 left-2 bg-primary text-white px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center shadow-lg">
              <Sparkles className="w-2.5 h-2.5 mr-1" />
              {influencer.matchScore}% MATCH
            </div>
          )}

          <div className="absolute top-2 right-2">
            <Badge className="bg-white/90 backdrop-blur-sm text-gray-900 hover:bg-white border-0 font-semibold text-[10px] px-2 py-0.5">
              {influencer.niche}
            </Badge>
          </div>

          <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm text-white px-2 py-0.5 rounded-full text-[10px] font-medium">
            {influencer.followers}
          </div>
        </div>

        <CardContent className="p-3 space-y-2">
          <h3 className="font-bold text-sm text-gray-900 line-clamp-2 group-hover:text-primary transition-colors leading-tight">
            {influencer.name}
          </h3>

          <p className="text-xs text-gray-600 line-clamp-1">{influencer.bio}</p>

          <div className="flex items-center justify-between text-xs pt-1">
            <div className="flex items-center gap-1 text-gray-600">
              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold text-gray-900">{influencer.rating}</span>
              <span className="text-gray-500">({influencer.reviews})</span>
            </div>
            <div className="flex items-center gap-1 text-gray-600">
              <Eye className="w-3 h-3" />
              <span className="font-medium">{influencer.reviews * 5}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-gray-100">
            <div>
              <div className="text-[10px] text-gray-500">From</div>
              <div className="text-sm font-bold text-gray-900">{influencer.priceStart}</div>
            </div>

            <Button
              onClick={handleChat}
              size="sm"
              className="bg-pink hover:bg-pink/90 text-white font-semibold px-3 h-8 text-xs"
            >
              <MessageCircle className="w-3 h-3 mr-1" />
              Chat
            </Button>
          </div>
        </CardContent>
      </Card>

      <ChatModal open={showChatModal} onOpenChange={setShowChatModal} influencer={influencer} />
    </>
  )
}
