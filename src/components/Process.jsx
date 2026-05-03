import { motion } from "framer-motion";
import { Camera, Cpu, ScrollText, MoveRight } from "lucide-react";
import { useState } from "react";

const steps = [
  {
    num: "01",
    icon: Camera,
    title: "Capture & Upload",
    desc: "Take a clear photo of both palms in good light — natural or bright indoor. Upload directly from your camera or gallery.",
  },
  {
    num: "02",
    icon: Cpu,
    title: "Rekha Analysis",
    desc: "Our AI maps 80+ palm markers — major lines, mounts, and minor markings — cross-referenced with classical palmistry texts.",
  },
  {
    num: "03",
    icon: ScrollText,
    title: "Your Life Blueprint",
    desc: "Receive a personalised report on personality, relationships, career, and destiny — then ask Rekha anything in a live AI chat.",
  },
];

const Process = () => {
  const [active, setActive] = useState(null);

  return (
    <section
      id="process"
      className="relative py-24 px-4 sm:px-8 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-radial opacity-50" />
      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">
            The Process
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-balance">
            Three steps to your{" "}
            <em className="text-gold-gradient not-italic font-medium">
              destiny
            </em>
          </h2>
          <p className="mt-5 text-muted-foreground">
            From photo to full life blueprint — in under a minute.
          </p>
        </motion.div>

        <div
          className="relative grid md:grid-cols-3 gap-6"
          onMouseLeave={() => setActive(null)}
        >
          {/* Arrow indicators between steps (Desktop) */}
          <div className="hidden md:flex absolute top-12 left-0 right-0 h-24 items-center justify-around pointer-events-none px-[12%] z-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 0.6, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex items-center"
            >
              <MoveRight className="w-8 h-8 text-primary/60" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 0.6, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="flex items-center"
            >
              <MoveRight className="w-8 h-8 text-primary/60" />
            </motion.div>
          </div>

          {steps.map((s, i) => {
            const isActive = active === i;
            const isDim = active !== null && active !== i;
            return (
              <motion.div
                key={s.num}
                onMouseEnter={() => setActive(i)}
                initial={{ opacity: 0, y: 60, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                animate={{
                  scale: isActive ? 1.03 : 1,
                  opacity: isDim ? 0.55 : 1,
                }}
                className={`relative text-center rounded-2xl p-6 transition-all duration-300 ${
                  isActive
                    ? "glass-strong border border-primary/50 glow-gold-bottom"
                    : "border border-transparent"
                }`}
              >
                <div className="relative mx-auto mb-6 h-24 w-24">
                  <div
                    className={`absolute inset-0 rounded-full bg-gradient-mystic transition-all duration-300 ${isActive ? "glow-gold" : ""}`}
                  />
                  <div className="absolute inset-1 rounded-full glass-strong flex items-center justify-center">
                    <s.icon
                      className={`h-9 w-9 transition-colors duration-300 ${isActive ? "text-primary-glow" : "text-primary"}`}
                    />
                  </div>
                  <span className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-gradient-gold text-primary-foreground text-xs font-bold flex items-center justify-center">
                    {s.num}
                  </span>
                </div>
                <h3
                  className={`font-display text-2xl mb-3 transition-colors ${isActive ? "text-gold-gradient" : ""}`}
                >
                  {s.title}
                </h3>
                <p
                  className={`text-sm max-w-xs mx-auto leading-relaxed transition-colors ${isActive ? "text-foreground" : "text-muted-foreground"}`}
                >
                  {s.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Process;
