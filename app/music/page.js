export const metadata = {
  title: "Music — G Money",
  description: "Mixes and music by Conrad Gray, aka Dancehall Ambassador.",
};

export default function Music() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <div className="mb-14">
        <h1 className="font-display text-5xl text-ink mb-4">Music</h1>
        <p className="text-ink-muted leading-relaxed max-w-md">
          Dancehall. Reggae. Afrobeats. Whatever the room demands. Streaming on SoundCloud and
          Mixcloud as the Dancehall Ambassador.
        </p>
      </div>

      {/* SoundCloud — Primary */}
      <section className="mb-16">
        <h2 className="text-xs uppercase tracking-widest text-ink-muted mb-5">SoundCloud</h2>
        <div className="rounded-lg overflow-hidden border border-surface">
          <iframe
            width="100%"
            height="450"
            scrolling="no"
            frameBorder="0"
            allow="autoplay"
            src="https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/dancehall-ambassador&color=%23C8A96E&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false&show_teaser=true&visual=true"
            title="Dancehall Ambassador on SoundCloud"
          />
        </div>
        <p className="text-ink-muted/50 text-xs mt-3">
          Full catalog at{" "}
          <a
            href="https://soundcloud.com/dancehall-ambassador"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold/70 hover:text-gold underline underline-offset-2 transition-colors"
          >
            soundcloud.com/dancehall-ambassador
          </a>
        </p>
      </section>

      {/* Mixcloud — Secondary */}
      <section>
        <h2 className="text-xs uppercase tracking-widest text-ink-muted mb-5">Also on Mixcloud</h2>
        <div className="rounded-lg overflow-hidden border border-surface bg-surface">
          <iframe
            width="100%"
            height="120"
            src="https://www.mixcloud.com/widget/iframe/?hide_cover=1&mini=1&feed=%2Fdancehallambassador%2F"
            frameBorder="0"
            title="Dancehall Ambassador on Mixcloud"
          />
        </div>
        <p className="text-ink-muted/50 text-xs mt-3">
          Full archive at{" "}
          <a
            href="https://www.mixcloud.com/dancehallambassador/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold/70 hover:text-gold underline underline-offset-2 transition-colors"
          >
            mixcloud.com/dancehallambassador
          </a>
          {" — "}
          swap in specific mix slugs to embed individual sets.
        </p>
      </section>
    </div>
  );
}
