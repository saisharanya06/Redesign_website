import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Particles from "./Particles";
import heroPalm from "@/assets/palm-illustration.png";

const initials = ["RS", "MV", "DK", "AN"];

const useCountUp = (target, duration = 1600, start = 90) => {
  const [val, setVal] = useState(start);
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(start + (target - start) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    const id = setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, 1200);
    return () => {
      clearTimeout(id);
      cancelAnimationFrame(raf);
    };
  }, [target, duration, start]);
  return val;
};

const Hero = () => {
  const accuracy = useCountUp(98);
  const wrapRef = useRef(null);

  // Mouse-based tilt
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), {
    stiffness: 80,
    damping: 18,
  });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), {
    stiffness: 80,
    damping: 18,
  });

  const handleMove = (e) => {
    const r = wrapRef.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden noise">
      <Particles count={28} />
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
            <em className="text-gold-gradient not-italic font-medium">
              only they
            </em>{" "}
            can tell.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-lg text-muted-foreground max-w-xl text-balance"
          >
            Every line on your palm holds a message. PalmRekha reads what your
            hands have always known — your nature, your path, and what the lines
            reveal about what's ahead.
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
              <span className="text-foreground font-semibold">10,000+</span>{" "}
              readings done ·{" "}
              <span className="text-primary font-semibold">4.9★</span> rated
            </p>
          </motion.div>
        </div>

        {/* Palm visual */}
        <motion.div
          ref={wrapRef}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          className="relative aspect-[4/5] max-w-md mx-auto w-full"
          style={{ perspective: 1000 }}
        >
          {/* radial gradient behind palm */}
          <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,hsl(46_75%_55%/0.18),transparent_60%)] blur-2xl" />
          <div className="pointer-events-none absolute inset-8 rounded-full bg-primary/10 blur-3xl" />

          <motion.div
            style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
            className="relative w-full h-full flex items-center justify-center"
          >
            <img
              src={heroPalm}
              alt="Glowing palm illustration with heart, head and life lines"
              className="relative w-full h-full object-contain animate-breathe animate-soft-glow"
            />

            {/* Animated floating line labels */}
            {[
              { text: "Heart Line", top: "45%", delay: 1.4 },
              { text: "Head Line", top: "56%", delay: 1.6 },
              { text: "Life Line", top: "74%", delay: 1.8 },
            ].map((label, i) => (
              <motion.div
                key={label.text}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.1, delay: label.delay }}
                className="absolute -right-2 sm:-right-12 md:-right-20 flex items-center gap-2 sm:gap-4 z-10"
                style={{ top: label.top }}
              >
                {/* Continuous floating wrapper after entrance */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.4,
                  }}
                  className="flex items-center gap-2 sm:gap-4"
                >
                  {/* The pointing line */}
                  <motion.div
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{
                      duration: 0.8,
                      delay: label.delay,
                      ease: "circOut",
                    }}
                    className="w-6 sm:w-10 h-[1px] bg-primary/80 origin-left shadow-[0_0_8px_hsl(46_75%_55%/0.6)]"
                  />

                  {/* The text revealing */}
                  <motion.span
                    initial={{ opacity: 0, filter: "blur(8px)", x: -10 }}
                    animate={{ opacity: 0.9, filter: "blur(0px)", x: 0 }}
                    transition={{
                      duration: 0.8,
                      delay: label.delay + 0.4,
                      ease: "easeOut",
                    }}
                    className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-primary whitespace-nowrap drop-shadow-[0_0_8px_hsl(46_75%_55%/0.4)]"
                  >
                    {label.text}
                  </motion.span>
                </motion.div>
              </motion.div>
            ))}

            {/* Rating pill — top right */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="absolute top-3 right-3 sm:top-5 sm:right-5 inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong text-xs sm:text-sm"
            >
              <span className="text-primary">★</span>
              <span className="font-semibold text-foreground">4.9</span>
              <span className="text-muted-foreground hidden sm:inline">
                10,000+ readings
              </span>
            </motion.div>
          </motion.div>

          {/* 98% Accuracy badge — bottom left, outside the image */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            whileHover={{ scale: 1.05 }}
            className="absolute -bottom-4 -left-2 sm:-bottom-6 sm:-left-6 glass-strong border border-primary/40 rounded-2xl px-5 py-4 text-center animate-accuracy-pulse cursor-default"
          >
            <div className="text-3xl font-display text-gold-gradient leading-none tabular-nums">
              {accuracy}%
            </div>
            <div className="text-[10px] font-medium tracking-[0.1em] text-muted-foreground mt-2">
              Accuracy
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
