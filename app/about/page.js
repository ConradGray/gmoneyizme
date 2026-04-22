export const metadata = {
  title: "About — G Money",
  description: "Conrad Gray. DJ, writer, founder. Based in Nairobi, Kenya.",
};

export default function About() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-20">
      <h1 className="font-display text-5xl text-ink mb-14">About</h1>

      <div className="font-serif text-lg leading-[1.85] space-y-7 text-ink">
        <p>
          Forever on the move, forever setting trends, forever doing that which they say cannot be
          done — this might be an accurate description, or it might be something I cut and paste
          from an online guru. Either way, welcome. Stick around. I might be worth it.
        </p>

        <p>
          I go by G Money. Based in Nairobi, Kenya — though &ldquo;based&rdquo; is a generous word
          for someone who treats airports like a second living room. I DJ under the Dancehall
          Ambassador handle: reggae, dancehall, Afrobeats, whatever the room demands. I&apos;ve
          been behind the decks long enough to know when to follow the crowd and when to drag it
          somewhere better.
        </p>

        <p>
          I write{" "}
          <a href="/the-correction" className="text-gold hover:text-gold-light underline underline-offset-4">
            The Correction
          </a>{" "}
          — an ongoing personal journal that is as much about making sense of the world as it is
          about making sense of myself. Essays, dispatches, whatever you want to call them. They
          come out when they&apos;re ready, not on a schedule.
        </p>

        <p>
          I co-host{" "}
          <a href="/podcast" className="text-gold hover:text-gold-light underline underline-offset-4">
            The Mics Are Open
          </a>{" "}
          — a podcast about culture, conversation, and whatever we couldn&apos;t stop talking about
          that week. A Good Company production.
        </p>

        <p>
          I founded{" "}
          <strong className="text-ink">The Good Company</strong>, a creative studio and cultural
          production house operating across East Africa, and{" "}
          <strong className="text-ink">Arrival Africa</strong>, a platform for the diaspora coming
          home. Both are ongoing experiments in what it means to build something with intention on
          this continent.
        </p>

        <p>
          If you&apos;re here, you probably know what you&apos;re looking for. If not — good.
          That&apos;s a perfectly reasonable place to start.
        </p>
      </div>

      <div className="mt-16 pt-8 border-t border-surface text-sm text-ink-muted space-y-1">
        <p>Based in Nairobi, Kenya.</p>
        <p>
          Bookings &amp; enquiries:{" "}
          <a href="mailto:bookings@conradgray.com" className="text-gold hover:text-gold-light">
            bookings@conradgray.com
          </a>
        </p>
      </div>
    </div>
  );
}
