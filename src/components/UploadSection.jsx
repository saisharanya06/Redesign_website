import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { Camera, Upload, Check, RotateCcw, Sparkles, Plus } from "lucide-react";

const PalmUpload = ({ side, label, hint }) => {
  const [preview, setPreview] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const uploadRef = useRef(null);
  const cameraRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    setScanning(true);
    setProgress(0);
    const url = URL.createObjectURL(file);
    const start = performance.now();
    const duration = 1800;
    const tick = (t) => {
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
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="relative group"
    >
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFile(e.dataTransfer.files?.[0]);
        }}
        className={`relative rounded-2xl border border-dashed ${
          preview ? "border-primary/50" : "border-primary/25"
        } bg-background/30 px-6 py-8 transition-all duration-500 min-h-[280px] flex flex-col`}
      >
        {/* Header */}
        <div className="text-center">
          <p className="font-display text-2xl text-foreground">{label}</p>
          <p className="text-sm text-muted-foreground mt-1">{hint}</p>
        </div>

        {/* Center area */}
        <div className="flex-1 flex items-center justify-center my-5">
          {preview ? (
            <div className="relative w-32 h-32 rounded-xl overflow-hidden ring-2 ring-primary/40">
              <img
                src={preview}
                alt={label}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-1.5 right-1.5 inline-flex items-center gap-1 text-[10px] text-primary bg-background/80 px-1.5 py-0.5 rounded-full">
                <Check className="h-3 w-3" /> Ready
              </span>
            </div>
          ) : scanning ? (
            <div className="relative w-40 h-40 rounded-xl overflow-hidden border border-primary/30 bg-background/60">
              <div className="absolute inset-0 animate-shimmer opacity-70" />
              <div
                className="absolute left-0 right-0 h-16 bg-gradient-to-b from-transparent via-primary/60 to-transparent blur-md"
                style={{ animation: "scan-sweep 1.6s ease-in-out infinite" }}
              />

              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                <Sparkles className="h-5 w-5 text-primary animate-pulse" />
                <p className="text-[10px] uppercase tracking-[0.3em] text-primary">
                  Scanning
                </p>
                <p className="text-[10px] tabular-nums text-muted-foreground">
                  {progress}%
                </p>
              </div>
            </div>
          ) : (
            <button
              onClick={() => uploadRef.current?.click()}
              aria-label={`Add ${label} photo`}
              className="relative h-16 w-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center hover:bg-primary/20 hover:scale-105 transition-all"
            >
              <Plus className="h-6 w-6 text-primary" strokeWidth={1.5} />
            </button>
          )}
        </div>

        {/* Footer buttons */}
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => uploadRef.current?.click()}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-1.5 rounded-full border border-border/60 bg-background/40 text-sm text-foreground hover:border-primary/40 transition-colors"
          >
            <Upload className="h-3.5 w-3.5" /> Upload
          </button>
          <button
            onClick={() => cameraRef.current?.click()}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-1.5 rounded-full border border-border/60 bg-background/40 text-sm text-foreground hover:border-primary/40 transition-colors"
          >
            <Camera className="h-3.5 w-3.5" /> Camera
          </button>
          {preview && (
            <button
              onClick={() => setPreview(null)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              <RotateCcw className="h-3 w-3" /> Retake
            </button>
          )}
        </div>

        <input
          ref={uploadRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        <input
          ref={cameraRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </div>
    </motion.div>
  );
};

const UploadSection = () => {
  return (
    <section
      id="uploadCard"
      className="relative py-24 px-4 sm:px-8 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-radial" />
      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">
            Your Journey Starts Here
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-balance">
            Get Your{" "}
            <em className="text-gold-gradient not-italic font-medium">
              Personalised
            </em>{" "}
            Palm Reading
          </h2>
          <p className="mt-5 text-muted-foreground text-balance">
            Upload both palms. Our AI, trained on centuries of palmistry
            tradition, reads what eyes alone cannot see — your personality, your
            path, and what lies ahead.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="glass-strong rounded-3xl p-6 sm:p-10"
        >
          {/* Top row: step pill + counter */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/40 bg-primary/5 text-[11px] uppercase tracking-[0.25em] text-primary">
              ✦ Step 1 of 2 — Upload Your Palms
            </span>
            <div className="inline-flex items-center gap-2 text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-foreground font-semibold">2 people</span>
              <span className="text-muted-foreground">
                got their reading today
              </span>
            </div>
          </div>

          {/* Name */}
          <div className="mb-8">
            <label className="block text-xs uppercase tracking-[0.25em] text-muted-foreground mb-3">
              Your Name
            </label>
            <input
              type="text"
              placeholder="e.g. Aanya"
              className="w-full bg-background/40 border border-border/60 rounded-full px-5 py-3.5 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>

          {/* Palms */}
          <div className="grid sm:grid-cols-2 gap-5">
            <PalmUpload
              side="left"
              label="Left Palm"
              hint="Innate traits & potential"
            />
            <PalmUpload
              side="right"
              label="Right Palm"
              hint="Current path & destiny"
            />
          </div>

          {/* CTA */}
          <div className="mt-10 flex flex-col items-center">
            <button className="relative group inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full bg-gradient-gold text-primary-foreground font-medium animate-glow-pulse hover:scale-[1.02] transition-transform">
              Analyse My Destiny ✦
            </button>
            <p className="mt-4 text-center text-xs text-muted-foreground">
              Instant · No subscription · No account needed
            </p>
          </div>

          {/* Feature pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {["Encrypted", "Instant", "No Spam", "10,000+ Readings"].map(
              (label) => (
                <span
                  key={label}
                  className="px-4 py-1.5 rounded-full border border-border/60 bg-background/40 text-[10px] uppercase tracking-[0.25em] text-muted-foreground"
                >
                  {label}
                </span>
              ),
            )}
          </div>

          {/* Bottom Info Text (From Image) */}
          <div className="mt-12 grid md:grid-cols-3 gap-8 border-t border-white/5 pt-10 text-[11px] leading-relaxed text-muted-foreground/80">
            <div className="flex flex-col gap-2">
              <p>
                Take photos in good natural light, palm facing up, fingers
                slightly spread
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p>
                Your images are encrypted end-to-end — never shared or stored
                beyond your reading
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p>
                Results in seconds — no waiting, no email, no sign-up required
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default UploadSection;
