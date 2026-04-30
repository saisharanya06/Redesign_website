import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { Camera, Upload, Check, RotateCcw, Sparkles, Lock, Zap, ShieldCheck } from "lucide-react";

type Side = "left" | "right";

const PalmUpload = ({ side, label, hint }: { side: Side; label: string; hint: string }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (file?: File) => {
    if (!file) return;
    setScanning(true);
    setProgress(0);
    const url = URL.createObjectURL(file);
    const start = performance.now();
    const duration = 1800;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setProgress(Math.round(p * 100));
      if (p < 1) requestAnimationFrame(tick);
      else {
        setPreview(url);
        setScanning(false);
      }
    };
    requestAnimationFrame(tick);
  };

  return (
    <motion.div
      whileHover={{ rotateX: 2, rotateY: side === "left" ? -2 : 2, y: -4 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="relative group"
      style={{ transformStyle: "preserve-3d", perspective: 1000 }}
    >
      <div
        className={`relative rounded-2xl glass-strong p-5 transition-all duration-500 ${
          preview ? "border-primary/50 glow-gold" : "hover:border-primary/30"
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="font-display text-xl text-foreground">{label}</p>
            <p className="text-xs text-muted-foreground">{hint}</p>
          </div>
          {preview && (
            <span className="inline-flex items-center gap-1 text-xs text-primary">
              <Check className="h-3.5 w-3.5" /> Ready
            </span>
          )}
        </div>

        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleFile(e.dataTransfer.files?.[0]);
          }}
          className="relative aspect-square rounded-xl border border-dashed border-primary/25 bg-background/40 overflow-hidden flex items-center justify-center"
        >
          {preview ? (
            <>
              <img src={preview} alt={label} className="w-full h-full object-cover" />
              <div className="absolute inset-0 ring-2 ring-primary/40 rounded-xl pointer-events-none" />
              {/* success ripple */}
              <span className="pointer-events-none absolute inset-0 rounded-xl ring-2 ring-primary/60 animate-ripple" />
              <span className="pointer-events-none absolute inset-0 rounded-xl ring-2 ring-primary/40 animate-ripple" style={{ animationDelay: "0.4s" }} />
            </>
          ) : scanning ? (
            <div className="relative w-full h-full bg-background/60">
              {/* shimmer base */}
              <div className="absolute inset-0 animate-shimmer opacity-70" />
              {/* grid overlay */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "linear-gradient(hsl(46 75% 55% / 0.25) 1px, transparent 1px), linear-gradient(90deg, hsl(46 75% 55% / 0.25) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />
              {/* scanning sweep */}
              <div
                className="absolute left-0 right-0 h-20 bg-gradient-to-b from-transparent via-primary/60 to-transparent blur-md"
                style={{ animation: "scan-sweep 1.6s ease-in-out infinite" }}
              />
              {/* corner brackets */}
              <span className="absolute top-2 left-2 h-4 w-4 border-t-2 border-l-2 border-primary/70 rounded-tl" />
              <span className="absolute top-2 right-2 h-4 w-4 border-t-2 border-r-2 border-primary/70 rounded-tr" />
              <span className="absolute bottom-2 left-2 h-4 w-4 border-b-2 border-l-2 border-primary/70 rounded-bl" />
              <span className="absolute bottom-2 right-2 h-4 w-4 border-b-2 border-r-2 border-primary/70 rounded-br" />
              {/* center label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6">
                <Sparkles className="h-7 w-7 text-primary animate-pulse" />
                <p className="text-xs uppercase tracking-[0.3em] text-primary">Scanning…</p>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  Mapping 80+ palm markers
                </p>
                {/* progress */}
                <div className="w-3/4 mt-2">
                  <div className="h-1 rounded-full bg-background/70 overflow-hidden border border-primary/20">
                    <div
                      className="h-full bg-gradient-gold transition-[width] duration-100 ease-out"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-center text-[10px] tabular-nums text-muted-foreground">{progress}%</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center px-6">
              <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Upload className="h-5 w-5 text-primary" />
              </div>
              <p className="text-sm text-foreground">Drop palm photo here</p>
              <p className="text-xs text-muted-foreground mt-1">or pick a source below</p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 mt-4">
          <button
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center justify-center gap-2 py-2.5 rounded-lg glass hover:border-primary/40 text-sm transition-colors"
          >
            <Upload className="h-4 w-4" /> Upload
          </button>
          <button
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center justify-center gap-2 py-2.5 rounded-lg glass hover:border-primary/40 text-sm transition-colors"
          >
            <Camera className="h-4 w-4" /> Camera
          </button>
        </div>
        {preview && (
          <button
            onClick={() => setPreview(null)}
            className="mt-3 w-full inline-flex items-center justify-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors"
          >
            <RotateCcw className="h-3 w-3" /> Retake
          </button>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </div>
    </motion.div>
  );
};

const UploadSection = () => {
  return (
    <section id="uploadCard" className="relative py-24 px-4 sm:px-8 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-radial" />
      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Your Journey Starts Here</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-balance">
            Get Your <em className="text-gold-gradient not-italic font-medium">Personalised</em> Palm Reading
          </h2>
          <p className="mt-5 text-muted-foreground text-balance">
            Upload both palms. Our AI, trained on centuries of palmistry tradition, reads what eyes alone cannot see —
            your personality, your path, and what lies ahead.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-foreground font-semibold">2 people</span>
            <span className="text-muted-foreground">got their reading today</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="glass-strong rounded-3xl p-6 sm:p-10"
        >
          <div className="flex items-center justify-between mb-6">
            <p className="text-xs uppercase tracking-[0.25em] text-primary">✦ Step 1 of 2 — Upload Your Palms</p>
            <div className="hidden sm:flex items-center gap-1.5">
              <span className="h-1.5 w-8 rounded-full bg-primary" />
              <span className="h-1.5 w-8 rounded-full bg-muted" />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Your Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <PalmUpload side="left" label="Left Palm" hint="Innate traits & potential" />
            <PalmUpload side="right" label="Right Palm" hint="Current path & destiny" />
          </div>

          <button className="mt-8 w-full sm:w-auto sm:mx-auto sm:flex relative group inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full bg-gradient-gold text-primary-foreground font-medium animate-glow-pulse hover:scale-[1.02] transition-transform">
            Analyse My Destiny ✦
          </button>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            Instant · No subscription · No account needed
          </p>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {[
              { icon: Lock, label: "Encrypted" },
              { icon: Zap, label: "Instant" },
              { icon: ShieldCheck, label: "No spam" },
              { icon: Sparkles, label: "10,000+ readings" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-background/40 border border-border/50">
                <Icon className="h-3.5 w-3.5 text-primary" />
                <span className="text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default UploadSection;
