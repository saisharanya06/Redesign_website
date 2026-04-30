import { motion } from "framer-motion";
import { Camera, Cpu, ScrollText, Sun, ShieldCheck, Zap } from "lucide-react";
import { useState } from "react";

const steps = [
  {
    num: "01",
    icon: Camera,
    title: "Capture & Upload",
    desc: "Take a clear photo of both palms in good light — natural or bright indoor. Upload directly from your camera or gallery.",
    tips: [
      { icon: Sun, text: "Take photos in good natural light, palm facing up, fingers slightly spread" },
      { icon: ShieldCheck, text: "Your images are encrypted end-to-end — never shared or stored beyond your reading" },
      { icon: Zap, text: "Results in seconds — no waiting, no email, no sign-up required" },
    ],
  },
  { num: "02", icon: Cpu, title: "Rekha Analysis", desc: "Our AI maps 80+ palm markers — major lines, mounts, and minor markings — cross-referenced with classical palmistry texts." },
  { num: "03", icon: ScrollText, title: "Your Life Blueprint", desc: "Receive a personalised report on personality, relationships, career, and destiny — then ask Rekha anything in a live AI chat." },
];

const Process = () => {
  const [active, setActive] = useState<number | null>(null);

  return (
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

        <div
          className="relative grid md:grid-cols-3 gap-6"
          onMouseLeave={() => setActive(null)}
        >
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px">
            <div className="h-full w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
          </div>

          {steps.map((s, i) => {
            const isActive = active === i;
            const isDim = active !== null && active !== i;
            return (
              <motion.div
                key={s.num}
                onMouseEnter={() => setActive(i)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                animate={{
                  scale: isActive ? 1.03 : 1,
                  opacity: isDim ? 0.55 : 1,
                }}
                className={`relative text-center rounded-2xl p-6 transition-all duration-300 ${
                  isActive
                    ? "glass-strong border border-primary/50 glow-gold"
                    : "border border-transparent"
                }`}
              >
                <div className="relative mx-auto mb-6 h-24 w-24">
                  <div className={`absolute inset-0 rounded-full bg-gradient-mystic transition-all duration-300 ${isActive ? "glow-gold" : ""}`} />
                  <div className="absolute inset-1 rounded-full glass-strong flex items-center justify-center">
                    <s.icon className={`h-9 w-9 transition-colors duration-300 ${isActive ? "text-primary-glow" : "text-primary"}`} />
                  </div>
                  <span className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-gradient-gold text-primary-foreground text-xs font-bold flex items-center justify-center">
                    {s.num}
                  </span>
                </div>
                <h3 className={`font-display text-2xl mb-3 transition-colors ${isActive ? "text-gold-gradient" : ""}`}>
                  {s.title}
                </h3>
                <p className={`text-sm max-w-xs mx-auto leading-relaxed transition-colors ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                  {s.desc}
                </p>

                {/* Step 1 info card with tips */}
                {s.tips && (
                  <motion.div
                    initial={false}
                    animate={{ opacity: isActive ? 1 : 0.85 }}
                    className="mt-5 rounded-xl bg-background/50 border border-border/60 p-4 text-left space-y-2.5 relative overflow-hidden"
                  >
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
                    {s.tips.map(({ icon: Ic, text }) => (
                      <div key={text} className="relative flex items-start gap-2.5 text-xs text-muted-foreground">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                          <Ic className="h-3 w-3" />
                        </span>
                        <span className="leading-relaxed">{text}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Process;
