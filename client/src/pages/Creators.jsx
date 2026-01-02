"use client"

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import NavBar from "../components/NavBar"
import axios from "axios"

export default function ExploreCreators() {
  const navigate = useNavigate()
  const [creators, setCreators] = useState([])

  const handleCreatorClick = (username) => {
    navigate(`/creator/${username}`)
  }

  const handlesubscription = async (username, e) => {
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

  useEffect(() => {
    const fetchCreators = async () => {
      try {
        const result = await axios.get("https://api.paid.johnzee.site/api/creators/all")
        if (result?.data?.creators) setCreators(result.data.creators)
      } catch (error) {
        console.error("Error fetching creators:", error)
      }
    }
    fetchCreators()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="mb-12">
          <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-2">Explore Creators</h1>
          <p className="text-muted-foreground">Discover talented creators and subscribe to their content</p>
        </div>

        {/* Creators Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {creators.map((creator) => (
            <div
              key={creator.id}
              onClick={() => handleCreatorClick(creator.username)}
              className="bg-card/10 border-2 border-border rounded-2xl p-6 hover:shadow-lg transition-all cursor-pointer group"
            >
              {/* Avatar and Subscribe */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 bg-muted rounded-full flex items-center justify-center text-xl font-medium text-foreground">
                  {creator.avatar || creator.username?.charAt(0).toUpperCase()}
                </div>
                <button
                  onClick={(e) => handlesubscription(creator.username, e)}
                  className="px-4 py-1.5 rounded-full text-sm font-medium bg-foreground text-background hover:bg-foreground/90 transition-colors"
                >
                  Subscribe
                </button>
              </div>

              {/* Name */}
              <h3 className="text-foreground font-medium text-lg mb-1 group-hover:text-foreground/80 transition-colors">
                {creator.username}
              </h3>

              {/* Stats */}
              <div className="text-sm text-muted-foreground mb-3">{creator.contentCount} uploads</div>

              {/* Bio */}
              <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
                {creator.bio || "No bio available"}
              </p>
            </div>
          ))}
        </div>

        {creators.length === 0 && <div className="text-center py-20 text-muted-foreground">No creators found</div>}
      </div>
    </div>
  )
}
