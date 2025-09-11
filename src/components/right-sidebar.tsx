"use client"

import { useState } from "react"
import { MoreHorizontal, Plus, X, Calendar, MapPin, Users, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function RightSidebar() {
  const [showAllContacts, setShowAllContacts] = useState(false)

  const contacts = [
    { name: "Sarah Johnson", status: "online", avatar: "/user-profile-illustration.png" },
    { name: "Mike Chen", status: "online", avatar: "/user-profile-illustration.png" },
    { name: "Emma Wilson", status: "away", avatar: "/user-profile-illustration.png" },
    { name: "David Rodriguez", status: "offline", avatar: "/user-profile-illustration.png" },
    { name: "Lisa Park", status: "online", avatar: "/user-profile-illustration.png" },
    { name: "Alex Thompson", status: "away", avatar: "/user-profile-illustration.png" },
  ]

  const displayedContacts = showAllContacts ? contacts : contacts.slice(0, 4)

  return (
    <div className="hidden lg:block w-80 p-4">
      <div className="sticky top-20 space-y-4">
        {/* Contacts Section */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Contacts</CardTitle>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm">
                  <Plus className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
              {displayedContacts.map((contact, index) => (
                <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted cursor-pointer">
                  <div className="relative">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={contact.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="bg-muted text-xs">
                        {contact.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-background ${
                        contact.status === "online"
                          ? "bg-green-500"
                          : contact.status === "away"
                            ? "bg-yellow-500"
                            : "bg-gray-400"
                      }`}
                    />
                  </div>
                  <span className="text-sm font-medium">{contact.name}</span>
                </div>
              ))}

              {contacts.length > 4 && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full mt-2"
                  onClick={() => setShowAllContacts(!showAllContacts)}
                >
                  {showAllContacts ? "Show Less" : `Show ${contacts.length - 4} More`}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary" />
              Upcoming Events
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              {[
                {
                  title: "Team Meeting",
                  date: "Today, 3:00 PM",
                  location: "Conference Room A",
                  attendees: 8,
                },
                {
                  title: "Photography Workshop",
                  date: "Tomorrow, 10:00 AM",
                  location: "Downtown Studio",
                  attendees: 15,
                },
                {
                  title: "Community Cleanup",
                  date: "Saturday, 9:00 AM",
                  location: "Central Park",
                  attendees: 23,
                },
              ].map((event, index) => (
                <div key={index} className="p-3 bg-muted rounded-lg hover:bg-muted/80 cursor-pointer">
                  <h4 className="font-medium text-sm">{event.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{event.date}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <MapPin className="h-3 w-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <Users className="h-3 w-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{event.attendees} attending</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Suggested Groups */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Suggested for You</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              {[
                {
                  name: "Web Developers Network",
                  members: "12.5K members",
                  category: "Technology",
                  image: "tech",
                },
                {
                  name: "Local Food Enthusiasts",
                  members: "3.2K members",
                  category: "Food & Drink",
                  image: "food",
                },
                {
                  name: "Fitness Motivation",
                  members: "8.7K members",
                  category: "Health & Fitness",
                  image: "fitness",
                },
              ].map((group, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                    <span className="text-xs font-medium">{group.name.charAt(0)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm truncate">{group.name}</h4>
                    <p className="text-xs text-muted-foreground">{group.members}</p>
                    <Badge variant="secondary" className="text-xs mt-1">
                      {group.category}
                    </Badge>
                    <div className="flex gap-2 mt-2">
                      <Button size="sm" className="h-7 text-xs bg-primary hover:bg-primary/90">
                        Join
                      </Button>
                      <Button variant="ghost" size="sm" className="h-7 text-xs">
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Sponsored Content */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-muted-foreground">Sponsored</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              <div className="p-3 border border-border rounded-lg hover:bg-muted/50 cursor-pointer">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                    <Briefcase className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">Learn Web Development</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      Master modern web technologies with our comprehensive course.
                    </p>
                    <Button size="sm" className="h-7 text-xs mt-2 bg-primary hover:bg-primary/90">
                      Learn More
                    </Button>
                  </div>
                </div>
              </div>

              <div className="p-3 border border-border rounded-lg hover:bg-muted/50 cursor-pointer">
                <div className="w-full h-24 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-sm text-muted-foreground">Your Ad Here</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Reach thousands of engaged users with targeted advertising.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
