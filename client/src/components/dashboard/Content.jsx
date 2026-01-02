"use client"

import axios from "axios"
import { useContext, useEffect, useState } from "react"
import { AuthContext } from "../../context/AuthContext"
import { X } from "lucide-react"

export default function ContentDashboard() {
  const { user } = useContext(AuthContext)
  const [videos, setVideos] = useState([])

  const [editingVideo, setEditingVideo] = useState(null)
  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    requiredPlan: "",
  })

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await axios.get(`https://api.paid.johnzee.site/api/content/${user.username}/all`, {
          withCredentials: true,
        })
        setVideos(res.data)
      } catch (err) {
        console.error("Failed to fetch videos:", err)
      }
    }

    if (user?.username) fetchVideos()
  }, [user])

  const handleContentDeletion = async (id) => {
    try {
      await axios.delete(`https://api.paid.johnzee.site/api/content/delete/${id}`, {
        withCredentials: true,
      })
      setVideos((prev) => prev.filter((v) => v._id !== id))
    } catch (err) {
      console.error("Failed to delete the video:", err)
    }
  }

  const handleEditClick = (video) => {
    setEditingVideo(video)
    setEditForm({
      title: video.title,
      description: video.description || "",
      requiredPlan: video.requiredPlan || "free",
    })
  }

  const handleEditChange = (e) => {
    const { name, value } = e.target
    setEditForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleEditSubmit = async () => {
    try {
      const res = await axios.put(`https://api.paid.johnzee.site/api/content/edit/${editingVideo._id}`, editForm, {
        withCredentials: true,
      })
      setVideos((prev) => prev.map((v) => (v._id === res.data._id ? res.data : v)))
      setEditingVideo(null)
    } catch (err) {
      console.error("Failed to update content:", err)
    }
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="font-serif text-2xl lg:text-3xl text-foreground mb-1">Content Library</h1>
        <p className="text-muted-foreground text-sm">Manage your uploaded content</p>
      </div>

      <section>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h2 className="text-sm uppercase tracking-wider text-muted-foreground">Your Videos</h2>
        </div>

        <div className="space-y-4">
          {videos.map((video) => (
            <div
              key={video._id}
              className="bg-card border border-border rounded-xl p-4 hover:shadow-sm transition-shadow"
            >
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Thumbnail */}
                <div className="relative flex-shrink-0 rounded-lg overflow-hidden bg-muted w-full sm:w-40 h-28">
                  <img src={video.thumbnailUrl || "/placeholder.svg"} alt="" className="w-full h-full object-cover" />
                </div>

                {/* Video Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-foreground font-medium truncate">{video.title}</h3>
                      <p className="text-muted-foreground text-sm mt-1">
                        {new Date(video.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                      <span
                        className={`inline-block text-xs px-2 py-1 rounded-full mt-2 ${
                          video.requiredPlan === "premium"
                            ? "bg-accent/20 text-accent"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {video.requiredPlan}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditClick(video)}
                        className="px-4 py-2 text-sm border border-border rounded-lg hover:bg-muted transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleContentDeletion(video._id)}
                        className="px-4 py-2 text-sm text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {videos.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">No content uploaded yet</div>
          )}
        </div>
      </section>

      {/* Edit Modal */}
      {editingVideo && (
        <div className="fixed inset-0 bg-foreground/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-2xl p-6 w-full max-w-lg border border-border">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-xl text-foreground">Edit Content</h2>
              <button onClick={() => setEditingVideo(null)} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-foreground mb-2">Title</label>
                <input
                  type="text"
                  name="title"
                  value={editForm.title}
                  onChange={handleEditChange}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-foreground/10"
                />
              </div>
              <div>
                <label className="block text-sm text-foreground mb-2">Description</label>
                <textarea
                  name="description"
                  value={editForm.description}
                  onChange={handleEditChange}
                  rows={3}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-foreground/10 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm text-foreground mb-2">Access</label>
                <select
                  name="requiredPlan"
                  value={editForm.requiredPlan}
                  onChange={handleEditChange}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-foreground/10"
                >
                  <option value="free">Free</option>
                  <option value="premium">Premium</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setEditingVideo(null)}
                className="flex-1 px-4 py-2.5 border border-border rounded-full text-foreground hover:bg-muted transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleEditSubmit}
                className="flex-1 px-4 py-2.5 bg-foreground text-background rounded-full hover:bg-foreground/90 transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
