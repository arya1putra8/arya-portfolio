import { parseVideoUrl } from "@/lib/video";

export function VideoPlayer({ url }: { url: string }) {
  const video = parseVideoUrl(url);
  if (!video) return null;

  if (video.kind === "youtube" || video.kind === "vimeo") {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black">
        <iframe
          src={video.embedUrl}
          title="Video"
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <video
      src={video.src}
      controls
      playsInline
      className="aspect-video w-full rounded-lg bg-black"
    />
  );
}
