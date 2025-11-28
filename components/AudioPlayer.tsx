"use client"

import * as React from "react"
import { usePlayerStore } from "@/store/usePlayerStore"

interface AudioPlayerProps {
    onTimeUpdate: (currentTime: number) => void
    onDurationChange: (duration: number) => void
    onEnded: () => void
}

export const AudioPlayer = React.forwardRef<HTMLAudioElement, AudioPlayerProps>(
    ({ onTimeUpdate, onDurationChange, onEnded }, ref) => {
        const { tracks, currentTrackIndex, isPlaying, volume } = usePlayerStore()
        const audioRef = React.useRef<HTMLAudioElement | null>(null)

        // Merge refs
        React.useImperativeHandle(ref, () => audioRef.current as HTMLAudioElement)

        const currentTrack = tracks[currentTrackIndex]

        React.useEffect(() => {
            const audio = audioRef.current
            if (!audio) return

            if (isPlaying) {
                audio.play().catch((e) => console.error("Playback failed:", e))
            } else {
                audio.pause()
            }
        }, [isPlaying])

        React.useEffect(() => {
            const audio = audioRef.current
            if (!audio) return
            audio.volume = volume
        }, [volume])

        React.useEffect(() => {
            const audio = audioRef.current
            if (!audio) return

            if (currentTrack) {
                audio.src = currentTrack.url
                if (isPlaying) {
                    audio.play().catch((e) => console.error("Playback failed:", e))
                }
            }
        }, [currentTrack, currentTrackIndex]) // eslint-disable-line react-hooks/exhaustive-deps

        return (
            <audio
                ref={audioRef}
                onTimeUpdate={(e) => onTimeUpdate(e.currentTarget.currentTime)}
                onDurationChange={(e) => onDurationChange(e.currentTarget.duration)}
                onEnded={onEnded}
                className="hidden"
            />
        )
    }
)

AudioPlayer.displayName = "AudioPlayer"
