"use client"

import { useState, useContext } from "react"
import axios from "axios"
import { Settings, LogOut } from "lucide-react"
import { AuthContext } from "../../context/AuthContext"

export default function SettingsDashboard() {
  const { user, setUser } = useContext(AuthContext)
  const [newEmail, setNewEmail] = useState("")
  const [newUsername, setNewUsername] = useState("")
  const [password, setPassword] = useState("")
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [showPassword, setShowPassword] = useState(false)

  const handleLogout = async () => {
    try {
      await axios.post("https://api.paid.johnzee.site/api/auth/logout", {}, { withCredentials: true })
      setUser(null)
    } catch (err) {
      console.error(err)
    }
  }

  const handleUserDeletion = async () => {
    try {
      await axios.post("https://api.paid.johnzee.site/api/auth/deleteUser", {}, { withCredentials: true })
      setUser(null)
    } catch (err) {
      console.error(err)
    }
  }

  const handleEditEmail = async () => {
    try {
      const res = await axios.put(
        "https://api.paid.johnzee.site/api/auth/editEmail",
        { email: newEmail },
        { withCredentials: true },
      )
      setUser((prev) => ({ ...prev, email: res.data.email }))
      alert("Email updated!")
    } catch (err) {
      console.error(err)
      alert("Failed to update email")
    }
  }

  const handleEditUsername = async () => {
    try {
      const res = await axios.put(
        "https://api.paid.johnzee.site/api/auth/editUsername",
        { username: newUsername },
        { withCredentials: true },
      )
      setUser((prev) => ({ ...prev, username: res.data.username }))
      alert("Username updated!")
    } catch (err) {
      console.error(err)
      alert("Failed to update username")
    }
  }

  const handleEditPassword = async () => {
    try {
      await axios.put("https://api.paid.johnzee.site/api/auth/editPassword", { password }, { withCredentials: true })
      setPassword("")
      alert("Password updated!")
    } catch (err) {
      console.error(err)
      alert("Failed to update password")
    }
  }

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    if (!selectedFile) return
    setFile(selectedFile)
    const reader = new FileReader()
    reader.onloadend = () => setPreview(reader.result)
    reader.readAsDataURL(selectedFile)
  }

  const handleEditProfilePic = async () => {
    if (!file) return alert("Select a file first")
    const formData = new FormData()
    formData.append("profile_pic", file)
    try {
      const res = await axios.post("https://api.paid.johnzee.site/api/auth/editPic", formData, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      })
      setUser((prev) => ({ ...prev, profile_pic: res.data.profile_pic }))
      setFile(null)
      setPreview(null)
      alert("Profile picture updated!")
    } catch (err) {
      console.error(err)
      alert("Failed to update profile picture")
    }
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="font-serif text-2xl lg:text-3xl text-foreground mb-1">Settings</h1>
        <p className="text-muted-foreground text-sm">Manage your account and preferences</p>
      </div>

      <div className="space-y-6 max-w-2xl">
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
            <Settings size={18} className="text-foreground" />
            <h2 className="text-foreground font-medium">Account Settings</h2>
          </div>

          <div className="space-y-5">
            {/* Email */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-lg bg-muted">
              <div className="flex-1">
                <p className="text-foreground font-medium text-sm">Email Address</p>
                <p className="text-muted-foreground text-xs mt-0.5">Your login email</p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="Enter new email"
                  className="px-3 py-2 w-full sm:w-48 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-foreground/10"
                />
                <button
                  onClick={handleEditEmail}
                  className="px-4 py-2 bg-foreground text-background rounded-lg text-sm hover:bg-foreground/90 transition-colors whitespace-nowrap"
                >
                  Update
                </button>
              </div>
            </div>

            {/* Username */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-lg bg-muted">
              <div className="flex-1">
                <p className="text-foreground font-medium text-sm">Username</p>
                <p className="text-muted-foreground text-xs mt-0.5">Your public username</p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  placeholder="Enter new username"
                  className="px-3 py-2 w-full sm:w-48 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-foreground/10"
                />
                <button
                  onClick={handleEditUsername}
                  className="px-4 py-2 bg-foreground text-background rounded-lg text-sm hover:bg-foreground/90 transition-colors whitespace-nowrap"
                >
                  Update
                </button>
              </div>
            </div>

            {/* Profile Pic */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-lg bg-muted">
              <div className="flex-1">
                <p className="text-foreground font-medium text-sm">Profile Picture</p>
                <p className="text-muted-foreground text-xs mt-0.5">Your avatar</p>
              </div>
              <div className="flex items-center gap-3">
                <label className="cursor-pointer">
                  <input type="file" onChange={handleFileChange} className="sr-only" />
                  <div className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center overflow-hidden hover:border-foreground/30 transition-colors">
                    {preview ? (
                      <img src={preview || "/placeholder.svg"} alt="preview" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-muted-foreground text-lg">+</span>
                    )}
                  </div>
                </label>
                <button
                  onClick={handleEditProfilePic}
                  className="px-4 py-2 bg-foreground text-background rounded-lg text-sm hover:bg-foreground/90 transition-colors"
                >
                  Upload
                </button>
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-lg bg-muted">
              <div className="flex-1">
                <p className="text-foreground font-medium text-sm">Password</p>
                <p className="text-muted-foreground text-xs mt-0.5">Update your password</p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="New password"
                  className="px-3 py-2 w-full sm:w-48 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-foreground/10"
                />
                <button
                  onClick={handleEditPassword}
                  className="px-4 py-2 bg-foreground text-background rounded-lg text-sm hover:bg-foreground/90 transition-colors whitespace-nowrap"
                >
                  Update
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <LogOut size={18} className="text-red-600" />
            <h2 className="text-red-600 font-medium">Danger Zone</h2>
          </div>
          <div className="space-y-2">
            <button
              onClick={handleLogout}
              className="w-full text-left p-3 rounded-lg hover:bg-red-100 transition-colors"
            >
              <p className="text-foreground font-medium text-sm">Logout All Sessions</p>
              <p className="text-red-600 text-xs mt-0.5">Sign out from all devices</p>
            </button>
            <button
              onClick={handleUserDeletion}
              className="w-full text-left p-3 rounded-lg hover:bg-red-100 transition-colors"
            >
              <p className="text-foreground font-medium text-sm">Delete Account</p>
              <p className="text-red-600 text-xs mt-0.5">Permanently delete your account and data</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
