import Link from "next/link";

const entries = [
  {
    number: "04",
    slug: "no-new-friends",
    title: "No New Friends",
    date: "April 20, 2026",
    body: [
      "There is a specific kind of exhaustion that comes from maintaining relationships you have long outgrown. Not the dramatic kind — no falling out, no betrayal, no scene. Just the slow, steady weight of showing up for people who, if you are honest with yourself, you would not choose to meet today.",
      "I have been thinking about this a lot lately. About the difference between loyalty and inertia. About how many of our so-called friendships are really just shared history with people we no longer understand — or, worse, people who no longer understand us.",
      "The phrase \"no new friends\" was meant as a flex. A declaration of loyalty, a badge of ride-or-die credibility. But the older I get, the more it reads like a threat. A way of saying: I have stopped growing. I have stopped being curious. I have decided that the version of me that made those old friends is the only version that matters.",
      "That is not loyalty. That is fear with better branding.",
      "I am not saying abandon your people. I am saying be honest about who your people actually are. The ones who challenge you, who make you better, who would still call you out even when it costs them something — those people are worth any amount of loyalty. The ones you are maintaining out of guilt or habit or the mutual comfort of not having to explain yourself? That is a different calculation.",
      "New friends is not betrayal. New friends is evidence that you are still growing.",
    ],
    prev: null,
    next: { slug: "entry-03-5", title: "Entry 03.5" },
  },
  {
    number: "03.5",
    slug: "entry-03-5",
    title: "Entry 03.5",
    date: "April 16, 2026",
    body: [
      "This one does not have a title yet. That is the point. Some thoughts arrive before they are fully formed, before they know what they are trying to say. I have learned to write them down anyway.",
      "There is something to be said for the in-between. The 03.5 moments. Not quite one thing, not yet another. The city at 5am, when it belongs to no one. The conversation that ends before either person is ready. The feeling of being almost sure.",
      "I am writing from a place of almost sure. It is not comfortable, but it is honest, and I have decided that honesty is worth more than comfort at this particular stage of things.",
      "More to come when it has words.",
    ],
    prev: { slug: "no-new-friends", title: "No New Friends" },
    next: { slug: "entry-03", title: "Entry 03" },
  },
  {
    number: "03",
    slug: "entry-03",
    title: "Entry 03",
    date: "April 14, 2026",
    body: [
      "Nairobi in April is a specific kind of beautiful. The long rains are coming, or they should be, and the city is that peculiar colour of almost-green that you only get when dust and anticipation mix in the air.",
      "I have been here long enough to know this city's moods. Long enough to love it without romanticising it. Long enough to know that it will surprise you, disappoint you, and pull you back every time you think you are done.",
      "This is what I am writing about, mostly. The pull. The way certain places and people and ideas refuse to let you go — not because they are holding you, but because some part of you refuses to leave.",
      "I do not think that is weakness. I think that is how you know something is real.",
    ],
    prev: { slug: "entry-03-5", title: "Entry 03.5" },
    next: { slug: "entry-01", title: "Entry 01" },
  },
  {
    number: "01",
    slug: "entry-01",
    title: "Entry 01",
    date: "Earlier",
    body: [
      "Every journal begins with a disclaimer. Mine is this: I do not know what this is yet. I know that I have things to say that do not fit anywhere else — not in a tweet, not in a caption, not in the careful, considered voice I use when I am trying to be professional.",
      "This is the uncurated version. The one where I am allowed to be wrong, to change my mind halfway through a paragraph, to arrive at the end without a conclusion.",
      "The Correction. Because that is what writing is, really — an ongoing correction of the self. A way of looking at what you thought, and deciding whether you still think it.",
      "Let us begin.",
    ],
    prev: { slug: "entry-03", title: "Entry 03" },
    next: null,
  },
];

export function generateStaticParams() {
  return entries.map((e) => ({ slug: e.slug }));
}

export function generateMetadata({ params }) {
  const entry = entries.find((e) => e.slug === params.slug);
  if (!entry) return { title: "Entry not found — The Correction" };
  return { title: `${entry.title} — The Correction` };
}

export default function EntryPage({ params }) {
  const entry = entries.find((e) => e.slug === params.slug);

  if (!entry) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20">
        <p className="text-ink-muted">Entry not found.</p>
        <Link
          href="/the-correction"
          className="text-gold hover:text-gold-light mt-4 inline-block"
        >
          ← All entries
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-2xl mx-auto px-6 py-20">
      <Link
        href="/the-correction"
        className="text-xs uppercase tracking-widest text-ink-muted hover:text-gold transition-colors"
      >
        ← The Correction
      </Link>

      <header className="mt-12 mb-14">
        <div className="mb-5">
          <span className="font-mono text-gold text-sm border border-gold/30 px-2.5 py-1 rounded">
            {entry.number}
          </span>
        </div>
        <h1 className="font-display text-4xl md:text-5xl text-ink leading-tight mb-4">
          {entry.title}
        </h1>
        <p className="text-ink-muted text-sm">{entry.date}</p>
      </header>

      <div className="font-serif text-lg leading-[1.9] space-y-6 text-ink">
        {entry.body.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <nav className="mt-20 pt-8 border-t border-surface flex justify-between gap-8">
        {entry.prev ? (
          <Link href={`/the-correction/${entry.prev.slug}`} className="group text-left">
            <p className="text-xs uppercase tracking-widest text-ink-muted mb-1">Previous</p>
            <p className="text-ink group-hover:text-gold transition-colors font-display">
              {entry.prev.title}
            </p>
          </Link>
        ) : (
          <div />
        )}

        {entry.next ? (
          <Link href={`/the-correction/${entry.next.slug}`} className="group text-right">
            <p className="text-xs uppercase tracking-widest text-ink-muted mb-1">Next</p>
            <p className="text-ink group-hover:text-gold transition-colors font-display">
              {entry.next.title}
            </p>
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </article>
  );
}
