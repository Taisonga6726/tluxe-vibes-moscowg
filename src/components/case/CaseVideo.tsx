const CaseVideo = ({ src, poster, title }: { src: string; poster?: string | null; title: string }) => (
  <div className="rounded-lg overflow-hidden border border-primary/30 bg-black glow-gold">
    <video
      src={src}
      poster={poster || undefined}
      controls
      playsInline
      preload="metadata"
      aria-label={`Видеодемонстрация: ${title}`}
      className="block w-full aspect-video bg-black"
    />
  </div>
);

export default CaseVideo;
