"use client"

import * as React from "react"
import { Search, Globe, Lock } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"

// Mock data with reliable placeholder images
const mockSearchResults = [
    {
        id: 1,
        title: "Blinding Lights",
        artist: "The Weeknd",
        album: "After Hours",
        image: "https://picsum.photos/seed/blinding-lights/300/300"
    },
    {
        id: 2,
        title: "Shape of You",
        artist: "Ed Sheeran",
        album: "÷",
        image: "https://picsum.photos/seed/shape-of-you/300/300"
    },
    {
        id: 3,
        title: "Someone Like You",
        artist: "Adele",
        album: "21",
        image: "https://picsum.photos/seed/someone-like-you/300/300"
    },
    {
        id: 4,
        title: "Levitating",
        artist: "Dua Lipa",
        album: "Future Nostalgia",
        image: "https://picsum.photos/seed/levitating/300/300"
    },
    {
        id: 5,
        title: "Watermelon Sugar",
        artist: "Harry Styles",
        album: "Fine Line",
        image: "https://picsum.photos/seed/watermelon-sugar/300/300"
    },
    {
        id: 6,
        title: "Bad Guy",
        artist: "Billie Eilish",
        album: "When We All Fall Asleep",
        image: "https://picsum.photos/seed/bad-guy/300/300"
    },
    {
        id: 7,
        title: "Peaches",
        artist: "Justin Bieber",
        album: "Justice",
        image: "https://picsum.photos/seed/peaches/300/300"
    },
    {
        id: 8,
        title: "Stay",
        artist: "The Kid LAROI & Justin Bieber",
        album: "F*ck Love 3",
        image: "https://picsum.photos/seed/stay/300/300"
    },
    {
        id: 9,
        title: "Good 4 U",
        artist: "Olivia Rodrigo",
        album: "Sour",
        image: "https://picsum.photos/seed/good-4-u/300/300"
    },
    {
        id: 10,
        title: "Heat Waves",
        artist: "Glass Animals",
        album: "Dreamland",
        image: "https://picsum.photos/seed/heat-waves/300/300"
    },
    {
        id: 11,
        title: "Shivers",
        artist: "Ed Sheeran",
        album: "=",
        image: "https://picsum.photos/seed/shivers/300/300"
    },
    {
        id: 12,
        title: "Easy On Me",
        artist: "Adele",
        album: "30",
        image: "https://picsum.photos/seed/easy-on-me/300/300"
    },
]

export function GlobalSearch() {
    const [searchQuery, setSearchQuery] = React.useState("")
    const [showDialog, setShowDialog] = React.useState(false)
    const [selectedSong, setSelectedSong] = React.useState<string>("")
    const [failedImages, setFailedImages] = React.useState<Set<number>>(new Set())

    const handleSongClick = (song: typeof mockSearchResults[0]) => {
        setSelectedSong(song.title)
        setShowDialog(true)
    }

    const handleImageError = (songId: number) => {
        setFailedImages(prev => new Set(prev).add(songId))
    }

    const filteredResults = searchQuery
        ? mockSearchResults.filter(song =>
            song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            song.artist.toLowerCase().includes(searchQuery.toLowerCase())
        )
        : []

    return (
        <div className="space-y-4">
            <div className="relative max-w-2xl mx-auto">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Globe className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                <Input
                    placeholder="Search songs globally (Demo)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-10 h-12 text-base"
                />
            </div>

            {searchQuery && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4 mt-6">
                    {filteredResults.length > 0 ? (
                        filteredResults.map((song) => (
                            <Card
                                key={song.id}
                                className="p-3 cursor-pointer hover:bg-accent/50 transition-all hover:scale-105 group"
                                onClick={() => handleSongClick(song)}
                            >
                                <div className="aspect-square bg-muted rounded-lg mb-2 flex items-center justify-center overflow-hidden relative">
                                    {!failedImages.has(song.id) ? (
                                        <img
                                            src={song.image}
                                            alt={song.title}
                                            className="w-full h-full object-cover"
                                            onError={() => handleImageError(song.id)}
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                                            <Globe className="h-12 w-12 text-muted-foreground/50" />
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <Lock className="h-6 w-6 text-white" />
                                    </div>
                                </div>
                                <h3 className="font-semibold text-xs md:text-sm truncate">{song.title}</h3>
                                <p className="text-xs text-muted-foreground truncate">{song.artist}</p>
                            </Card>
                        ))
                    ) : (
                        <div className="col-span-full text-center py-12 text-muted-foreground">
                            <Globe className="h-12 w-12 mx-auto mb-3 opacity-50" />
                            <p>No results found for "{searchQuery}"</p>
                            <p className="text-xs mt-1">Try searching for popular artists or songs</p>
                        </div>
                    )}
                </div>
            )}

            {!searchQuery && (
                <div className="text-center py-12 text-muted-foreground">
                    <Globe className="h-16 w-16 mx-auto mb-4 opacity-30" />
                    <p className="text-lg font-medium">Search for music globally</p>
                    <p className="text-sm mt-2">Type a song or artist name to see results</p>
                </div>
            )}

            <Dialog open={showDialog} onOpenChange={setShowDialog}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Lock className="h-5 w-5 text-destructive" />
                            Feature Not Available
                        </DialogTitle>
                        <DialogDescription className="space-y-3 pt-4">
                            <p>
                                <strong>"{selectedSong}"</strong> cannot be played at this time.
                            </p>
                            <p className="text-sm">
                                Global music streaming requires:
                            </p>
                            <ul className="text-sm list-disc list-inside space-y-1 text-muted-foreground">
                                <li>Music API subscription (Spotify, YouTube Music, etc.)</li>
                                <li>Valid API keys and authentication</li>
                                <li>Premium account for full access</li>
                            </ul>
                            <p className="text-sm font-medium text-primary pt-2">
                                💡 You can still enjoy your local music files!
                            </p>
                        </DialogDescription>
                    </DialogHeader>
                    <div className="flex justify-end gap-2 mt-4">
                        <Button onClick={() => setShowDialog(false)}>
                            Got it
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}
