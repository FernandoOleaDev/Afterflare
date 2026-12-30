// The regular site requests only the visible icons. The optional portable
// build replaces this lookup table with embedded images at compile time.
declare const __AFTERFLARE_MEDIA__: Record<string, string>
const media = import.meta.env.MODE === 'portable' ? __AFTERFLARE_MEDIA__ : null
export const assetURL = (path: string) => (media ? media[path] : import.meta.env.BASE_URL + path)
