import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const diagnostics = [
  "[ CERT ] CEH v13 — EC-Council .............. VERIFIED",
  "[ ROLE ] SOC Analyst ........................ ACTIVE",
  "[ SIEM ] Wazuh / FortiSIEM ................. ONLINE",
  "[ IDS  ] Suricata .......................... MONITORING",
  "[ FW   ] pfSense / Sophos .................. HARDENED",
  "[ SOAR ] Shuffle / FortiSOAR ............... AUTOMATED",
  "[ OSINT] Threat Intel ....................... COLLECTING",
  "[ NET  ] Cisco / MikroTik .................. CONFIGURED",
  "",
  "> all systems operational.",
];

const TypingDiagnostics = () => {
  const [lines, setLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    if (!typing) return;
    if (currentLine >= diagnostics.length) {
      setTyping(false);
      return;
    }

    const line = diagnostics[currentLine];
    if (currentChar >= line.length) {
      setLines((prev) => [...prev, line]);
      setCurrentLine((prev) => prev + 1);
      setCurrentChar(0);
      return;
    }

    const timeout = setTimeout(() => {
      setCurrentChar((prev) => prev + 1);
    }, 8 + Math.random() * 12);

    return () => clearTimeout(timeout);
  }, [currentLine, currentChar, typing]);

  const partialLine =
    currentLine < diagnostics.length
      ? diagnostics[currentLine].slice(0, currentChar)
      : "";

  return (
    <div className="font-mono text-[10px] sm:text-xs leading-relaxed">
      {lines.map((line, i) => (
        <div key={i} className="text-glow" style={{ color: "hsl(var(--terminal-green))" }}>
          {line}
        </div>
      ))}
      {typing && (
        <div className="text-glow" style={{ color: "hsl(var(--terminal-green))" }}>
          {partialLine}
          <span className="cursor-blink">█</span>
        </div>
      )}
    </div>
  );
};

export const Hero = () => {
  return (
    <section className="min-h-[95svh] relative flex flex-col px-4 sm:px-6 pt-20 pb-16 overflow-hidden">
      {/* Ticker bar */}
      <div className="w-full border-b border-border py-2 overflow-hidden mb-12 sm:mb-16">
        <div className="animate-ticker whitespace-nowrap font-mono text-xs text-muted-foreground uppercase tracking-widest">
          current location: kathmandu // status: monitoring // uptime: 99.97% // threat level: elevated // last scan: {new Date().toISOString().slice(0, 10)} // system: operational // current location: kathmandu // status: monitoring
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col lg:flex-row items-start lg:items-center gap-12 lg:gap-16">
        {/* Left — Name */}
        <div className="flex-1">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="text-xs font-mono uppercase tracking-[0.3em] text-muted-foreground mb-4"
          >
            // cybersecurity operator
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-[3rem] sm:text-[4.5rem] md:text-[6rem] lg:text-[7.5rem] font-black leading-[0.85] tracking-tighter lowercase font-mono mb-8"
          >
            sujal
            <br />
            lamichhane
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="text-sm text-muted-foreground font-mono max-w-md mb-10 leading-relaxed"
          >
            securing the perimeter. nepal-based digital defense.
            <br />
            certified ethical hacker · soc analyst · threat hunter.
          </motion.p>

          {/* Command buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="flex flex-wrap items-center gap-3"
          >
            <Link to="/about" className="cmd-button">
              ./about --verbose
            </Link>
            <Link to="/projects" className="cmd-button">
              ls ~/projects
            </Link>
            <Link to="/contact" className="cmd-button">
              ssh connect
            </Link>
          </motion.div>
        </div>

        {/* Right — System Diagnostics */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="w-full lg:w-[420px] xl:w-[480px] border border-border bg-card"
        >
          {/* Terminal title bar */}
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: "hsl(0 70% 50%)" }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: "hsl(38 92% 50%)" }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: "hsl(120 60% 45%)" }} />
            </div>
            <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest ml-2">
              system_diagnostics.sh
            </span>
          </div>

          {/* Terminal body */}
          <div className="p-4 sm:p-5 min-h-[220px]">
            <TypingDiagnostics />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
