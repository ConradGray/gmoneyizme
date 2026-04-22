export const metadata = {
  title: "Contact — G Money",
  description: "Get in touch with Conrad Gray.",
};

const socials = [
  { name: "Instagram", handle: "@gmoneyizme", url: "https://instagram.com/gmoneyizme" },
  { name: "X", handle: "@gmoneyizme", url: "https://x.com/gmoneyizme" },
  { name: "TikTok", handle: "@gmoneyizme", url: "https://tiktok.com/@gmoneyizme" },
];

export default function Contact() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-20">
      <h1 className="font-display text-5xl text-ink mb-14">Contact</h1>

      <div className="space-y-12">
        <div>
          <h2 className="text-xs uppercase tracking-widest text-ink-muted mb-5">Email</h2>
          <ul className="space-y-5">
            <li>
              <p className="text-ink-muted text-xs uppercase tracking-wider mb-1">General</p>
              <a
                href="mailto:info@conradgray.com"
                className="font-serif text-xl text-ink hover:text-gold transition-colors"
              >
                info@conradgray.com
              </a>
            </li>
            <li>
              <p className="text-ink-muted text-xs uppercase tracking-wider mb-1">
                Bookings &amp; Press
              </p>
              <a
                href="mailto:bookings@conradgray.com"
                className="font-serif text-xl text-ink hover:text-gold transition-colors"
              >
                bookings@conradgray.com
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs uppercase tracking-widest text-ink-muted mb-5">Social</h2>
          <ul className="space-y-4">
            {socials.map(({ name, handle, url }) => (
              <li key={name}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-6"
                >
                  <span className="text-ink-muted text-sm w-20 shrink-0">{name}</span>
                  <span className="font-serif text-lg text-ink group-hover:text-gold transition-colors">
                    {handle}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
