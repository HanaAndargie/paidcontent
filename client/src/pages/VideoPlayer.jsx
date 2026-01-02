"use client"

import { useState, useRef, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import axios from "axios"
import { Play, Pause, ArrowLeft, Volume2, VolumeX, Maximize, SkipBack, SkipForward, Settings } from "lucide-react"

export default function VideoPlayerPage() {
  const { username, contentId } = useParams()
  const navigate = useNavigate()

  const [videoURL, setVideoURL] = useState("")
  const [playing, setPlaying] = useState(false)
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [muted, setMuted] = useState(false)
  const [showControls, setShowControls] = useState(true)
  const [showSettings, setShowSettings] = useState(false)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [restricted, setRestricted] = useState(false)

  const videoRef = useRef(null)
  const containerRef = useRef(null)
  const timeoutRef = useRef(null)

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        setLoading(true)
        const result = await axios.get(`https://api.paid.johnzee.site/api/content/${username}/${contentId}`, {
          withCredentials: true,
        })
        if (result.status === 200 && result.data.url) {
          setVideoURL(result.data.url)
        }
      } catch (err) {
        setRestricted(true)
        console.error("Error fetching video:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchVideo()
  }, [username, contentId])

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }
    document.addEventListener("fullscreenchange", handleFullscreenChange)
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange)
  }, [])

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!videoRef.current || e.target.tagName === "INPUT") return
      if (e.key === " " || e.key === "k") {
        e.preventDefault()
        togglePlay()
      } else if (e.key === "ArrowLeft") {
        e.preventDefault()
        skip(-5)
      } else if (e.key === "ArrowRight") {
        e.preventDefault()
        skip(5)
      } else if (e.key === "j") {
        e.preventDefault()
        skip(-10)
      } else if (e.key === "l") {
        e.preventDefault()
        skip(10)
      } else if (e.key === "m") {
        toggleMute()
      } else if (e.key === "f") {
        toggleFullscreen()
      }
    }
    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [playing])

  const togglePlay = () => {
    if (!videoRef.current) return
    playing ? videoRef.current.pause() : videoRef.current.play()
  }

  const skip = (seconds) => {
    if (!videoRef.current) return
    videoRef.current.currentTime = Math.max(0, Math.min(duration, currentTime + seconds))
  }

  const handleTimeUpdate = () => {
    const vid = videoRef.current
    if (!vid) return
    setCurrentTime(vid.currentTime)
    setProgress((vid.currentTime / vid.duration) * 100)
    setDuration(vid.duration)
  }

  const handleProgressChange = (e) => {
    const vid = videoRef.current
    if (!vid) return
    const newTime = (e.target.value / 100) * vid.duration
    vid.currentTime = newTime
    setProgress(e.target.value)
  }

  const handleVolumeChange = (e) => {
    const newVolume = Number.parseFloat(e.target.value)
    setVolume(newVolume)
    if (videoRef.current) {
      videoRef.current.volume = newVolume
      setMuted(newVolume === 0)
    }
  }

  const toggleMute = () => {
    if (!videoRef.current) return
    const newMuted = !muted
    setMuted(newMuted)
    videoRef.current.muted = newMuted
  }

  const toggleFullscreen = async () => {
    if (!containerRef.current) return
    try {
      !document.fullscreenElement ? await containerRef.current.requestFullscreen() : await document.exitFullscreen()
    } catch (err) {
      console.error("Fullscreen error:", err)
    }
  }

  const handlePlaybackRateChange = (rate) => {
    if (!videoRef.current) return
    videoRef.current.playbackRate = rate
    setPlaybackRate(rate)
    setShowSettings(false)
  }

  const handleMouseMove = () => {
    setShowControls(true)
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    if (playing) {
      timeoutRef.current = setTimeout(() => setShowControls(false), 3000)
    }
  }

  const formatTime = (time) => {
    if (!time || isNaN(time)) return "0:00"
    const mins = Math.floor(time / 60)
    const secs = Math.floor(time % 60)
      .toString()
      .padStart(2, "0")
    return `${mins}:${secs}`
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      {!isFullscreen && (
        <div className="bg-card border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-10">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-muted rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-foreground font-medium truncate">{username}'s Video</h1>
        </div>
      )}

      {/* Main Content */}
      <div
        className={`flex-1 ${isFullscreen ? "bg-surface-dark" : "bg-surface-dark flex items-center justify-center py-8"}`}
      >
        <div className={`${isFullscreen ? "w-full h-full" : "max-w-5xl mx-auto px-4 w-full"}`}>
          {loading && (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-10 h-10 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
              <div className="text-muted-foreground mt-4">Loading...</div>
            </div>
          )}

          {!loading && restricted && (
            <div className="flex flex-col items-center justify-center py-32 text-surface-dark-foreground">
              <p className="text-lg font-medium mb-4">Something went wrong, please try again</p>
            </div>
          )}

          {!loading && videoURL && (
            <div
              ref={containerRef}
              className={`relative bg-surface-dark ${isFullscreen ? "w-full h-full" : "rounded-xl overflow-hidden"} group`}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => playing && setShowControls(false)}
              onTouchStart={() => setShowControls(true)}
            >
              <video
                ref={videoRef}
                src={videoURL}
                onTimeUpdate={handleTimeUpdate}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onClick={togglePlay}
                className={`w-full ${isFullscreen ? "h-full object-contain" : "aspect-video"} cursor-pointer`}
                playsInline
              />

              {/* Center Play Button */}
              {!playing && (
                <button
                  onClick={togglePlay}
                  className="absolute inset-0 flex items-center justify-center bg-surface-dark/20 transition-opacity"
                >
                  <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center bg-accent hover:bg-accent/90 rounded-full shadow-2xl transition-all hover:scale-105">
                    <Play className="w-8 h-8 md:w-10 md:h-10 ml-1 text-foreground" fill="currentColor" />
                  </div>
                </button>
              )}

              {/* Controls */}
              <div
                className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-surface-dark/95 via-surface-dark/60 to-transparent transition-opacity duration-300 ${
                  showControls || !playing ? "opacity-100" : "opacity-0"
                }`}
              >
                {/* Progress Bar */}
                <div className="px-4 pt-4 pb-2">
                  <div className="relative h-1 bg-surface-dark-foreground/30 rounded-full group/progress hover:h-1.5 transition-all cursor-pointer">
                    <div className="absolute h-full bg-accent rounded-full" style={{ width: `${progress}%` }}></div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="0.1"
                      value={progress}
                      onChange={handleProgressChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Control Buttons */}
                <div className="px-4 pb-4 flex items-center justify-between text-surface-dark-foreground">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={togglePlay}
                      className="p-2 hover:bg-surface-dark-foreground/20 rounded-full transition-colors"
                    >
                      {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    </button>
                    <button
                      onClick={() => skip(-10)}
                      className="hidden md:block p-2 hover:bg-surface-dark-foreground/20 rounded-full transition-colors"
                    >
                      <SkipBack className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => skip(10)}
                      className="hidden md:block p-2 hover:bg-surface-dark-foreground/20 rounded-full transition-colors"
                    >
                      <SkipForward className="w-5 h-5" />
                    </button>

                    <div className="hidden md:flex items-center gap-1">
                      <button
                        onClick={toggleMute}
                        className="p-2 hover:bg-surface-dark-foreground/20 rounded-full transition-colors"
                      >
                        {muted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                      </button>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={muted ? 0 : volume}
                        onChange={handleVolumeChange}
                        className="w-16 h-1 bg-surface-dark-foreground/30 rounded-full cursor-pointer"
                      />
                    </div>

                    <span className="text-xs ml-2 tabular-nums">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={toggleMute}
                      className="md:hidden p-2 hover:bg-surface-dark-foreground/20 rounded-full transition-colors"
                    >
                      {muted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                    </button>

                    <div className="relative">
                      <button
                        onClick={() => setShowSettings(!showSettings)}
                        className="p-2 hover:bg-surface-dark-foreground/20 rounded-full transition-colors"
                      >
                        <Settings className="w-5 h-5" />
                      </button>
                      {showSettings && (
                        <div className="absolute bottom-12 right-0 bg-card border border-border rounded-lg py-1 min-w-[140px] shadow-xl">
                          <div className="text-xs text-muted-foreground px-3 py-1.5">Speed</div>
                          {[0.5, 0.75, 1, 1.25, 1.5, 2].map((rate) => (
                            <button
                              key={rate}
                              onClick={() => handlePlaybackRateChange(rate)}
                              className={`w-full text-left px-3 py-1.5 text-sm hover:bg-muted ${
                                playbackRate === rate ? "text-foreground bg-muted" : "text-muted-foreground"
                              }`}
                            >
                              {rate === 1 ? "Normal" : `${rate}x`}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      onClick={toggleFullscreen}
                      className="p-2 hover:bg-surface-dark-foreground/20 rounded-full transition-colors"
                    >
                      <Maximize className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
