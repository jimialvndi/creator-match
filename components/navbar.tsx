"use client"

import { useState } from "react"
import { Search, Bell, Menu, X, Crown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAuth } from "@/lib/auth-context"
import { SubscriptionModal } from "@/components/subscription-modal"
import { AuthModal } from "@/components/auth-modal"
import Link from "next/link"

export function Navbar() {
  const { user, logout, isAuthenticated } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)

  const handleUpgradeClick = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true)
    } else {
      setShowSubscriptionModal(true)
    }
  }

  return (
    <>
      <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-primary rounded-lg p-2">
                <span className="text-white font-bold text-xl">UCH</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Untan Creator Hub</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-primary font-medium transition-colors">
                Home
              </Link>
              <Link href="/classes" className="text-gray-700 hover:text-primary font-medium transition-colors">
                Kelas
              </Link>
              <Link href="/hire-influencer" className="text-gray-700 hover:text-primary font-medium transition-colors">
                Hire Influencer
              </Link>
            </div>

            {/* Right Side - Search, Notifications, Profile */}
            <div className="hidden md:flex items-center space-x-4">
              {isAuthenticated ? (
                <>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input type="search" placeholder="Search creators..." className="pl-10 w-64" />
                  </div>

                  <Button variant="ghost" size="icon" className="relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-pink rounded-full"></span>
                  </Button>

                  <DropdownMenu>
                    <DropdownMenuTrigger className="flex items-center space-x-2 focus:outline-none">
                      <Avatar className="w-9 h-9">
                        <AvatarImage src={user?.avatar || "/placeholder.svg"} alt={user?.name} />
                        <AvatarFallback>{user?.name?.slice(0, 2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      {user?.isMember && (
                        <Badge className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white text-xs">
                          <Crown className="w-3 h-3 mr-1" />
                          MEMBER
                        </Badge>
                      )}
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <DropdownMenuLabel>
                        <div>
                          <p className="font-medium">{user?.name}</p>
                          <p className="text-xs text-muted-foreground">{user?.email}</p>
                        </div>
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Profile Settings</DropdownMenuItem>
                      <DropdownMenuItem>My Bookings</DropdownMenuItem>
                      {!user?.isMember && (
                        <DropdownMenuItem onClick={handleUpgradeClick} className="text-primary">
                          <Crown className="w-4 h-4 mr-2" />
                          Upgrade to Member
                        </DropdownMenuItem>
                      )}
                      {user?.isMember && <DropdownMenuItem>Manage Subscription</DropdownMenuItem>}
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={logout} className="text-destructive">
                        Logout
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <div className="flex items-center space-x-3">
                  <Button variant="ghost" onClick={() => setShowAuthModal(true)}>
                    Login
                  </Button>
                  <Button className="bg-primary hover:bg-primary/90" onClick={() => setShowAuthModal(true)}>
                    Get Started
                  </Button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-3">
              <Link href="/" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                Home
              </Link>
              <Link href="/classes" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                Kelas
              </Link>
              <Link href="/hire-influencer" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                Hire Influencer
              </Link>
              {!isAuthenticated && (
                <div className="pt-3 space-y-2">
                  <Button variant="outline" className="w-full bg-transparent" onClick={() => setShowAuthModal(true)}>
                    Login
                  </Button>
                  <Button className="w-full bg-primary" onClick={() => setShowAuthModal(true)}>
                    Get Started
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      <AuthModal
        open={showAuthModal}
        onOpenChange={setShowAuthModal}
        onSuccess={() => {
          setShowAuthModal(false)
          if (!user?.isMember) {
            setShowSubscriptionModal(true)
          }
        }}
      />
      <SubscriptionModal open={showSubscriptionModal} onOpenChange={setShowSubscriptionModal} />
    </>
  )
}
