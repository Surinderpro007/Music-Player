import { create } from 'zustand'

export interface Track {
    name: string
    url: string
    file?: File
}

export type RepeatMode = 'off' | 'one' | 'all'

interface PlayerState {
    tracks: Track[]
    currentTrackIndex: number
    isPlaying: boolean
    volume: number
    isShuffle: boolean
    repeatMode: RepeatMode
    shuffleHistory: number[]
    setTracks: (tracks: Track[]) => void
    playTrack: (index: number) => void
    play: () => void
    pause: () => void
    next: () => void
    prev: () => void
    setVolume: (volume: number) => void
    toggleShuffle: () => void
    toggleRepeat: () => void
}

const getRandomIndex = (max: number, exclude: number): number => {
    if (max <= 1) return 0
    let random
    do {
        random = Math.floor(Math.random() * max)
    } while (random === exclude)
    return random
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
    tracks: [],
    currentTrackIndex: 0,
    isPlaying: false,
    volume: 1,
    isShuffle: false,
    repeatMode: 'off',
    shuffleHistory: [],
    setTracks: (tracks) => set({ tracks, currentTrackIndex: 0, isPlaying: false, shuffleHistory: [] }),
    playTrack: (index) => {
        const { tracks } = get()
        if (index >= 0 && index < tracks.length) {
            set({ currentTrackIndex: index, isPlaying: true })
        }
    },
    play: () => set({ isPlaying: true }),
    pause: () => set({ isPlaying: false }),
    next: () => {
        const { currentTrackIndex, tracks, isShuffle, repeatMode, shuffleHistory } = get()

        if (tracks.length === 0) return

        // If repeat one, stay on current track
        if (repeatMode === 'one') {
            set({ isPlaying: true })
            return
        }

        let nextIndex: number

        if (isShuffle) {
            nextIndex = getRandomIndex(tracks.length, currentTrackIndex)
            set({
                currentTrackIndex: nextIndex,
                isPlaying: true,
                shuffleHistory: [...shuffleHistory, currentTrackIndex]
            })
        } else {
            if (currentTrackIndex < tracks.length - 1) {
                nextIndex = currentTrackIndex + 1
                set({ currentTrackIndex: nextIndex, isPlaying: true })
            } else if (repeatMode === 'all') {
                set({ currentTrackIndex: 0, isPlaying: true })
            }
        }
    },
    prev: () => {
        const { currentTrackIndex, tracks, isShuffle, shuffleHistory } = get()

        if (tracks.length === 0) return

        if (isShuffle && shuffleHistory.length > 0) {
            const prevIndex = shuffleHistory[shuffleHistory.length - 1]
            const newHistory = shuffleHistory.slice(0, -1)
            set({
                currentTrackIndex: prevIndex,
                isPlaying: true,
                shuffleHistory: newHistory
            })
        } else if (currentTrackIndex > 0) {
            set({ currentTrackIndex: currentTrackIndex - 1, isPlaying: true })
        }
    },
    setVolume: (volume) => set({ volume }),
    toggleShuffle: () => {
        const { isShuffle } = get()
        set({ isShuffle: !isShuffle, shuffleHistory: [] })
    },
    toggleRepeat: () => {
        const { repeatMode } = get()
        const modes: RepeatMode[] = ['off', 'one', 'all']
        const currentIndex = modes.indexOf(repeatMode)
        const nextMode = modes[(currentIndex + 1) % modes.length]
        set({ repeatMode: nextMode })
    },
}))
