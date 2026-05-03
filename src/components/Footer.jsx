const cols = [
  {
    title: "NAVIGATE",
    links: [
      { label: "Upload Palm", href: "#uploadCard" },
      { label: "How It Works", href: "#process" },
      { label: "Palm Lines", href: "#insights" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "FAQs", href: "#faq" },
    ],
  },
  {
    title: "CONTACT",
    links: [{ label: "info@palmrekha.com", href: "mailto:info@palmrekha.com" }],
  },
  {
    title: "LEGAL",
    links: [
      { label: "Terms & Conditions", href: "#" },
      { label: "Privacy Policy", href: "#" },
    ],
  },
];

const Footer = () => (
  <footer className="relative mt-24 pb-8 border-t border-border/50 bg-[#0B0B0F]">
    {/* top glow */}
    <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-1/2 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

    <div className="relative mx-auto max-w-7xl px-6 sm:px-8 pt-20">
      <div className="grid gap-16 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="space-y-6">
          <a href="#" className="flex flex-col items-start gap-3">
            <div className="flex flex-col items-center">
              <span className="text-primary text-2xl mb-1">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
                  <path d="M14 4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
                  <path d="M10 4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v5" />
                  <path d="M11.5 21h-2a8 8 0 0 1-7.8-5.8l-.5-2.2a2 2 0 0 1 2.3-2.4l1.5.3A2 2 0 0 1 6 12.8L6.4 15" />
                  <path d="M18 11a2.5 2.5 0 0 1 2.5 2.5V16a8 8 0 0 1-8 8h-1" />
                  <path d="M14 15l-3-3" />
                  <path d="M18 15l-3-3" />
                </svg>
              </span>
              <span className="font-display text-lg tracking-[0.15em] text-primary">
                PALM REKHA
              </span>
            </div>
          </a>
          <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
            Ancient wisdom decoded by modern intelligence. Every line tells a
            story only you can live.
          </p>
        </div>

        {cols.map((c) => (
          <div key={c.title}>
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-medium mb-6">
              {c.title}
            </p>
            <ul className="space-y-4 text-sm text-muted-foreground/80">
              {c.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="relative mt-24 pt-8 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-8 text-[11px] sm:text-xs text-muted-foreground">
        <p>© 2026 PalmRekha. All rights reserved.</p>

        {/* Center floating button */}
        <a
          href="#uploadCard"
          className="absolute left-1/2 -top-6 -translate-x-1/2 inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-gold text-primary-foreground font-semibold text-[10px] sm:text-xs tracking-widest uppercase hover:scale-105 transition-transform shadow-[0_0_40px_hsl(46_75%_55%/0.35)]"
        >
          READ MY PALM <span className="text-[10px]">✦</span>
        </a>

        <p>
          Made with <span className="text-primary mx-1">✦</span> for seekers
          everywhere.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
