import { motion } from "framer-motion";
import { Camera, Cpu, ScrollText } from "lucide-react";

const steps = [
  { num: "01", icon: Camera, title: "Capture & Upload", desc: "Take a clear photo of both palms in good light — natural or bright indoor. Upload directly from your camera or gallery." },
  { num: "02", icon: Cpu, title: "Rekha Analysis", desc: "Our AI maps 80+ palm markers — major lines, mounts, and minor markings — cross-referenced with classical palmistry texts." },
  { num: "03", icon: ScrollText, title: "Your Life Blueprint", desc: "Receive a personalised report on personality, relationships, career, and destiny — then ask Rekha anything in a live AI chat." },
];

const variants = [
  { initial: { opacity: 0, y: 30 } },
  { initial: { opacity: 0, x: -40 } },
  { initial: { opacity: 0, scale: 0.85 } },
];

const Process = () => (
  <section id="process" className="relative py-24 px-4 sm:px-8 overflow-hidden">
    <div className="pointer-events-none absolute inset-0 bg-gradient-radial opacity-50" />
    <div className="relative mx-auto max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">The Process</p>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-balance">
          Three steps to your <em className="text-gold-gradient not-italic font-medium">destiny</em>
        </h2>
        <p className="mt-5 text-muted-foreground">From photo to full life blueprint — in under a minute.</p>
      </motion.div>

      <div className="relative grid md:grid-cols-3 gap-6">
        {/* connector line */}
        <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px">
          <div className="h-full w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, delay: 0.4 }}
            style={{ transformOrigin: "left" }}
            className="-mt-px h-px bg-gradient-to-r from-primary/0 via-primary to-primary/0"
          />
        </div>

        {steps.map((s, i) => (
          <motion.div
            key={s.num}
            {...variants[i]}
            whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: i * 0.15 }}
            className="relative text-center"
          >
            <div className="relative mx-auto mb-6 h-24 w-24">
              <div className="absolute inset-0 rounded-full bg-gradient-mystic glow-gold" />
              <div className="absolute inset-1 rounded-full glass-strong flex items-center justify-center">
                <s.icon className="h-9 w-9 text-primary" />
              </div>
              <span className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-gradient-gold text-primary-foreground text-xs font-bold flex items-center justify-center">
                {s.num}
              </span>
            </div>
            <h3 className="font-display text-2xl mb-3">{s.title}</h3>
            <p className="text-sm text-muted-foreground max-w-xs mx-auto leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Process;
