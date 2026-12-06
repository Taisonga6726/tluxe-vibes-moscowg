const CaseVideo = ({ src, poster, title }: { src: string; poster?: string | null; title: string }) => (
  <div className="rounded-lg overflow-hidden brand-case-video">
    <video
      src={src}
      poster={poster || undefined}
      controls
      playsInline
      preload="metadata"
      aria-label={`Видеодемонстрация: ${title}`}
      className="block w-full aspect-video"
    />
  </div>
);

export default CaseVideo;
