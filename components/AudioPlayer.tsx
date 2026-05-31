'use client'

import { useRef, useState, useEffect } from 'react'
import { Play, Pause } from 'lucide-react'

interface AudioPlayerProps {
  audioUrl: string
  title?: string
  subtitle?: string
}

export default function AudioPlayer({ audioUrl, title = 'Dengarkan Pelafalan', subtitle = 'Penutur Asli' }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleLoadedMetadata = () => {
      setDuration(audio.duration)
      setIsLoading(false)
    }

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime)
    }

    const handleEnded = () => {
      setIsPlaying(false)
    }

    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [])

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  // Generate waveform bars based on duration
  const barCount = 30
  const bars = Array.from({ length: barCount }).map((_, i) => {
    const isActive = (i / barCount) * 100 < (currentTime / duration) * 100
    const height = Math.random() * 60 + 20 // Random height between 20-80%
    return { isActive, height }
  })

  return (
    <div className="w-full bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-6 border border-primary/20">
      <audio ref={audioRef} src={audioUrl} />
      
      <div className="mb-4">
        <p className="text-sm font-medium text-foreground/60">{title}</p>
        <p className="text-xs text-foreground/50">{subtitle}</p>
      </div>

      <div className="flex items-center gap-4">
        {/* Play Button */}
        <button
          onClick={togglePlay}
          disabled={isLoading}
          className="flex-shrink-0 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          {isPlaying ? (
            <Pause size={24} fill="currentColor" />
          ) : (
            <Play size={24} fill="currentColor" className="ml-1" />
          )}
        </button>

        {/* Waveform Visualization */}
        <div className="flex-1 flex items-center gap-1 h-12 justify-center">
          {bars.map((bar, i) => (
            <div
              key={i}
              className={`flex-1 rounded-full transition-all duration-100 ${
                bar.isActive ? 'bg-primary' : 'bg-foreground/20'
              }`}
              style={{ height: `${bar.height}%` }}
            />
          ))}
        </div>

        {/* Duration */}
        <div className="text-xs text-foreground/60 whitespace-nowrap font-mono">
          {Math.floor(currentTime / 60)}:{String(Math.floor(currentTime % 60)).padStart(2, '0')} /
          {duration > 0 && ` ${Math.floor(duration / 60)}:${String(Math.floor(duration % 60)).padStart(2, '0')}`}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-3 h-1 bg-foreground/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-primary transition-all duration-100"
          style={{ width: duration > 0 ? `${(currentTime / duration) * 100}%` : '0%' }}
        />
      </div>
    </div>
  )
}
