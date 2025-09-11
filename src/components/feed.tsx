"use client"

import { Post } from "@/components/post"

// Mock data for posts
const mockPosts = [
  {
    id: "1",
    author: {
      name: "Sarah Johnson",
      avatar: "/user-profile-illustration.png",
      username: "sarah.j",
    },
    content:
      "Just finished an amazing hike in the mountains! The view was absolutely breathtaking. Nature never fails to inspire me. 🏔️",
    image: "/mountain-landscape.jpg",
    timestamp: "2 hours ago",
    likes: 24,
    comments: 8,
    isLiked: false,
  },
  {
    id: "2",
    author: {
      name: "Mike Chen",
      avatar: "/user-profile-illustration.png",
      username: "mike.chen",
    },
    content:
      "Excited to share that I just launched my new photography portfolio! It's been months of hard work, but I'm finally ready to showcase my passion. Check it out and let me know what you think!",
    image: null,
    timestamp: "4 hours ago",
    likes: 42,
    comments: 15,
    isLiked: true,
  },
  {
    id: "3",
    author: {
      name: "Emma Wilson",
      avatar: "/user-profile-illustration.png",
      username: "emma.w",
    },
    content:
      "Coffee and code - the perfect combination for a productive morning! Working on some exciting new features for our app.",
    image: "/coffee-workspace.jpg",
    timestamp: "6 hours ago",
    likes: 18,
    comments: 5,
    isLiked: false,
  },
  {
    id: "4",
    author: {
      name: "David Rodriguez",
      avatar: "/user-profile-illustration.png",
      username: "david.r",
    },
    content:
      "Grateful for all the support from friends and family during this journey. Sometimes the best moments are the simple ones spent with people you care about.",
    image: null,
    timestamp: "8 hours ago",
    likes: 67,
    comments: 23,
    isLiked: true,
  },
  {
    id: "5",
    author: {
      name: "Lisa Park",
      avatar: "/user-profile-illustration.png",
      username: "lisa.p",
    },
    content:
      "Weekend farmers market haul! Supporting local businesses and getting the freshest ingredients for tonight's dinner. There's nothing quite like farm-to-table cooking.",
    image: "/farmers-market.jpg",
    timestamp: "1 day ago",
    likes: 31,
    comments: 12,
    isLiked: false,
  },
]

export function Feed() {
  return (
    <div className="space-y-6">
      {mockPosts.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  )
}
