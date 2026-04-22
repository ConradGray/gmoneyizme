export const metadata = {
  title: "Podcast — G Money",
  description: "The Mics Are Open. A Good Company production. New episodes weekly.",
};

export default function Podcast() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-20">
      <h1 className="font-display text-5xl text-ink mb-10">The Mics Are Open</h1>

      <div className="font-serif text-lg leading-[1.85] space-y-6 text-ink">
        <p>
          A podcast about culture, conversation, and whatever we could not stop talking about that
          week. Honest, unscripted, and occasionally reckless — in the best possible way.
        </p>
        <p>New episodes weekly. A Good Company production.</p>
      </div>

      <div className="mt-12">
        <a
          href="https://themicsareopen.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-7 py-3.5 bg-gold text-background font-semibold text-sm uppercase tracking-wider hover:bg-gold-light transition-colors rounded"
        >
          Listen at themicsareopen.com →
        </a>
      </div>
    </div>
  );
}
