import Link from "next/link";

const socials = [
  { name: "Instagram", url: "https://instagram.com/gmoneyizme" },
  { name: "X", url: "https://x.com/gmoneyizme" },
  { name: "TikTok", url: "https://tiktok.com/@gmoneyizme" },
];

export default function Footer() {
  return (
    <footer className="border-t border-surface mt-24 py-10 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-ink-muted text-sm">
        <div className="text-center md:text-left">
          <p>© 2026 Conrad Gray</p>
          <p className="text-xs mt-1 opacity-50">A Good Company production</p>
        </div>

        <div className="flex gap-6">
          {socials.map(({ name, url }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors"
            >
              {name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
