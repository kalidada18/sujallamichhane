import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Terminal, ArrowLeft, Trophy, X, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Stamp } from "@/components/dossier";

const FLAG = "KaliNvrDies!!!";
const FLAGS = [FLAG, "y0u_k1lled_the_bug"]; // scattered flag + bug-squash loot

const Confetti = () => {
  const pieces = Array.from({ length: 24 });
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
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [solved, setSolved] = useState(false);
  const [captured, setCaptured] = useState(FLAG); // the flag actually submitted

  useEffect(() => {
    document.title = "// classified — Sujal Lamichhane";
    // eslint-disable-next-line no-console
    console.log(
      "%c[?] the flag is hidden across this site. inspect carefully — html, footer, robots.",
      "color:#ef4444;font-weight:bold"
    );
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = input.trim().replace(/^flag\{/i, "").replace(/\}$/, "");
    if (FLAGS.includes(cleaned)) {
      setCaptured(cleaned);
      setSolved(true);
      setError("");
    } else {
      setError("access denied — invalid flag");
      setTimeout(() => setError(""), 2500);
    }
  };

  return (
    <div className="min-h-screen case-ground relative">
      <Navigation />
      <main className="min-h-[100svh] flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl w-full case-sheet p-8 sm:p-12 relative"
        >
          <span aria-hidden className="tape -top-2 left-10 rotate-[-3deg]" />
          <div className="absolute top-6 right-6 sm:top-8 sm:right-8">
            <Stamp tone="accent" tilt={6}>
              <span className="text-sm sm:text-base">Classified</span>
            </Stamp>
          </div>

          <div className="inline-flex items-center gap-2.5 mb-8 font-mono text-[0.62rem] uppercase tracking-[0.24em] text-accent">
            <Terminal className="h-3.5 w-3.5" strokeWidth={1.5} />
            classified // access granted
          </div>

          <h1 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl text-foreground tracking-tight lowercase leading-[0.95]">
            you found the
            <br />
            secret<span className="text-accent">.</span>
          </h1>

          <div className="evidence-id mt-4">EX-ANNEX-CLASSIFIED</div>

          <p className="text-muted-foreground mt-6 leading-relaxed">
            Curiosity is the first skill of every great hacker. The flag is hidden somewhere on this site — not here.
            Submit it below once you find it.
          </p>

          <div className="mt-10">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3 font-mono">hints</p>
            <ul className="space-y-2 font-mono text-sm text-muted-foreground">
              <li><span className="text-accent">$</span> view-source: inspect the page markup</li>
              <li><span className="text-accent">$</span> open devtools console — listen for signals</li>
              <li><span className="text-accent">$</span> every good recon checks <code className="text-foreground">/robots.txt</code></li>
              <li><span className="text-accent">$</span> the footer knows more than it shows</li>
            </ul>
          </div>

          <form onSubmit={submit} className="mt-8">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3 font-mono">submit flag</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="paste flag here..."
                className="flex-1 min-w-0 border border-input bg-card px-5 py-4 font-mono text-sm text-foreground placeholder:text-muted-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:border-accent focus-visible:bg-[hsl(var(--manila)/0.08)]"
              />
              <button
                type="submit"
                className="btn-stamp"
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

          <div className="mt-10 pt-8 border-t border-border">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" strokeWidth={1.5} />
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
              className="fixed inset-0 z-[110] bg-background/80 flex items-center justify-center px-4"
              onClick={() => setSolved(false)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-md w-full case-sheet p-8 sm:p-10 text-center"
              >
                <button
                  onClick={() => setSolved(false)}
                  className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>

                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.15, type: "spring", stiffness: 200, damping: 14 }}
                  className="mx-auto h-20 w-20 border border-accent/50 bg-accent/10 flex items-center justify-center mb-6 relative"
                >
                  <Trophy className="h-10 w-10 text-accent" strokeWidth={1.5} />
                  <Sparkles className="absolute -top-2 -right-2 h-5 w-5 text-accent animate-pulse" strokeWidth={1.5} />
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl sm:text-4xl font-semibold text-foreground lowercase font-display tracking-tight"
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
                  className="mt-6 inline-flex items-center gap-2 border border-accent/50 bg-accent/5 px-4 py-2 font-mono text-sm text-accent"
                >
                  <Check className="h-4 w-4" strokeWidth={1.5} />
                  flag{`{${captured}}`}
                </motion.div>

                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  onClick={() => setSolved(false)}
                  className="btn-stamp mt-8 w-full"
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
