"use client"

import * as React from "react"
import { Search, Music } from "lucide-react"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { usePlayerStore } from "@/store/usePlayerStore"
import { cn } from "@/lib/utils"

import { toast } from "sonner"

export function Playlist() {
    const { tracks, currentTrackIndex, playTrack, isPlaying } = usePlayerStore()
    const [searchQuery, setSearchQuery] = React.useState("")

    const filteredTracks = tracks.filter((track) =>
        track.name.toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <div className="flex flex-col h-full gap-4">
            <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search tracks..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8"
                />
            </div>
            <ScrollArea className="flex-1 rounded-md border p-4">
                {filteredTracks.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-40 text-muted-foreground">
                        <Music className="h-8 w-8 mb-2 opacity-50" />
                        <p>No tracks found</p>
                    </div>
                ) : (
                    <div className="space-y-2">
                        {filteredTracks.map((track, index) => {
                            // Find original index in the main tracks array
                            const originalIndex = tracks.indexOf(track)
                            const isCurrent = originalIndex === currentTrackIndex
                            const handlePlayTrack = (index: number) => {
                                playTrack(index)
                                toast.success("Playing : " + track.name)

                            }


                            return (
                                <div
                                    key={index}
                                    onClick={() => handlePlayTrack(originalIndex)}
                                    className={cn(
                                        "flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors hover:bg-accent",
                                        isCurrent && "bg-accent text-accent-foreground"
                                    )}
                                >
                                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary">
                                        {isCurrent && isPlaying ? (
                                            <div className="flex gap-0.5 items-end h-3">
                                                <span className="w-0.5 h-full bg-primary animate-[music-bar_1s_ease-in-out_infinite]" />
                                                <span className="w-0.5 h-2 bg-primary animate-[music-bar_1.2s_ease-in-out_infinite_0.1s]" />
                                                <span className="w-0.5 h-3 bg-primary animate-[music-bar_0.8s_ease-in-out_infinite_0.2s]" />
                                            </div>
                                        ) : (
                                            <Music className="h-4 w-4" />
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium truncate">{track.name}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
            </ScrollArea>
        </div>
    )
}
