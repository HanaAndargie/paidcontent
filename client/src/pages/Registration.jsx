"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import NavBar from "../components/NavBar"

const Register = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "creator",
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post("https://api.paid.johnzee.site/api/auth/register", formData)
      if (res.status === 201 || res.status === 200) navigate("/login")
      else alert("Something went wrong. Please try again.")
    } catch (error) {
      console.error(error)
      alert("Registration failed. Please try again.")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <div className="flex items-center justify-center px-6 py-16 lg:py-24">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-2">Join CreatorHub</h1>
            <p className="text-muted-foreground">Start your creator journey today</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-foreground mb-2">Username</label>
              <input
                type="text"
                placeholder="Choose a username"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground/20 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-foreground mb-2">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground/20 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-foreground mb-2">Password</label>
              <input
                type="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground/20 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-foreground mb-2">I want to...</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: "creator" })}
                  className={`px-4 py-3 rounded-lg text-sm font-medium border transition-all ${
                    formData.role === "creator"
                      ? "bg-foreground text-background border-foreground"
                      : "bg-card border-border text-foreground hover:border-foreground/30"
                  }`}
                >
                  Create Content
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: "subscriber" })}
                  className={`px-4 py-3 rounded-lg text-sm font-medium border transition-all ${
                    formData.role === "subscriber"
                      ? "bg-foreground text-background border-foreground"
                      : "bg-card border-border text-foreground hover:border-foreground/30"
                  }`}
                >
                  Subscribe
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-foreground text-background rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors"
            >
              Create Account
            </button>
          </form>

          <p className="text-center mt-8 text-muted-foreground text-sm">
            Already have an account?{" "}
            <button onClick={() => navigate("/login")} className="text-foreground font-medium hover:underline">
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Register
