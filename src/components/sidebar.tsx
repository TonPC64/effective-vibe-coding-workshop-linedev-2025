"use client"

import { Home, Users, MessageCircle, Bookmark, Calendar, Settings, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { useState } from "react"

export function Sidebar() {
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(true)

  return (
    <aside className="hidden lg:block w-64 p-4 h-screen sticky top-16 overflow-y-auto">
      <div className="space-y-2">
        {/* User Profile */}
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted cursor-pointer">
          <Avatar className="h-8 w-8">
            <AvatarImage src="/user-profile-illustration.png" />
            <AvatarFallback className="bg-primary text-primary-foreground">JD</AvatarFallback>
          </Avatar>
          <span className="font-medium">John Doe</span>
        </div>

        {/* Main Navigation */}
        <Button variant="ghost" className="w-full justify-start gap-3 h-10">
          <Home className="h-5 w-5 text-primary" />
          <span>Home</span>
        </Button>

        <Button variant="ghost" className="w-full justify-start gap-3 h-10">
          <Users className="h-5 w-5" />
          <span>Friends</span>
        </Button>

        <Button variant="ghost" className="w-full justify-start gap-3 h-10">
          <MessageCircle className="h-5 w-5" />
          <span>Messages</span>
        </Button>

        <Button variant="ghost" className="w-full justify-start gap-3 h-10">
          <Bookmark className="h-5 w-5" />
          <span>Saved</span>
        </Button>

        <Button variant="ghost" className="w-full justify-start gap-3 h-10">
          <Calendar className="h-5 w-5" />
          <span>Events</span>
        </Button>

        <Button variant="ghost" className="w-full justify-start gap-3 h-10">
          <Settings className="h-5 w-5" />
          <span>Settings</span>
        </Button>

        {/* Shortcuts Section */}
        <Collapsible open={isShortcutsOpen} onOpenChange={setIsShortcutsOpen}>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between h-10 mt-4">
              <span className="font-medium text-muted-foreground">Your shortcuts</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${isShortcutsOpen ? "rotate-180" : ""}`} />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-1 mt-2">
            {/* Mock Groups/Pages */}
            {[
              { name: "Photography Group", image: "camera" },
              { name: "Tech News", image: "tech" },
              { name: "Local Events", image: "events" },
            ].map((shortcut, index) => (
              <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted cursor-pointer">
                <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center">
                  <span className="text-xs">{shortcut.name.charAt(0)}</span>
                </div>
                <span className="text-sm">{shortcut.name}</span>
              </div>
            ))}
          </CollapsibleContent>
        </Collapsible>
      </div>
    </aside>
  )
}
