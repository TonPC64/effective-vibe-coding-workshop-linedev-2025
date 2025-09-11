"use client"

import { Search, Bell, MessageCircle, Users, Home, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="flex items-center justify-between px-4 py-3 max-w-7xl mx-auto">
        {/* Left Section - Logo and Search */}
        <div className="flex items-center gap-4 flex-1">
          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="h-5 w-5" />
          </Button>

          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">L</span>
            </div>
            <span className="font-bold text-xl text-primary hidden sm:block">LINEBook</span>
          </div>

          {/* Search Bar */}
          <div className="relative flex-1 max-w-md hidden md:block">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search LINEBook"
              className="pl-10 bg-muted border-0 focus-visible:ring-1 focus-visible:ring-primary"
            />
          </div>
        </div>

        {/* Center Section - Navigation Icons */}
        <div className="hidden lg:flex items-center gap-2">
          <Button variant="ghost" size="sm" className="relative">
            <Home className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="sm" className="relative">
            <Users className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="sm" className="relative">
            <MessageCircle className="h-5 w-5" />
            <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs bg-primary">3</Badge>
          </Button>
        </div>

        {/* Right Section - Notifications and Profile */}
        <div className="flex items-center gap-2">
          {/* Search Icon for Mobile */}
          <Button variant="ghost" size="sm" className="md:hidden">
            <Search className="h-5 w-5" />
          </Button>

          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative">
            <Bell className="h-5 w-5" />
            <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs bg-primary">5</Badge>
          </Button>

          {/* Profile Avatar */}
          <Avatar className="h-8 w-8 cursor-pointer">
            <AvatarImage src="/user-profile-illustration.png" />
            <AvatarFallback className="bg-primary text-primary-foreground">JD</AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="flex items-center justify-around py-3">
            <Button variant="ghost" size="sm" className="flex flex-col gap-1">
              <Home className="h-5 w-5" />
              <span className="text-xs">Home</span>
            </Button>
            <Button variant="ghost" size="sm" className="flex flex-col gap-1">
              <Users className="h-5 w-5" />
              <span className="text-xs">Friends</span>
            </Button>
            <Button variant="ghost" size="sm" className="flex flex-col gap-1 relative">
              <MessageCircle className="h-5 w-5" />
              <span className="text-xs">Messages</span>
              <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs bg-primary">3</Badge>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
