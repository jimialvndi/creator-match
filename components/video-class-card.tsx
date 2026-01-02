"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Eye, Clock, Lock, Play } from "lucide-react"
import type { VideoClass } from "@/lib/data"
import { useAuth } from "@/lib/auth-context"
import { SubscriptionModal } from "@/components/subscription-modal"
import { AuthModal } from "@/components/auth-modal"
import { useToast } from "@/hooks/use-toast"

interface VideoClassCardProps {
  videoClass: VideoClass
}

export function VideoClassCard({ videoClass }: VideoClassCardProps) {
  const { user, isAuthenticated } = useAuth()
  const { toast } = useToast()
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const canAccess = user?.isMember || !videoClass.isMemberOnly

  const handlePlay = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true)
      toast({
        title: "Login Required",
        description: "Please login to access video classes",
      })
      return
    }

    if (canAccess) {
      toast({
        title: "Playing Video",
        description: `Now playing: ${videoClass.title}`,
      })
    } else {
      setShowSubscriptionModal(true)
    }
  }

  return (
    <>
      <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden border hover:border-primary/50 bg-white max-w-xs">
        {/* Thumbnail - reduced aspect ratio */}
        <div className="relative aspect-[16/10] overflow-hidden bg-primary/5">
          <img
            src={videoClass.thumbnail || "/placeholder.svg"}
            alt={videoClass.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Play Overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Button
              size="sm"
              onClick={handlePlay}
              className="rounded-full w-12 h-12 bg-white hover:bg-white/90 text-primary p-0"
            >
              {canAccess ? <Play className="w-5 h-5 fill-primary" /> : <Lock className="w-5 h-5" />}
            </Button>
          </div>

          {/* Duration Badge - smaller */}
          <div className="absolute top-2 right-2 bg-black/75 text-white px-2 py-0.5 rounded text-[10px] font-medium flex items-center gap-0.5">
            <Clock className="w-2.5 h-2.5" />
            {videoClass.duration}
          </div>

          {/* Member Badge - smaller */}
          {videoClass.isMemberOnly && (
            <div className="absolute top-2 left-2">
              <Badge className="bg-primary text-white font-semibold text-[10px] px-2 py-0.5">MEMBER</Badge>
            </div>
          )}
        </div>

        <CardContent className="p-3 space-y-2">
          {/* Title - smaller font */}
          <h3 className="font-bold text-sm text-gray-900 line-clamp-2 group-hover:text-primary transition-colors leading-tight">
            {videoClass.title}
          </h3>

          {/* Instructor - smaller */}
          <div className="flex items-center gap-2">
            <img
              src={videoClass.instructorAvatar || "/placeholder.svg"}
              alt={videoClass.instructor}
              className="w-6 h-6 rounded-full border border-gray-100"
            />
            <div className="text-xs truncate">
              <div className="font-medium text-gray-900 truncate">{videoClass.instructor}</div>
            </div>
          </div>

          {/* Stats - smaller and more compact */}
          <div className="flex items-center justify-between text-xs pt-1">
            <div className="flex items-center gap-1 text-gray-600">
              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold text-gray-900">{videoClass.rating.toFixed(2)}</span>
              <span className="text-gray-500">({videoClass.views})</span>
            </div>
            <div className="flex items-center gap-1 text-gray-600">
              <Eye className="w-3 h-3" />
              <span className="font-medium">{videoClass.views}</span>
            </div>
          </div>

          {/* Member badge at bottom */}
          {videoClass.isMemberOnly && (
            <div className="flex items-center gap-1.5 text-primary text-xs font-medium pt-1 border-t border-gray-100">
              <Lock className="w-3 h-3" />
              <span>MEMBER</span>
            </div>
          )}
        </CardContent>
      </Card>

      <AuthModal
        open={showAuthModal}
        onOpenChange={setShowAuthModal}
        onSuccess={() => {
          setShowAuthModal(false)
          if (videoClass.isMemberOnly && !user?.isMember) {
            setShowSubscriptionModal(true)
          }
        }}
      />
      <SubscriptionModal open={showSubscriptionModal} onOpenChange={setShowSubscriptionModal} />
    </>
  )
}
