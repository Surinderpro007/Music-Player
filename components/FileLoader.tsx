"use client"

import * as React from "react"
import { FolderOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { usePlayerStore, Track } from "@/store/usePlayerStore"

export function FileLoader() {
    const { setTracks } = usePlayerStore()
    const inputRef = React.useRef<HTMLInputElement>(null)

    const handleFolderSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files
        if (!files) return

        const audioFiles: Track[] = []

        Array.from(files).forEach((file) => {
            if (file.type.startsWith("audio/") || file.name.endsWith(".mp3") || file.name.endsWith(".wav") || file.name.endsWith(".flac")) {
                audioFiles.push({
                    name: file.name.replace(/\.[^/.]+$/, ""), // Remove extension
                    url: URL.createObjectURL(file),
                    file: file
                })
            }
        })

        if (audioFiles.length > 0) {
            setTracks(audioFiles)
        }
    }

    return (
        <div className="flex items-center gap-2">
            <input
                type="file"
                ref={inputRef}
                onChange={handleFolderSelect}
                className="hidden"
                // @ts-expect-error webkitdirectory is not standard but supported
                webkitdirectory=""
                directory=""
                multiple
            />
            <Button onClick={() => inputRef.current?.click()} variant="outline">
                <FolderOpen className="mr-2 h-4 w-4" />
                Open Folder
            </Button>
        </div>
    )
}
