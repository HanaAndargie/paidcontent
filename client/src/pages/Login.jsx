"use client"

import { useNavigate } from "react-router-dom"
import { useState } from "react"
import axios from "axios"
import NavBar from "../components/NavBar"

const Login = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    try {
      const res = await axios.post(
        "https://api.paid.johnzee.site/api/auth/login",
        { email, password },
        { withCredentials: true },
      )

      if (res.data?.success) {
        setMessage({ type: "success", text: res.data.message || "Login successful! Redirecting..." })
        setTimeout(() => navigate("/"), 1000)
        setTimeout(() => window.location.reload(), 1200)
      } else {
        setMessage({ type: "error", text: res.data?.message || "Login failed. Please try again." })
      }
    } catch (error) {
      let errorText = "Network error. Please check your connection."
      if (error.response) {
        const { status, data } = error.response
        switch (status) {
          case 400:
            errorText = data.message || "Email and password are required."
            break
          case 401:
            errorText = data.message || "Invalid password."
            break
          case 404:
            errorText = data.message || "User not found."
            break
          case 429:
            errorText = data.message || "Too many login attempts. Try again later."
            break
          case 500:
            errorText = data.message || "Internal server error. Try again later."
            break
          default:
            errorText = data.message || "Unexpected error occurred."
            break
        }
      }
      setMessage({ type: "error", text: errorText })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <div className="flex items-center justify-center px-6 py-16 lg:py-24">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-2">Welcome back</h1>
            <p className="text-muted-foreground">Sign in to your CreatorHub account</p>
          </div>

          {message && (
            <div
              className={`mb-6 text-center p-3 rounded-lg text-sm ${
                message.type === "success"
                  ? "bg-green-50 text-green-700 border border-green-200"
                  : "bg-red-50 text-red-700 border border-red-200"
              }`}
            >
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-foreground mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground/20 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-foreground mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground/20 transition-all"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3.5 rounded-full text-sm font-medium transition-colors ${
                loading
                  ? "bg-muted text-muted-foreground cursor-not-allowed"
                  : "bg-foreground text-background hover:bg-foreground/90"
              }`}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="text-center mt-8 text-muted-foreground text-sm">
            Don't have an account?{" "}
            <button onClick={() => navigate("/register")} className="text-foreground font-medium hover:underline">
              Sign up
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
