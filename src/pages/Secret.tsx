import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, Terminal, ArrowLeft, Trophy, X, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";

const FLAG = "KaliNvrDies!!!";

const Confetti = () => {
  const pieces = Array.from({ length: 60 });
  const colors = ["bg-accent", "bg-foreground", "bg-accent/70", "bg-foreground/60"];
  return (
    <div className="pointer-events-none fixed inset-0 z-[120] overflow-hidden">
      {pieces.map((_, i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 0.4;
        const duration = 1.6 + Math.random() * 1.4;
        const size = 6 + Math.random() * 8;
        const rotate = Math.random() * 360;
        const color = colors[i % colors.length];
        return (
          <motion.span
            key={i}
            initial={{ y: -40, x: 0, opacity: 1, rotate: 0 }}
            animate={{ y: "110vh", x: (Math.random() - 0.5) * 200, rotate: rotate + 720, opacity: 0 }}
            transition={{ duration, delay, ease: "easeIn" }}
            className={`absolute top-0 ${color} rounded-sm`}
            style={{ left: `${left}%`, width: size, height: size * 0.4 }}
          />
        );
      })}
    </div>
  );
};

const Secret = () => {
  const [copied, setCopied] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [solved, setSolved] = useState(false);

  useEffect(() => {
    document.title = "// classified — Sujal Lamichhane";
    // eslint-disable-next-line no-console
    console.log("%c[+] you found the secret. flag: " + FLAG, "color:#ef4444;font-weight:bold");
  }, []);

  const copy = async () => {
    await navigator.clipboard.writeText(FLAG);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() === FLAG) {
      setSolved(true);
      setError("");
    } else {
      setError("access denied — invalid flag");
      setTimeout(() => setError(""), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-background relative">
      <Navigation />
      <main className="min-h-[100svh] flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl w-full glass-section p-8 sm:p-12"
        >
          <div className="inline-flex items-center gap-2.5 mb-8 text-xs uppercase tracking-[0.25em] text-accent font-semibold">
            <Terminal className="h-3.5 w-3.5" />
            classified // access granted
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight lowercase font-display leading-[0.95]">
            you found the
            <br />
            secret<span className="text-accent">.</span>
          </h1>

          <p className="text-muted-foreground mt-6 leading-relaxed">
            Curiosity is the first skill of every great hacker. Submit the flag below to prove you were here.
          </p>

          <div className="mt-10">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">flag</p>
            <div className="flex items-center gap-3 rounded-xl border border-foreground/10 bg-foreground/[0.03] px-5 py-4 font-mono">
              <span className="text-accent">$</span>
              <span className="flex-1 text-foreground text-sm sm:text-base break-all select-all">
                {FLAG}
              </span>
              <button
                onClick={copy}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-muted-foreground hover:text-accent transition-colors"
                aria-label="Copy flag"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? "copied" : "copy"}
              </button>
            </div>
          </div>

          <form onSubmit={submit} className="mt-8">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">submit flag</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="paste flag here..."
                className="flex-1 rounded-xl border border-foreground/10 bg-foreground/[0.03] px-5 py-4 font-mono text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-accent/50 transition-colors"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground hover:bg-accent/90 transition-colors"
              >
                submit
              </button>
            </div>
            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: [0, -6, 6, -4, 4, 0] }}
                  exit={{ opacity: 0 }}
                  className="mt-3 text-sm text-accent font-mono"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
          </form>

          <div className="mt-10 pt-8 border-t border-foreground/[0.08]">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
              back to surface
            </Link>
          </div>
        </motion.div>
      </main>

      <AnimatePresence>
        {solved && (
          <>
            <Confetti />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[110] bg-background/70 backdrop-blur-md flex items-center justify-center px-4"
              onClick={() => setSolved(false)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-md w-full glass-section p-8 sm:p-10 text-center"
              >
                <button
                  onClick={() => setSolved(false)}
                  className="absolute top-4 right-4 p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>

                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.15, type: "spring", stiffness: 200, damping: 14 }}
                  className="mx-auto h-20 w-20 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center mb-6 relative"
                >
                  <Trophy className="h-10 w-10 text-accent" />
                  <Sparkles className="absolute -top-2 -right-2 h-5 w-5 text-accent animate-pulse" />
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl sm:text-4xl font-black text-foreground lowercase font-display tracking-tight"
                >
                  congratulations<span className="text-accent">!</span>
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mt-4 text-muted-foreground leading-relaxed"
                >
                  flag captured. you've proven the hacker's mindset — curiosity, persistence, and a sharp eye.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-6 inline-flex items-center gap-2 rounded-lg border border-accent/30 bg-accent/5 px-4 py-2 font-mono text-sm text-accent"
                >
                  <Check className="h-4 w-4" />
                  flag{`{${FLAG}}`}
                </motion.div>

                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  onClick={() => setSolved(false)}
                  className="mt-8 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-wider text-accent-foreground hover:bg-accent/90 transition-colors"
                >
                  nice work
                </motion.button>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Secret;
