/**
 * GitHub Pages has no image server, so images are resized by Unsplash's CDN.
 * Local images are served as they are, so export them at a sensible size.
 */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("https://images.unsplash.com/")) {
    return src.replace(/([?&])w=\d+/, `$1w=${width}`).replace(/([?&])q=\d+/, `$1q=${quality ?? 75}`);
  }
  return `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${src}?w=${width}`;
}
