import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Particles from "./Particles";
import heroPalm from "@/assets/hero-palm.jpg";

const initials = ["RS", "MV", "DK", "AN"];

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden noise">
      <Particles count={60} />
      {/* glow orbs */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[600px] w-[600px] rounded-full bg-secondary/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs uppercase tracking-[0.2em] text-primary"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            Ancient Wisdom · Modern Intelligence
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-balance"
          >
            Your hands hold a story{" "}
            <em className="text-gold-gradient not-italic font-medium">only they</em> can tell.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-lg text-muted-foreground max-w-xl text-balance"
          >
            Every line on your palm holds a message. PalmRekha reads what your hands have always known —
            your nature, your path, and what the lines reveal about what's ahead.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#uploadCard"
              className="group relative inline-flex items-center gap-2 px-7 py-4 rounded-full bg-gradient-gold text-primary-foreground font-medium animate-glow-pulse hover:scale-105 transition-transform"
            >
              Start Your Reading
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#insights"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-full glass text-foreground hover:border-primary/40 transition-colors"
            >
              Explore palm lines →
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex items-center gap-4 pt-4"
          >
            <div className="flex -space-x-3">
              {initials.map((i, idx) => (
                <div
                  key={i}
                  className="h-10 w-10 rounded-full border-2 border-background bg-gradient-to-br from-secondary/60 to-primary/60 flex items-center justify-center text-xs font-semibold"
                  style={{ zIndex: 10 - idx }}
                >
                  {i}
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="text-foreground font-semibold">10,000+</span> readings done ·{" "}
              <span className="text-primary font-semibold">4.9★</span> rated
            </p>
          </motion.div>
        </div>

        {/* Palm visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative aspect-[4/5] max-w-md mx-auto w-full"
        >
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-mystic glow-gold animate-glow-pulse" />
          <div className="absolute inset-2 rounded-[1.85rem] overflow-hidden glass-strong">
            <img
              src={heroPalm}
              alt="Mystical palm reading"
              className="w-full h-full object-cover opacity-90 animate-float"
            />
            {/* scanning line overlay */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div
                className="absolute left-0 right-0 h-24 bg-gradient-to-b from-transparent via-primary/40 to-transparent blur-md"
                style={{ animation: "scan-sweep 4s ease-in-out infinite" }}
              />
            </div>
            {/* badge */}
            <div className="absolute top-4 left-4 glass rounded-full px-3 py-1 text-xs uppercase tracking-wider text-primary">
              Heart · Head · Life Line
            </div>
            <div className="absolute bottom-4 right-4 glass rounded-2xl px-4 py-3 text-right">
              <div className="text-2xl font-display text-gold-gradient">98%</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Accuracy</div>
            </div>
          </div>
          {/* orbiting ring */}
          <div className="absolute -inset-6 rounded-full border border-primary/15 animate-spin-slow pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
