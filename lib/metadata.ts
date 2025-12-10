import { parseBlob } from 'music-metadata-browser'

export async function extractCoverArt(file: File): Promise<string | null> {
    try {
        const metadata = await parseBlob(file)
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
