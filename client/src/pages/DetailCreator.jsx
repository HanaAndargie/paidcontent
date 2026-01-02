"use client"

import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import axios from "axios"
import { Play, Lock, Users, Star, ArrowLeft } from "lucide-react"

export default function CreatorDetail() {
  const { username } = useParams()
  const navigate = useNavigate()
  const [creator, setCreator] = useState(null)
  const [content, setContent] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchCreatorData = async () => {
      try {
        setLoading(true)
        const result = await axios.get(`https://api.paid.johnzee.site/api/creators/${username}`)
        if (result?.data) {
          setCreator(result.data.creator)
          setContent(result.data.content || [])
        }
      } catch (error) {
        setError("Failed to load creator data")
      } finally {
        setLoading(false)
      }
    }
    fetchCreatorData()
  }, [username])

  const handleSubscribe = async (username, e) => {
    e.stopPropagation()
    try {
      const data = { username, plan: "premium" }
      const result = await axios.post(`https://api.paid.johnzee.site/api/subscription/new`, data, {
        withCredentials: true,
      })
      const StripeURL = result.data.url
      if (StripeURL) window.location.href = StripeURL
      else console.error("No Stripe URL returned from server:", result.data)
    } catch (error) {
      if (error.response?.status === 401) console.error("Please login to your account to subscribe")
      else if (error.response?.status === 403) console.error("You can't subscribe with a creator account")
      else if (error.response?.status === 430) console.error("You have already subscribed to this creator")
      else console.error("Something went wrong. Please try again.")
      console.error("Error subscribing:", error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-2 border-foreground/20 border-t-foreground rounded-full animate-spin" />
          <p className="text-muted-foreground text-sm">Loading creator...</p>
        </div>
      </div>
    )
  }

  if (error || !creator) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">{error || "Creator not found"}</p>
          <button
            onClick={() => navigate("/creators")}
            className="px-6 py-3 bg-foreground text-background rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors"
          >
            Browse Creators
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate("/creators")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={18} />
            <span className="text-sm">Back to Creators</span>
          </button>
        </div>
      </div>

      {/* Creator Profile */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Avatar */}
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden bg-muted border border-border flex-shrink-0">
            {creator.profile_pic ? (
              <img
                src={creator.profile_pic || "/placeholder.svg"}
                alt={creator.username}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-4xl font-serif text-muted-foreground">
                {creator.username?.charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1">
            <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-2">{creator.username}</h1>
            <p className="text-muted-foreground mb-6 max-w-xl">
              {creator.bio || "Content creator sharing exclusive videos and tutorials."}
            </p>

            <div className="flex flex-wrap items-center gap-6 mb-8">
              <div className="flex items-center gap-2">
                <Users size={16} className="text-muted-foreground" />
                <span className="text-foreground text-sm font-medium">{creator.subscriber_count || 0} subscribers</span>
              </div>
              <div className="flex items-center gap-2">
                <Star size={16} className="text-muted-foreground" />
                <span className="text-foreground text-sm font-medium">{content.length} videos</span>
              </div>
            </div>

            <button
              onClick={(e) => handleSubscribe(creator.username, e)}
              className="px-8 py-3 bg-foreground text-background rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors"
            >
              Subscribe for ${creator.price || "9.99"}/month
            </button>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="font-serif text-2xl text-foreground mb-8">Content</h2>

        {content.length === 0 ? (
          <div className="text-center py-16 bg-muted/30 rounded-2xl border border-border">
            <p className="text-muted-foreground">No content available yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.map((item) => (
              <div
                key={item.id}
                className="group bg-card border border-border rounded-xl overflow-hidden hover:border-foreground/20 transition-colors"
              >
                <div className="aspect-video relative bg-muted">
                  {item.thumbnail ? (
                    <img
                      src={item.thumbnail || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-muted">
                      <Play size={32} className="text-muted-foreground" />
                    </div>
                  )}

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex items-center gap-2 text-background">
                      <Lock size={18} />
                      <span className="text-sm font-medium">Subscribe to Watch</span>
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="text-foreground font-medium text-sm mb-1 line-clamp-2">
                    {item.title || "Untitled Video"}
                  </h3>
                  <p className="text-muted-foreground text-xs">{item.duration || "Premium content"}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
