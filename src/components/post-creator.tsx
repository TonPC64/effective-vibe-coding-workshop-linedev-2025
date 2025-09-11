"use client"

import type React from "react"

import { useState } from "react"
import { ImageIcon, MapPin, Smile, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export function PostCreator() {
  const [postContent, setPostContent] = useState("")
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [isExpanded, setIsExpanded] = useState(false)
  const [isPosting, setIsPosting] = useState(false)

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handlePost = async () => {
    if (postContent.trim() || selectedImage) {
      setIsPosting(true)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      console.log("Posting:", { content: postContent, image: selectedImage })

      // Reset form
      setPostContent("")
      setSelectedImage(null)
      setIsExpanded(false)
      setIsPosting(false)
    }
  }

  const removeImage = () => {
    setSelectedImage(null)
  }

  return (
    <Card className="mb-4 lg:mb-6">
      <CardContent className="p-3 sm:p-4">
        {/* User Avatar and Input */}
        <div className="flex gap-2 sm:gap-3">
          <Avatar className="h-8 w-8 sm:h-10 sm:w-10 flex-shrink-0">
            <AvatarImage src="/user-profile-illustration.png" />
            <AvatarFallback className="bg-primary text-primary-foreground">JD</AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <Textarea
              placeholder="What's on your mind, John?"
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              onFocus={() => setIsExpanded(true)}
              className="min-h-[50px] sm:min-h-[60px] resize-none border-0 bg-muted focus-visible:ring-1 focus-visible:ring-primary text-sm sm:text-base"
              disabled={isPosting}
            />

            {/* Image Preview */}
            {selectedImage && (
              <div className="relative mt-3">
                <img
                  src={selectedImage || "/placeholder.svg"}
                  alt="Selected"
                  className="w-full max-h-64 sm:max-h-96 object-cover rounded-lg"
                />
                <Button
                  variant="secondary"
                  size="sm"
                  className="absolute top-2 right-2"
                  onClick={removeImage}
                  disabled={isPosting}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Expanded Options */}
        {isExpanded && (
          <>
            <Separator className="my-3 sm:my-4" />

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              {/* Post Options */}
              <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto">
                <label htmlFor="image-upload">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-1 sm:gap-2 flex-shrink-0"
                    asChild
                    disabled={isPosting}
                  >
                    <span className="cursor-pointer">
                      <ImageIcon className="h-4 w-4 text-primary" />
                      <span className="text-xs sm:text-sm">Photo</span>
                    </span>
                  </Button>
                </label>
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  disabled={isPosting}
                />

                <Button variant="ghost" size="sm" className="gap-1 sm:gap-2 flex-shrink-0" disabled={isPosting}>
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="text-xs sm:text-sm">Location</span>
                </Button>

                <Button variant="ghost" size="sm" className="gap-1 sm:gap-2 flex-shrink-0" disabled={isPosting}>
                  <Smile className="h-4 w-4 text-primary" />
                  <span className="text-xs sm:text-sm">Feeling</span>
                </Button>
              </div>

              {/* Post Button */}
              <Button
                onClick={handlePost}
                disabled={(!postContent.trim() && !selectedImage) || isPosting}
                className="bg-primary hover:bg-primary/90 text-primary-foreground min-w-[80px] w-full sm:w-auto"
              >
                {isPosting ? "Posting..." : "Post"}
              </Button>
            </div>
          </>
        )}

        {/* Collapsed State Actions */}
        {!isExpanded && (
          <>
            <Separator className="my-3 sm:my-4" />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto">
                <label htmlFor="image-upload-collapsed">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-1 sm:gap-2 text-muted-foreground hover:text-primary flex-shrink-0"
                    asChild
                    disabled={isPosting}
                  >
                    <span className="cursor-pointer">
                      <ImageIcon className="h-4 w-4" />
                      <span className="text-xs sm:text-sm">Photo</span>
                    </span>
                  </Button>
                </label>
                <input
                  id="image-upload-collapsed"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  disabled={isPosting}
                />

                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-1 sm:gap-2 text-muted-foreground hover:text-primary flex-shrink-0"
                  disabled={isPosting}
                >
                  <MapPin className="h-4 w-4" />
                  <span className="text-xs sm:text-sm hidden sm:inline">Location</span>
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-1 sm:gap-2 text-muted-foreground hover:text-primary flex-shrink-0"
                  disabled={isPosting}
                >
                  <Smile className="h-4 w-4" />
                  <span className="text-xs sm:text-sm hidden sm:inline">Feeling</span>
                </Button>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
