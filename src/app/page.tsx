import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { Feed } from "@/components/feed"
import { PostCreator } from "@/components/post-creator"
import { RightSidebar } from "@/components/right-sidebar"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        {/* Left Sidebar - Hidden on mobile and tablet */}
        <Sidebar />

        {/* Main Content - Full width on mobile, constrained on desktop */}
        <main className="flex-1 w-full lg:max-w-2xl lg:mx-auto px-2 sm:px-4 py-4 lg:py-6">
          <PostCreator />
          <Feed />
        </main>

        {/* Right Sidebar - Hidden on mobile and tablet */}
        <RightSidebar />
      </div>
    </div>
  )
}
