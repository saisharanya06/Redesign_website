import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    q: "How accurate is the reading?",
    a: "PalmRekha analyses 80+ palm markers cross-referenced with classical palmistry texts. 98% of users report their reading feels personally relevant. Your results are unique to your palm — no two readings are ever the same.",
  },
  {
    q: "What do I need for the reading?",
    a: "A clear photo of both palms in good lighting, and your name. No account creation, no app download, no sign-up required.",
  },
  {
    q: "How long does it take?",
    a: "Your full reading appears within seconds. No waiting, no email delays — instant access as soon as analysis is complete.",
  },
  {
    q: "Is my information kept private?",
    a: "Absolutely. Palm images are encrypted end-to-end and used solely to generate your reading. We never sell or share your data with any third party.",
  },
  {
    q: "What does the full reading include?",
    a: "The complete reading covers personality, hand type, all major palm lines (life, head, heart, fate), thumb analysis, mounts, career, money, love, energy balance, growth phase, and personal guidance — plus 5 live AI chat questions with Rekha.",
  },
  {
    q: "Can I download my reading?",
    a: "Yes — a PDF download button appears on your results page after your reading is generated. Save it and revisit your insights anytime.",
  },
];

const FAQ = () => {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative py-24 px-4 sm:px-8 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">
            Questions & Answers
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-balance">
            Everything you need to{" "}
            <em className="text-gold-gradient not-italic font-medium">know.</em>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Still have questions? Write to us at{" "}
            <a
              href="mailto:info@palmrekha.com"
              className="text-primary hover:underline"
            >
              info@palmrekha.com
            </a>{" "}
            — we reply within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-stretch">
          {/* Left Column: Image focused on the paper */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative w-full h-full min-h-[400px] rounded-3xl overflow-hidden glass-strong group"
          >
            <img
              src="/faq-image.jpg"
              alt="Palmistry Reading"
              className="w-full h-full object-cover object-left-bottom scale-[1.05] transition-transform duration-700 group-hover:scale-[1.10]"
            />
            {/* Subtle glow overlay to blend with the dark theme */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-background/20" />
            <div className="absolute inset-0 ring-1 ring-inset ring-primary/20 rounded-3xl" />
          </motion.div>

          {/* Right Column: FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className={`rounded-2xl glass overflow-hidden transition-all ${isOpen ? "border-primary/40 glow-gold" : "hover:border-primary/25"}`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-6 px-6 py-5 text-left group"
                  >
                    <span className="font-display text-lg sm:text-xl text-foreground">
                      {f.q}
                    </span>
                    <span
                      className={`shrink-0 h-9 w-9 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 flex items-center justify-center transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    >
                      <Plus className="h-4 w-4 text-primary" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="px-6 pb-6 text-sm text-muted-foreground leading-relaxed">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
