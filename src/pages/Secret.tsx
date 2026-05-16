import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Terminal, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";

const FLAG = "KaliNvrDies!!!";

const Secret = () => {
  const [copied, setCopied] = useState(false);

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
    </div>
  );
};

export default Secret;
