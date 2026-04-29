import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const Nav = () => (
  <motion.header
    initial={{ y: -30, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.6 }}
    className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 pt-4"
  >
    <div className="mx-auto max-w-6xl glass rounded-full px-5 sm:px-7 py-3 flex items-center justify-between">
      <a href="#" className="flex items-center gap-2 group">
        <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-gold glow-gold">
          <Sparkles className="h-4 w-4 text-primary-foreground" />
        </span>
        <span className="font-display text-xl tracking-wide text-gold-gradient">PalmRekha</span>
      </a>
      <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
        <a href="#insights" className="hover:text-foreground transition-colors">Palm Lines</a>
        <a href="#process" className="hover:text-foreground transition-colors">Process</a>
        <a href="#testimonials" className="hover:text-foreground transition-colors">Stories</a>
        <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
      </nav>
      <a
        href="#uploadCard"
        className="text-sm font-medium px-5 py-2 rounded-full bg-gradient-gold text-primary-foreground hover:scale-105 transition-transform"
      >
        Read My Palm ✦
      </a>
    </div>
  </motion.header>
);

export default Nav;
