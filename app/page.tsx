"use client"

import * as React from "react"
import { Music } from "lucide-react"
import { ModeToggle } from "@/components/mode-toggle"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { PlayerControls } from "@/components/PlayerControls"
import { Playlist } from "@/components/Playlist"
import { FileLoader } from "@/components/FileLoader"
import { AudioPlayer } from "@/components/AudioPlayer"
import { usePlayerStore } from "@/store/usePlayerStore"

export default function Home() {
  const { tracks, currentTrackIndex } = usePlayerStore()
  const [currentTime, setCurrentTime] = React.useState(0)
  const [duration, setDuration] = React.useState(0)
  const audioRef = React.useRef<HTMLAudioElement>(null)

  const currentTrack = tracks[currentTrackIndex]

  const handleSeek = (value: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value
      setCurrentTime(value)
    }
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary text-primary-foreground p-2 rounded-lg">
            <Music className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">MusePlayer</h1>
        </div>
        <div className="flex items-center gap-4">
          <FileLoader />
          <ModeToggle />
        </div>
      </header>

      <main className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-8rem)]">
        {/* Main Player Area */}
        <Card className="md:col-span-2 p-6 flex flex-col justify-center items-center bg-card/50 backdrop-blur-sm border-muted relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 -z-10" />

          <div className="w-full max-w-md aspect-square bg-muted rounded-2xl mb-8 shadow-2xl flex items-center justify-center relative overflow-hidden group">
            {currentTrack ? (
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 animate-pulse" />
            ) : null}
            <Music className="h-24 w-24 text-muted-foreground/50" />
            {currentTrack && (
              <div className="absolute bottom-4 left-4 right-4 text-center">
                {/* Placeholder for album art or visualization */}
              </div>
            )}
          </div>

          <div className="text-center mb-8 w-full max-w-md">
            <h2 className="text-2xl font-bold truncate mb-2">
              {currentTrack?.name || "No Track Selected"}
            </h2>
            <p className="text-muted-foreground">
              {currentTrack ? "Local Audio File" : "Select a folder to start listening"}
            </p>
          </div>

          <PlayerControls
            currentTime={currentTime}
            duration={duration}
            onSeek={handleSeek}
            className="w-full"
          />
        </Card>

        {/* Playlist Sidebar */}
        <Card className="h-full overflow-hidden bg-card/50 backdrop-blur-sm border-muted">
          <div className="p-4 h-full">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-sm">
                {tracks.length}
              </span>
              Tracks
            </h3>
            <div className="h-[calc(100%-3rem)]">
              <Playlist />
            </div>
          </div>
        </Card>
      </main>

      <AudioPlayer
        ref={audioRef}
        onTimeUpdate={setCurrentTime}
        onDurationChange={setDuration}
        onEnded={() => usePlayerStore.getState().next()}
      />
    </div>
  )
}
