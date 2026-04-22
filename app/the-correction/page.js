import Link from "next/link";

export const metadata = {
  title: "The Correction — G Money",
  description: "An ongoing personal journal by Conrad Gray.",
};

const entries = [
  {
    number: "04",
    slug: "no-new-friends",
    title: "No New Friends",
    date: "April 20, 2026",
  },
  {
    number: "03.5",
    slug: "entry-03-5",
    title: "Entry 03.5",
    date: "April 16, 2026",
  },
  {
    number: "03",
    slug: "entry-03",
    title: "Entry 03",
    date: "April 14, 2026",
  },
  {
    number: "01",
    slug: "entry-01",
    title: "Entry 01",
    date: "Earlier",
  },
];

export default function TheCorrectionIndex() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-20">
      <div className="mb-16">
        <h1 className="font-display text-5xl text-ink mb-6">The Correction</h1>
        <p className="text-ink-muted leading-relaxed max-w-md">
          An ongoing personal journal. Part confession, part correction, entirely mine. New entries
          drop when they&apos;re ready.
        </p>
      </div>

      <ul>
        {entries.map(({ number, slug, title, date }) => (
          <li key={slug}>
            <Link
              href={`/the-correction/${slug}`}
              className="group flex items-center gap-6 py-7 border-b border-surface hover:border-gold/20 transition-colors"
            >
              <span className="font-mono text-sm text-gold w-10 shrink-0">{number}</span>
              <div className="flex-1 min-w-0">
                <h2 className="font-display text-xl text-ink group-hover:text-gold transition-colors">
                  {title}
                </h2>
                <p className="text-ink-muted text-sm mt-1">{date}</p>
              </div>
              <span className="text-ink-muted/30 group-hover:text-gold transition-colors shrink-0">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
