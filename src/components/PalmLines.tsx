import { motion } from "framer-motion";
import { Heart, Activity, Brain, Compass, Sun, Sparkles } from "lucide-react";

const lines = [
  { num: "01", icon: Heart, name: "Heart Line", title: "Emotional", titleSuffix: "Depth", desc: "Reveals your capacity for love, emotional resilience, and the patterns that shape your most intimate relationships." },
  { num: "02", icon: Activity, name: "Life Line", title: "Vital", titleSuffix: "Energy", desc: "Reflects the quality and richness of your life journey — vitality, physical strength, and your key turning points." },
  { num: "03", icon: Brain, name: "Head Line", title: "Mental", titleSuffix: "Clarity", desc: "Governs how you think, decide, and process the world — your intellectual style and natural depth of focus." },
  { num: "04", icon: Compass, name: "Fate Line", title: "Destined", titleSuffix: "Path", desc: "Shows how strongly external forces and destiny shape your career choices and overall life direction." },
  { num: "05", icon: Sun, name: "Apollo Line", title: "Creative", titleSuffix: "Fulfilment", desc: "Reveals your potential for recognition, creative achievement, and satisfaction in your chosen calling." },
  { num: "06", icon: Sparkles, name: "Mercury Line", title: "Intuition", titleSuffix: "& Acumen", desc: "Governs your business instincts, intuitive gifts, and the subtle art of reading what others leave unsaid." },
];

const PalmLines = () => (
  <section id="insights" className="relative py-24 px-4 sm:px-8">
    <div className="mx-auto max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Traditional Wisdom</p>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-balance">
          The Six Lines of Your <em className="text-gold-gradient not-italic font-medium">Destiny</em>
        </h2>
        <p className="mt-5 text-muted-foreground">
          Every hand is a unique cosmic blueprint. Each Rekha reveals a different chapter of your life's story.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {lines.map((l, i) => (
          <motion.div
            key={l.num}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            whileHover={{ y: -6 }}
            className="group relative rounded-2xl glass p-7 overflow-hidden hover:border-primary/40 transition-all duration-500 hover:glow-gold"
          >
            {/* animated line illustration */}
            <svg className="absolute -top-2 -right-2 h-32 w-32 opacity-20 group-hover:opacity-50 transition-opacity" viewBox="0 0 100 100" fill="none">
              <path
                d="M10 80 Q 30 20, 60 50 T 95 30"
                stroke="hsl(46 80% 60%)"
                strokeWidth="1.5"
                strokeDasharray="200"
                strokeDashoffset="200"
                className="group-hover:[animation:draw-line_1.6s_ease-out_forwards]"
              />
            </svg>

            <div className="relative flex items-start justify-between mb-6">
              <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                <l.icon className="h-5 w-5 text-primary" />
              </div>
              <span className="text-xs uppercase tracking-widest text-muted-foreground">{l.num} · {l.name}</span>
            </div>
            <h3 className="font-display text-3xl mb-3">
              <em className="text-gold-gradient not-italic font-medium">{l.title}</em> {l.titleSuffix}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{l.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default PalmLines;
