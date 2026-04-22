export const metadata = {
  title: "Work — G Money",
  description: "The Good Company and Arrival Africa — building things with intention.",
};

const companies = [
  {
    name: "The Good Company",
    url: "https://thegoodcompany.co.ke",
    urlText: "thegoodcompany.co.ke",
    description:
      "A creative studio and cultural production house operating across East Africa. Events, content, experiences — the kind of work that leaves something behind.",
    tags: ["Creative Studio", "East Africa"],
  },
  {
    name: "Arrival Africa",
    url: "https://arrival.africa",
    urlText: "arrival.africa",
    description:
      "A platform for the diaspora coming home. Connecting people, resources, and opportunity across the continent and the communities that left it.",
    tags: ["Diaspora", "Pan-Africa"],
  },
];

export default function Work() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <div className="mb-16">
        <h1 className="font-display text-5xl text-ink mb-4">Work</h1>
        <p className="text-ink-muted max-w-md leading-relaxed">
          Building things with intention. Here is what is currently running.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {companies.map(({ name, url, urlText, description, tags }) => (
          <a
            key={name}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block p-8 bg-surface border border-transparent hover:border-gold/25 rounded-lg transition-colors"
          >
            <div className="flex flex-wrap gap-2 mb-5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs uppercase tracking-wider text-gold/60 border border-gold/20 px-2 py-0.5 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h2 className="font-display text-2xl text-ink group-hover:text-gold transition-colors mb-3">
              {name}
            </h2>
            <p className="text-ink-muted text-sm leading-relaxed mb-5">{description}</p>
            <p className="text-gold/50 group-hover:text-gold text-xs transition-colors">
              {urlText} →
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
