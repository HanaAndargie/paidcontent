"use client"

import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Menu } from "lucide-react"
import NavBar from "../components/NavBar"

export default function ContentFeed() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [creators, setCreators] = useState([])
  const [videos, setVideos] = useState([])
  const navigator = useNavigate()

  useEffect(() => {
    const fetchCreators = async () => {
      try {
        const result = await axios.get(
          "https://api.paid.johnzee.site/api/subscription/mysubs",
          { withCredentials: true }
        )
        setCreators(result.data.creators)
      } catch (error) {
        console.error("Error fetching creators:", error)
      }
    }
    fetchCreators()
  }, [])

  useEffect(() => {
    if (creators.length === 0) return

    const fetchCreatorData = async () => {
      try {
        setLoading(true)
        const result = await Promise.all(
          creators.map(async (creator) => {
            const res = await axios.get(
              `https://api.paid.johnzee.site/api/creators/${creator.username}`
            )
            return res.data.content.map((video) => ({
              ...video,
              creator,
            }))
          })
        )
        setVideos(result.flat() || [])
      } catch (error) {
        console.error("Error fetching creator data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchCreatorData()
  }, [creators])

  const handleContentClick = (username, contentId) => {
    navigator(`/video/${username}/${contentId}`)
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Desktop Navbar */}
      <div className="hidden md:block sticky top-0 z-50">
        <NavBar />
      </div>

      {/* Mobile Header */}
      <header className="md:hidden sticky top-0 bg-background border-b border-border z-50">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-muted rounded-lg"
            >
              <Menu className="w-5 h-5 text-foreground" />
            </button>
            <button onClick={() => navigator("/")} className="flex gap-2 items-center">
              <div className="w-8 h-8 bg-foreground rounded-full flex items-center justify-center">
                <span className="text-background text-xs font-semibold">C</span>
              </div>
              <span className="font-serif text-lg">CreatorHub</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Desktop */}
        <aside className="hidden md:block fixed top-[65px] left-0 w-60 h-[calc(100vh-65px)] bg-card border-r-2 border-border overflow-y-auto">
          <div className="p-4">
            <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-4 px-2">
              Subscriptions
            </h3>
            <div className="space-y-1">
              {creators.map((creator, index) => (
                <button
                  key={index}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-muted text-left transition-colors"
                >
                  <div className="w-8 h-8 bg-black/80 rounded-full flex items-center justify-center text-xs font-medium text-white">
                    {creator.pic || creator.username?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-md text-foreground truncate font-extrabold">{creator.username}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Sidebar Mobile */}
        {sidebarOpen && (
          <div className="md:hidden fixed inset-0 z-40">
            <div
              className="absolute inset-0 bg-foreground/20"
              onClick={() => setSidebarOpen(false)}
            />
            <div className="absolute left-0 top-[57px] bottom-0 w-64 bg-card border-r border-border overflow-y-auto">
              <div className="p-4">
                <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-4 px-2">
                  Subscriptions
                </h3>
                <div className="space-y-1">
                  {creators.map((creator, index) => (
                    <button
                      key={index}
                      onClick={() => setSidebarOpen(false)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-muted text-left transition-colors"
                    >
                      <div className="w-8 h-8 bg-black/80 rounded-full flex items-center justify-center text-xs font-medium text-white">
                        {creator.pic || creator.username?.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-md text-black truncate font-extrabold">{creator.username}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 ml-0 md:ml-60 p-4 lg:p-6">
          <div className="max-w-[1600px] mx-auto">
            {loading && (
              <div className="text-center text-muted-foreground py-20">
                Loading videos...
              </div>
            )}
            {!loading && videos.length > 0 && (
              <div
                className="
                  grid 
                  grid-cols-1
                  sm:grid-cols-2
                  lg:grid-cols-3
                  gap-6
                "
              >
                {videos.map((video) => (
                  <div
                    key={video._id}
                    onClick={() => handleContentClick(video.creator.username, video._id)}
                    className="cursor-pointer group"
                  >
                    {/* Thumbnail */}
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-muted">
                      {video.thumbnail ? (
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                        />
                      ) : (
                        <div className="w-full h-full bg-surface-dark" />
                      )}

                      {video.duration && (
                        <div className="absolute bottom-2 right-2 bg-foreground/80 px-1.5 py-0.5 rounded text-xs text-background font-medium">
                          {video.duration}
                        </div>
                      )}
                    </div>

                    {/* Video Info */}
                    <div className="flex mt-3 gap-3">
                      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-sm font-medium">
                        {video.creator.pic ||
                          video.creator.username?.charAt(0).toUpperCase()}
                      </div>

                      <div className="flex-1">
                        <h3 className="text-foreground font-semibold text-md line-clamp-2 group-hover:text-foreground/80 transition">
                          {video.title}
                        </h3>
                        <p className="text-muted-foreground text-sm">
                          {video.creator.username}
                        </p>
                        <p className="text-muted-foreground text-xs mt-1">
                          {new Date(video.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* No Videos */}
            {!loading && videos.length === 0 && (
              <div className="text-center py-20 text-muted-foreground">
                No videos available from your subscriptions
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
