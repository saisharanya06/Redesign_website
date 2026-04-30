import { Sparkles, Mail, Instagram, Twitter } from "lucide-react";

const cols = [
  {
    title: "Explore",
    links: [
      { label: "Palm Lines", href: "#insights" },
      { label: "The Process", href: "#process" },
      { label: "Stories", href: "#testimonials" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Reading",
    links: [
      { label: "Start Reading", href: "#uploadCard" },
      { label: "How It Works", href: "#process" },
      { label: "Accuracy", href: "#insights" },
      { label: "Sample Report", href: "#testimonials" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About PalmRekha", href: "#" },
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Contact", href: "mailto:info@palmrekha.com" },
    ],
  },
];

const Footer = () => (
  <footer className="relative mt-10 border-t border-border/50">
    {/* top glow */}
    <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
    <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-40 w-[60%] rounded-full bg-primary/10 blur-3xl" />

    <div className="relative mx-auto max-w-6xl px-4 sm:px-8 py-16">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-4">
          <a href="#" className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-gold glow-gold">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </span>
            <span className="font-display text-2xl text-gold-gradient">PalmRekha</span>
          </a>
          <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
            Ancient palmistry wisdom meets modern AI — read your destiny in seconds, privately and beautifully.
          </p>
          <div className="flex items-center gap-3 pt-2">
            {[Mail, Instagram, Twitter].map((Ic, i) => (
              <a
                key={i}
                href="#"
                aria-label="social"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full glass hover:border-primary/40 hover:text-primary transition-all hover:scale-110"
              >
                <Ic className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {cols.map((c) => (
          <div key={c.title}>
            <p className="text-xs uppercase tracking-[0.25em] text-primary mb-4">{c.title}</p>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {c.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-foreground transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12 pt-6 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
        <p>© 2026 PalmRekha · Ancient wisdom, modern intelligence</p>
        <a href="mailto:info@palmrekha.com" className="hover:text-primary transition-colors">
          info@palmrekha.com
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
