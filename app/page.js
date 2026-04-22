import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-24 pb-20">
        <h1 className="font-display text-8xl md:text-[9rem] text-ink leading-none tracking-tight mb-8">
          G Money.
        </h1>
        <p className="text-ink-muted text-lg md:text-xl max-w-sm leading-relaxed">
          DJ. Writer. Founder. On the move in Nairobi.
        </p>
      </section>

      {/* Latest from The Correction */}
      <section className="border-t border-surface">
        <div className="max-w-5xl mx-auto px-6 py-14">
          <p className="text-xs uppercase tracking-widest text-ink-muted mb-6">
            Latest from The Correction
          </p>
          <Link href="/the-correction/no-new-friends" className="group block">
            <div className="flex items-baseline gap-5">
              <span className="font-mono text-gold text-sm shrink-0">04</span>
              <h2 className="font-display text-3xl md:text-4xl text-ink group-hover:text-gold transition-colors">
                No New Friends
              </h2>
            </div>
            <p className="text-ink-muted text-sm mt-2 ml-9">April 20, 2026</p>
          </Link>
        </div>
      </section>

      {/* Quick links */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              title: "Writing",
              desc: "The Correction — an ongoing personal journal.",
              href: "/the-correction",
            },
            {
              title: "Music",
              desc: "Mixes, sessions, and the Dancehall Ambassador catalog.",
              href: "/music",
            },
            {
              title: "Work",
              desc: "The Good Company. Arrival Africa. Building things.",
              href: "/work",
            },
          ].map(({ title, desc, href }) => (
            <Link
              key={href}
              href={href}
              className="group block p-7 bg-surface rounded-lg border border-transparent hover:border-gold/25 transition-colors"
            >
              <h3 className="font-display text-xl text-ink group-hover:text-gold transition-colors mb-2">
                {title}
              </h3>
              <p className="text-ink-muted text-sm leading-relaxed">{desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
