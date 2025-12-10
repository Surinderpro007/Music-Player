import { parseBuffer } from 'music-metadata'

export async function extractCoverArt(file: File): Promise<string | null> {
    try {
        // Convert File to Buffer for music-metadata
        const arrayBuffer = await file.arrayBuffer()
        const buffer = new Uint8Array(arrayBuffer)

        const metadata = await parseBuffer(buffer, { mimeType: file.type })
        const picture = metadata.common.picture?.[0]

        if (picture) {
            const blob = new Blob([new Uint8Array(picture.data)], { type: picture.format })
            return URL.createObjectURL(blob)
        }

        return null
    } catch (error) {
        console.error('Error extracting cover art:', error)
        return null
    }
}
