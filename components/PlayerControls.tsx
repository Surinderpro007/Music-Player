"use client"

import * as React from "react"
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Shuffle, Repeat, Repeat1 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { usePlayerStore } from "@/store/usePlayerStore"
import { cn } from "@/lib/utils"

interface PlayerControlsProps {
    className?: string
    currentTime: number
    duration: number
    onSeek: (value: number) => void
}

export function PlayerControls({ className, currentTime, duration, onSeek }: PlayerControlsProps) {
    const { isPlaying, play, pause, next, prev, volume, setVolume, isShuffle, repeatMode, toggleShuffle, toggleRepeat } = usePlayerStore()

    const formatTime = (time: number) => {
        if (isNaN(time)) return "0:00"
        const minutes = Math.floor(time / 60)
        const seconds = Math.floor(time % 60)
        return `${minutes}:${seconds.toString().padStart(2, "0")}`
    }

    const togglePlay = () => {
        if (isPlaying) {
            pause()
        } else {
            play()
        }
    }

    return (
        <div className={cn("flex flex-col gap-3 md:gap-4 w-full max-w-md mx-auto p-2 md:p-4", className)}>
            <div className="flex flex-col gap-2">
                <Slider
                    value={[currentTime]}
                    max={duration || 100}
                    step={1}
                    onValueChange={(value) => onSeek(value[0])}
                    className="w-full cursor-pointer"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                </div>
            </div>

            <div className="flex items-center justify-center gap-2 md:gap-4">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleShuffle}
                    className={cn(
                        "hover:scale-110 transition-transform h-8 w-8 md:h-10 md:w-10",
                        isShuffle && "text-primary"
                    )}
                >
                    <Shuffle className="h-4 w-4 md:h-5 md:w-5" />
                </Button>
                <Button variant="ghost" size="icon" onClick={prev} className="hover:scale-110 transition-transform h-8 w-8 md:h-10 md:w-10">
                    <SkipBack className="h-5 w-5 md:h-6 md:w-6" />
                </Button>
                <Button
                    size="icon"
                    onClick={togglePlay}
                    className="h-12 w-12 md:h-14 md:w-14 rounded-full shadow-lg hover:scale-105 transition-transform"
                >
                    {isPlaying ? <Pause className="h-5 w-5 md:h-6 md:w-6" /> : <Play className="h-5 w-5 md:h-6 md:w-6 ml-0.5" />}
                </Button>
                <Button variant="ghost" size="icon" onClick={next} className="hover:scale-110 transition-transform h-8 w-8 md:h-10 md:w-10">
                    <SkipForward className="h-5 w-5 md:h-6 md:w-6" />
                </Button>
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleRepeat}
                    className={cn(
                        "hover:scale-110 transition-transform h-8 w-8 md:h-10 md:w-10",
                        repeatMode !== 'off' && "text-primary"
                    )}
                >
                    {repeatMode === 'one' ? (
                        <Repeat1 className="h-4 w-4 md:h-5 md:w-5" />
                    ) : (
                        <Repeat className="h-4 w-4 md:h-5 md:w-5" />
                    )}
                </Button>
            </div>

            <div className="flex items-center gap-2 mt-1 md:mt-2">
                <Button variant="ghost" size="icon" onClick={() => setVolume(volume === 0 ? 1 : 0)} className="h-8 w-8">
                    {volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </Button>
                <Slider
                    value={[volume * 100]}
                    max={100}
                    onValueChange={(value) => setVolume(value[0] / 100)}
                    className="w-20 md:w-24"
                />
            </div>
        </div>
    )
}
