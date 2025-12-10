"use client"

import * as React from "react"
import { Music } from "lucide-react"
import { ModeToggle } from "@/components/mode-toggle"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PlayerControls } from "@/components/PlayerControls"
import { Playlist } from "@/components/Playlist"
import { FileLoader } from "@/components/FileLoader"
import { AudioPlayer } from "@/components/AudioPlayer"
import { GlobalSearch } from "@/components/GlobalSearch"
import { NewDemo } from "@/components/NewDemo"
import { usePlayerStore } from "@/store/usePlayerStore"
import { extractCoverArt } from "@/lib/metadata"

export default function Home() {
  const { tracks, currentTrackIndex } = usePlayerStore()
  const [currentTime, setCurrentTime] = React.useState(0)
  const [duration, setDuration] = React.useState(0)
  const [coverArt, setCoverArt] = React.useState<string | null>(null)
  const audioRef = React.useRef<HTMLAudioElement>(null)

  const currentTrack = tracks[currentTrackIndex]

  // Extract cover art when track changes
  React.useEffect(() => {
    if (currentTrack?.file) {
      extractCoverArt(currentTrack.file).then(setCoverArt)
    } else {
      setCoverArt(null)
    }
  }, [currentTrack])

  const handleSeek = (value: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value
      setCurrentTime(value)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="flex items-center justify-between p-4 md:p-6 border-b border-border/40 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-primary text-primary-foreground p-2 rounded-lg">
            <Music className="h-5 w-5 md:h-6 md:w-6" />
          </div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight">MusePlayer</h1>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <FileLoader />
          <ModeToggle />
        </div>
      </header>

      <main className="flex-1 p-4 md:p-6">
        <Tabs defaultValue="local" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-6">
            <TabsTrigger value="local">Local Music</TabsTrigger>
            <TabsTrigger value="global">Global Search</TabsTrigger>
            <TabsTrigger value="globals">Demo Tab</TabsTrigger>
          </TabsList>

          <TabsContent value="local" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {/* Main Player Area */}
              <Card className="md:col-span-2 p-4 md:p-6 flex flex-col justify-center items-center bg-card/50 backdrop-blur-sm border-muted relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 -z-10" />

                <div className="w-full max-w-[280px] md:max-w-md aspect-square bg-muted rounded-2xl mb-6 md:mb-8 shadow-2xl flex items-center justify-center relative overflow-hidden group">
                  {coverArt ? (
                    <img
                      src={coverArt}
                      alt={currentTrack?.name || "Album art"}
                      className="w-full h-full object-cover"
                    />
                  ) : currentTrack ? (
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 animate-pulse flex items-center justify-center">
                      <Music className="h-16 w-16 md:h-24 md:w-24 text-muted-foreground/50" />
                    </div>
                  ) : (
                    <Music className="h-16 w-16 md:h-24 md:w-24 text-muted-foreground/50" />
                  )}
                </div>

                <div className="text-center mb-6 md:mb-8 w-full max-w-md px-4">
                  <h2 className="text-xl md:text-2xl font-bold truncate mb-2">
                    {currentTrack?.name || "No Track Selected"}
                  </h2>
                  <p className="text-sm md:text-base text-muted-foreground">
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
              <Card className="h-[500px] md:h-full overflow-hidden bg-card/50 backdrop-blur-sm border-muted">
                <div className="p-4 h-full flex flex-col">
                  <h3 className="font-semibold mb-4 flex items-center gap-2 text-sm md:text-base">
                    <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-xs md:text-sm">
                      {tracks.length}
                    </span>
                    Tracks
                  </h3>
                  <div className="flex-1 overflow-hidden">
                    <Playlist />
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="global" className="mt-0">
            <GlobalSearch />
          </TabsContent>
          <TabsContent value="globals" className="mt-0">
            <NewDemo />
          </TabsContent>
        </Tabs>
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
