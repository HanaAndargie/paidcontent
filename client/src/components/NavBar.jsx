"use client"

import { useState, useContext } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import { AuthContext } from "../context/AuthContext.jsx"

const NavBar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user, setUser } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await axios.post("https://api.paid.johnzee.site/api/auth/logout", {}, { withCredentials: true })
      setUser(null)
      navigate("/")
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6 lg:px-8">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <span className="font-serif text-xl text-foreground">CreatorHub</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {["Home", "Creators", "Feed", "Dashboard"].map((label) => (
            <button
              key={label}
              onClick={() => navigate(`/${label.toLowerCase() === "home" ? "" : label.toLowerCase()}`)}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              {label}
            </button>
          ))}
        </div>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">
                Welcome, <span className="text-foreground font-medium">{user.username}</span>
              </span>
              <button
                onClick={handleLogout}
                className="text-sm px-5 py-2 bg-foreground text-background rounded-full hover:bg-foreground/90 transition-colors"
              >
                Log out
              </button>
            </div>
          ) : (
            <>
              <button
                onClick={() => navigate("/login")}
                className="text-sm text-foreground hover:text-muted-foreground transition-colors"
              >
                Log in
              </button>
              <button
                onClick={() => navigate("/register")}
                className="text-sm px-5 py-2 bg-foreground text-background rounded-full hover:bg-foreground/90 transition-colors"
              >
                Sign up
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
          <svg className="w-5 h-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <div className="px-6 py-4 space-y-4">
            {["Home", "Creators", "Feed", "Dashboard"].map((label) => (
              <button
                key={label}
                onClick={() => {
                  navigate(`/${label.toLowerCase() === "home" ? "" : label.toLowerCase()}`)
                  setMobileMenuOpen(false)
                }}
                className="block w-full text-left text-foreground py-2"
              >
                {label}
              </button>
            ))}
            <div className="pt-4 border-t border-border space-y-3">
              {user ? (
                <>
                  <p className="text-sm text-muted-foreground">Signed in as {user.username}</p>
                  <button
                    onClick={handleLogout}
                    className="w-full py-2.5 bg-foreground text-background rounded-full text-sm"
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => navigate("/login")}
                    className="w-full py-2.5 border border-border rounded-full text-sm text-foreground"
                  >
                    Log in
                  </button>
                  <button
                    onClick={() => navigate("/register")}
                    className="w-full py-2.5 bg-foreground text-background rounded-full text-sm"
                  >
                    Sign up
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default NavBar
