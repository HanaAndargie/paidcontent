"use client"

import { useState } from "react"
import axios from "axios"
import { Upload, X, Video, Loader } from "lucide-react"
import NavBar from "../components/NavBar"

export default function ContentUpload() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    contentType: "video",
    requiredPlan: "premium",
  })
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState(false)

  const plans = [
    { value: "premium", label: "Premium" },
    { value: "free", label: "Free" },
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    if (selectedFile) {
      setFile(selectedFile)

      if (selectedFile.type.startsWith("video/")) {
        const reader = new FileReader()
        reader.onloadend = () => setPreview(reader.result)
        reader.readAsDataURL(selectedFile)
      } else {
        setPreview(null)
      }
    }
  }

  const removeFile = () => {
    setFile(null)
    setPreview(null)
  }

  const handleSubmit = async () => {
    if (!file) {
      alert("Please select a file to upload")
      return
    }

    setUploading(true)
    setUploadSuccess(false)

    try {
      const formDataToSend = new FormData()
      formDataToSend.append("title", formData.title)
      formDataToSend.append("description", formData.description)
      formDataToSend.append("contentType", formData.contentType)
      formDataToSend.append("requiredPlan", formData.requiredPlan)
      formDataToSend.append("file", file)

      await axios.post("https://api.paid.johnzee.site/api/content/add", formDataToSend, { withCredentials: true })

      setUploadSuccess(true)
      setFormData({
        title: "",
        description: "",
        contentType: "video",
        requiredPlan: "premium",
      })
      setFile(null)
      setPreview(null)
      setTimeout(() => setUploadSuccess(false), 3000)
    } catch (error) {
      console.error("Upload error:", error)
      alert(error.response?.data?.message || "Failed to upload content. Please try again.")
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <div className="max-w-2xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-10">
          <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-2">Upload Content</h1>
          <p className="text-muted-foreground">Share your content with your subscribers</p>
        </div>

        <div className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm text-foreground mb-2">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter content title"
              className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground/20 transition-all"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm text-foreground mb-2">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={4}
              placeholder="Describe your content"
              className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground/20 transition-all resize-none"
            />
          </div>

          {/* Plan Selection */}
          <div>
            <label className="block text-sm text-foreground mb-2">
              Access Level <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              {plans.map((plan) => (
                <button
                  key={plan.value}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, requiredPlan: plan.value }))}
                  className={`px-4 py-3 rounded-lg text-sm font-medium border transition-all ${
                    formData.requiredPlan === plan.value
                      ? "bg-foreground text-background border-foreground"
                      : "bg-card border-border text-foreground hover:border-foreground/30"
                  }`}
                >
                  {plan.label}
                </button>
              ))}
            </div>
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm text-foreground mb-2">
              Upload File <span className="text-red-500">*</span>
            </label>

            {!file ? (
              <label className="block cursor-pointer">
                <div className="bg-card border-2 border-dashed border-border rounded-xl p-12 text-center hover:border-foreground/30 transition-colors">
                  <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
                  <p className="text-foreground font-medium mb-1">Click to upload</p>
                  <p className="text-muted-foreground text-sm">Videos of any type are supported</p>
                </div>
                <input type="file" onChange={handleFileChange} accept="video/*" className="hidden" />
              </label>
            ) : (
              <div className="bg-card border border-border rounded-xl p-4">
                {preview && formData.contentType === "video" && (
                  <video src={preview} controls className="w-full h-48 rounded-lg mb-4 bg-surface-dark" />
                )}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                      <Video className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-foreground text-sm font-medium">{file.name}</p>
                      <p className="text-muted-foreground text-xs">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={removeFile}
                    className="p-2 hover:bg-muted rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-muted-foreground" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Success Message */}
          {uploadSuccess && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-green-700 text-sm font-medium">Content uploaded successfully!</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={uploading}
            className="w-full py-3.5 bg-foreground text-background rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {uploading ? (
              <>
                <Loader className="w-4 h-4 animate-spin" />
                Uploading...
              </>
            ) : (
              "Upload Content"
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
