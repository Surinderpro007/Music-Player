import { create } from 'zustand'

export interface Track {
    name: string
    url: string
    file?: File
}

interface PlayerState {
    tracks: Track[]
    currentTrackIndex: number
    isPlaying: boolean
    volume: number
    setTracks: (tracks: Track[]) => void
    playTrack: (index: number) => void
    play: () => void
    pause: () => void
    next: () => void
    prev: () => void
    setVolume: (volume: number) => void
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
    tracks: [],
    currentTrackIndex: 0,
    isPlaying: false,
    volume: 1,
    setTracks: (tracks) => set({ tracks, currentTrackIndex: 0, isPlaying: false }),
    playTrack: (index) => {
        const { tracks } = get()
        if (index >= 0 && index < tracks.length) {
            set({ currentTrackIndex: index, isPlaying: true })
        }
    },
    play: () => set({ isPlaying: true }),
    pause: () => set({ isPlaying: false }),
    next: () => {
        const { currentTrackIndex, tracks } = get()
        if (currentTrackIndex < tracks.length - 1) {
            set({ currentTrackIndex: currentTrackIndex + 1, isPlaying: true })
        }
    },
    prev: () => {
        const { currentTrackIndex } = get()
        if (currentTrackIndex > 0) {
            set({ currentTrackIndex: currentTrackIndex - 1, isPlaying: true })
        }
    },
    setVolume: (volume) => set({ volume }),
}))
