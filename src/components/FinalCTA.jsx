import { motion } from "framer-motion";
import Particles from "./Particles";

const FinalCTA = () => (
  <section className="relative py-28 px-4 sm:px-8 overflow-hidden">
    <Particles count={35} />
    <div className="pointer-events-none absolute inset-0 bg-gradient-radial" />
    <div className="relative mx-auto max-w-3xl text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-primary mb-5">
        2 readings done today — yours takes under 60 seconds
      </p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="font-display text-4xl sm:text-5xl lg:text-6xl text-balance"
      >
        Your destiny is{" "}
        <em className="text-gold-gradient not-italic font-medium">
          written in your palms.
        </em>
      </motion.h2>
      <motion.a
        href="#uploadCard"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        whileHover={{ scale: 1.05 }}
        className="mt-10 inline-flex items-center gap-2 px-9 py-4 rounded-full bg-gradient-gold text-primary-foreground font-medium animate-glow-pulse"
      >
        Read My Palm Now ✦
      </motion.a>
    </div>
  </section>
);

export default FinalCTA;
