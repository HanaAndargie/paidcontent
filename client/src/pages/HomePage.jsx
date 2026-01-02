"use client"

import { useContext, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import FeaturedCreators from "../components/Featured"
import Footer from "../components/Footer"
import HowItWorks from "../components/HowItWorks"
import NavBar from "../components/NavBar"
import PricingSection from "../components/Pricing"
import TestimonialSection from "../components/Testimonials"
import { AuthContext } from "../context/AuthContext.jsx"

const Homepage = () => {
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleStartCreating = () => {
    if (user && user.role === "creator") navigate("/dashboard")
    else {
      console.error("Register or login as a creator to create content")
      navigate("/register")
    }
  }

  const handleExploreCreators = () => {
    if (user && user.role === "subscriber") navigate("/feed")
    else {
      console.error("Register or login as a subscriber to access content")
      navigate("/register")
    }
  }

  useEffect(() => {
    if (location.hash === "#pricing") {
      const section = document.getElementById("pricing")
      if (section) section.scrollIntoView({ behavior: "smooth" })
    }
  }, [location])

  return (
    <div className="min-h-screen bg-background">
      <NavBar />

      {/* Hero Section */}
      <section className="pt-16 pb-20 lg:pt-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground leading-[1.1] mb-6 text-balance">
              Monetize your passion, build your audience
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
              Turn your creativity into sustainable income. Connect with your audience and earn from exclusive content.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleStartCreating}
                className="px-8 py-3.5 bg-foreground text-background rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors"
              >
                Start Creating
              </button>
              <button
                onClick={handleExploreCreators}
                className="px-8 py-3.5 border border-border rounded-full text-sm font-medium text-foreground hover:bg-muted transition-colors"
              >
                Explore Creators
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-border bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-16">
            <div className="text-center">
              <p className="font-serif text-4xl md:text-5xl text-foreground mb-2">1M+</p>
              <p className="text-muted-foreground text-sm uppercase tracking-wider">Subscribers</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-4xl md:text-5xl text-foreground mb-2">$10M+</p>
              <p className="text-muted-foreground text-sm uppercase tracking-wider">Creator Earnings</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-4xl md:text-5xl text-foreground mb-2">10K+</p>
              <p className="text-muted-foreground text-sm uppercase tracking-wider">Active Creators</p>
            </div>
          </div>
        </div>
      </section>

      <FeaturedCreators />
      <HowItWorks />
      <div id="pricing">
        <PricingSection />
      </div>
      <TestimonialSection />
      <Footer />
    </div>
  )
}

export default Homepage
