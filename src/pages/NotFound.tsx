import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Terminal, ArrowUpRight, ShieldAlert } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { SEOHead } from "@/components/SEOHead";

// Recovery links double as SEO crawl paths back to the key indexable pages,
// so the 404 stays a "follow" dead-end that funnels link equity, not a trap.
const RECOVERY = [
  { to: "/", label: "root@home", desc: "return to index" },
  { to: "/projects", label: "cat ./projects", desc: "SOC & SIEM work" },
  { to: "/skills", label: "ls ./skills", desc: "tooling & stacks" },
  { to: "/contact", label: "./connect --now", desc: "open a channel" },
];

const GLYPHS = "01<>/{}#$%&*+=xZ!?";

// Deterministic scramble-to-target text reveal. No Math.random in render.
function useScramble(target: string, active: boolean, speed = 45) {
  const [text, setText] = useState(active ? "" : target);
  const frame = useRef(0);

  useEffect(() => {
    if (!active) {
      setText(target);
      return;
    }
    let raf = 0;
    let tick = 0;
    const run = () => {
      const revealed = Math.floor(frame.current);
      let out = "";
      for (let i = 0; i < target.length; i++) {
        if (i < revealed) {
          out += target[i];
        } else {
          out += GLYPHS[(i * 7 + tick * 3) % GLYPHS.length];
        }
      }
      setText(out);
      tick++;
      frame.current += 0.4;
      if (revealed < target.length) {
        raf = window.setTimeout(run, speed) as unknown as number;
      } else {
        setText(target);
      }
    };
    run();
    return () => window.clearTimeout(raf);
  }, [target, active, speed]);

  return text;
}

const NotFound = () => {
  const location = useLocation();
  const reduce = useReducedMotion();
  const scrambleActive = !reduce;

  const headline = useScramble("ACCESS DENIED", scrambleActive, 40);
  const path = location.pathname;

  useEffect(() => {
    // Keep the console breadcrumb for debugging; no audio autoplay (blocked +
    // hostile). The 404 log line is enough signal.
    console.warn(`[404] unresolved route requested: ${path}`);
  }, [path]);

  return (
    <div className="min-h-[100dvh] bg-background text-foreground relative overflow-hidden">
      <SEOHead
        title="404 - Route Not Found | Sujal Lamichhane"
        description="This path could not be resolved. Return to the portfolio of Sujal Lamichhane, SOC Analyst and Certified Ethical Hacker."
        canonicalPath="/404"
        noindex
      />

      {/* Quiet dot grid, matches the Hero language */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: "34px 34px",
        }}
      />
      {/* Accent scanline glow bleeding from the top */}
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[42rem] h-[42rem] rounded-full pointer-events-none opacity-60 blur-[120px]"
        style={{ background: "radial-gradient(circle, hsl(var(--accent) / 0.18), transparent 70%)" }}
      />

      <Navigation />

      <main className="relative z-10 min-h-[100dvh] flex items-center px-4 sm:px-6 lg:px-10 pt-28 pb-20">
        <div className="max-w-4xl mx-auto w-full">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card-enhanced font-mono"
          >
            {/* Terminal chrome */}
            <div className="flex items-center gap-2 pb-5 mb-6 border-b border-foreground/10">
              <span className="h-3 w-3 rounded-full bg-destructive/80" />
              <span className="h-3 w-3 rounded-full bg-[hsl(var(--warning))]/80" />
              <span className="h-3 w-3 rounded-full bg-[hsl(var(--success))]/70" />
              <span className="ml-3 inline-flex items-center gap-2 text-[0.7rem] tracking-[0.2em] uppercase text-muted-foreground">
                <Terminal className="h-3.5 w-3.5" />
                intrusion-log
              </span>
            </div>

            {/* Status code */}
            <p className="text-[0.72rem] tracking-[0.28em] uppercase text-accent mb-4 flex items-center gap-2">
              <ShieldAlert className="h-4 w-4" />
              status 404 · unauthorized path
            </p>

            <h1 className="font-display font-semibold tracking-tight text-5xl sm:text-6xl lg:text-7xl leading-[0.95] mb-6">
              <span className="text-accent">{headline}</span>
              <span className="inline-block w-[0.6ch] animate-pulse-slow text-accent">_</span>
            </h1>

            {/* Traced request line */}
            <div className="text-sm sm:text-[0.95rem] text-muted-foreground leading-relaxed space-y-1.5 mb-10">
              <p>
                <span className="text-[hsl(var(--success))]">$</span> trace --target{" "}
                <span className="text-foreground break-all">{path}</span>
              </p>
              <p>
                <span className="text-[hsl(var(--success))]">&gt;</span> resolver returned{" "}
                <span className="text-destructive">NO_SUCH_ROUTE</span>. the page
                you probed does not exist on this host.
              </p>
              <p>
                <span className="text-[hsl(var(--success))]">&gt;</span> rerouting options
                below. pick a known-good endpoint.
              </p>
            </div>

            {/* Recovery endpoints - real internal links, staggered reveal */}
            <nav aria-label="Recovery links" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {RECOVERY.map((r, i) => (
                <motion.div
                  key={r.to}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 + i * 0.08, duration: 0.4 }}
                >
                  <Link
                    to={r.to}
                    className="group flex items-center justify-between gap-4 rounded-lg border border-foreground/10 bg-foreground/[0.02] px-4 py-3.5 transition-colors duration-300 hover:border-accent/50 hover:bg-accent/5"
                  >
                    <span className="min-w-0">
                      <span className="block text-sm text-foreground group-hover:text-accent transition-colors truncate">
                        {r.label}
                      </span>
                      <span className="block text-[0.72rem] text-muted-foreground truncate">
                        {r.desc}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:rotate-45 group-hover:text-accent" />
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
