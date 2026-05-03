import { motion } from "framer-motion";

const Nav = () => (
  <motion.header
    initial={{ y: -30, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.6 }}
    className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-[#0B0B0F]/90 backdrop-blur-md"
  >
    <div className="mx-auto max-w-[1400px] px-6 sm:px-12 h-[88px] flex items-center justify-between">
      {/* Left side: Logo */}
      <div className="flex items-center gap-16">
        <a href="#" className="flex flex-col items-center group pt-1">
          <span className="text-primary group-hover:scale-105 transition-transform mb-1.5 relative">
            <svg
              width="26"
              height="26"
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
            <span className="absolute -top-1 -left-2 text-[10px]">✦</span>
          </span>
          <span className="font-display text-[11px] tracking-[0.2em] text-primary">
            PALM REKHA
          </span>
          <span className="text-[6px] text-muted-foreground/60 tracking-widest mt-0.5">
            www.palmrekha.com
          </span>
        </a>
      </div>

      {/* Middle: Links */}
      <nav className="hidden md:flex items-center gap-12 text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70 font-medium">
        <a href="#uploadCard" className="hover:text-primary transition-colors">
          Upload Palm
        </a>
        <a href="#process" className="hover:text-primary transition-colors">
          How It Works
        </a>
        <a href="#insights" className="hover:text-primary transition-colors">
          Palm Lines
        </a>
        <a
          href="#testimonials"
          className="hover:text-primary transition-colors"
        >
          Reviews
        </a>
        <a href="#faq" className="hover:text-primary transition-colors">
          FAQs
        </a>
      </nav>

      {/* Right side: Button */}
      <a
        href="#uploadCard"
        className="hidden sm:inline-flex text-[10px] font-medium px-7 py-3 border border-primary/40 text-primary uppercase tracking-[0.2em] hover:bg-primary/10 transition-colors"
      >
        Begin Reading
      </a>
    </div>
  </motion.header>
);

export default Nav;
