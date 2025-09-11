"use client"

import type React from "react"

import { useState } from "react"
import { Heart, MessageCircle, MoreHorizontal, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

interface PostAuthor {
  name: string
  avatar: string
  username: string
}

interface Comment {
  id: string
  author: string
  content: string
  time: string
  avatar?: string
}

interface PostData {
  id: string
  author: PostAuthor
  content: string
  image?: string | null
  timestamp: string
  likes: number
  comments: number
  isLiked: boolean
}

interface PostProps {
  post: PostData
}

export function Post({ post }: PostProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked)
  const [likesCount, setLikesCount] = useState(post.likes)
  const [showComments, setShowComments] = useState(false)
  const [newComment, setNewComment] = useState("")
  const [comments, setComments] = useState<Comment[]>([
    {
      id: "1",
      author: "Alex Thompson",
      content: "Amazing shot! Where was this taken?",
      time: "1h",
      avatar: "/user-profile-illustration.png",
    },
    {
      id: "2",
      author: "Maria Garcia",
      content: "Love this! Thanks for sharing 😊",
      time: "45m",
      avatar: "/user-profile-illustration.png",
    },
  ])

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikesCount(isLiked ? likesCount - 1 : likesCount + 1)
  }

  const handleCommentToggle = () => {
    setShowComments(!showComments)
  }

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (newComment.trim()) {
      const comment: Comment = {
        id: Date.now().toString(),
        author: "John Doe", // Current user
        content: newComment,
        time: "now",
        avatar: "/user-profile-illustration.png",
      }
      setComments([...comments, comment])
      setNewComment("")
    }
  }

  return (
    <Card className="mb-4 lg:mb-6">
      <CardHeader className="pb-2 sm:pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <Avatar className="h-8 w-8 sm:h-10 sm:w-10 flex-shrink-0">
              <AvatarImage src={post.author.avatar || "/placeholder.svg"} />
              <AvatarFallback className="bg-primary text-primary-foreground">
                {post.author.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-sm truncate">{post.author.name}</h3>
              <p className="text-xs text-muted-foreground truncate">
                @{post.author.username} • {post.timestamp}
              </p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="flex-shrink-0">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="pt-0 px-3 sm:px-6">
        {/* Post Content */}
        <p className="text-sm leading-relaxed mb-3 sm:mb-4 text-balance">{post.content}</p>

        {/* Post Image */}
        {post.image && (
          <div className="mb-3 sm:mb-4">
            <img
              src={post.image || "/placeholder.svg?height=400&width=600&query=social media post image"}
              alt="Post content"
              className="w-full rounded-lg object-cover max-h-64 sm:max-h-96"
            />
          </div>
        )}

        {/* Engagement Stats */}
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-2 sm:mb-3">
          <button onClick={() => setShowComments(!showComments)} className="hover:underline cursor-pointer">
            {likesCount} likes
          </button>
          <button onClick={handleCommentToggle} className="hover:underline cursor-pointer">
            {comments.length} comments
          </button>
        </div>

        <Separator className="mb-2 sm:mb-3" />

        {/* Action Buttons */}
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLike}
            className={cn(
              "flex-1 gap-1 sm:gap-2 transition-colors text-xs sm:text-sm",
              isLiked && "text-primary hover:text-primary",
            )}
          >
            <Heart className={cn("h-4 w-4 transition-all", isLiked && "fill-current scale-110")} />
            <span className="hidden sm:inline">{isLiked ? "Liked" : "Like"}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleCommentToggle}
            className="flex-1 gap-1 sm:gap-2 text-xs sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Comment</span>
          </Button>
        </div>

        {/* Comments Section */}
        {showComments && (
          <>
            <Separator className="my-2 sm:my-3" />
            <div className="space-y-2 sm:space-y-3">
              {/* Comments List */}
              {comments.map((comment) => (
                <div key={comment.id} className="flex gap-2">
                  <Avatar className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0">
                    <AvatarImage src={comment.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-muted text-xs">
                      {comment.author
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="bg-muted rounded-lg px-2 sm:px-3 py-1 sm:py-2">
                      <p className="font-medium text-xs">{comment.author}</p>
                      <p className="text-xs sm:text-sm break-words">{comment.content}</p>
                    </div>
                    <div className="flex items-center gap-3 sm:gap-4 mt-1">
                      <p className="text-xs text-muted-foreground">{comment.time}</p>
                      <button className="text-xs text-muted-foreground hover:text-primary">Like</button>
                      <button className="text-xs text-muted-foreground hover:text-primary">Reply</button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Comment Input */}
              <form onSubmit={handleCommentSubmit} className="flex gap-2 mt-2 sm:mt-3">
                <Avatar className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0">
                  <AvatarImage src="/user-profile-illustration.png" />
                  <AvatarFallback className="bg-primary text-primary-foreground text-xs">JD</AvatarFallback>
                </Avatar>
                <div className="flex-1 flex gap-2">
                  <div className="flex-1 bg-muted rounded-full px-2 sm:px-3 py-1 sm:py-2">
                    <input
                      type="text"
                      placeholder="Write a comment..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="w-full bg-transparent text-xs sm:text-sm outline-none placeholder:text-muted-foreground"
                    />
                  </div>
                  {newComment.trim() && (
                    <Button type="submit" size="sm" className="rounded-full px-2 sm:px-3 h-7 sm:h-8">
                      <Send className="h-3 w-3" />
                    </Button>
                  )}
                </div>
              </form>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
