import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

// One source of truth per tool. Logo resolution order:
//   1. `slug`  -> official Simple Icons brand logo via CDN (crisp SVG)
//   2. `local` -> /tool-logos/<file>.webp in public/tool-logos (filename, no ext)
//   3. `mono`  -> colored monogram fallback (also used if an image 404s)
// `orbit` picks which tools appear in the animated rings; every tool always
// shows in the categorized index below.
type Cat = "Offensive Security" | "SOC & Defense" | "Threat Intelligence" | "Forensics";
type Tool = {
  name: string;
  slug?: string;
  local?: string;
  hex: string;
  mono: string;
  cat: Cat;
  orbit?: "in" | "out";
};

const TOOLS: Tool[] = [
  // Offensive Security
  { name: "Python", slug: "python", hex: "3776AB", mono: "Py", cat: "Offensive Security", orbit: "in" },
  { name: "Bash", slug: "gnubash", hex: "4EAA25", mono: "Sh", cat: "Offensive Security", orbit: "in" },
  { name: "C++", local: "C++-01", hex: "00599C", mono: "C+", cat: "Offensive Security" },
  { name: "Nmap", local: "nmap", hex: "4E9A06", mono: "Nm", cat: "Offensive Security", orbit: "in" },
  { name: "Metasploit", slug: "metasploit", hex: "2A6FDB", mono: "Ms", cat: "Offensive Security", orbit: "in" },
  { name: "Burp Suite", slug: "burpsuite", hex: "FF6633", mono: "Bp", cat: "Offensive Security", orbit: "in" },
  { name: "sqlmap", local: "sqlmap", hex: "C0392B", mono: "Sq", cat: "Offensive Security" },
  { name: "Nessus", local: "nessus", hex: "00A9CE", mono: "Ne", cat: "Offensive Security" },
  { name: "OpenVAS", local: "openvas", hex: "5A2A82", mono: "Ov", cat: "Offensive Security" },
  { name: "John the Ripper", local: "John_the_Ripper_logo", hex: "B03A2E", mono: "Jt", cat: "Offensive Security" },
  { name: "OWASP ZAP", hex: "00549E", mono: "Za", cat: "Offensive Security" },
  { name: "ffuf", hex: "2E8B57", mono: "Ff", cat: "Offensive Security" },
  { name: "dirsearch", hex: "8E44AD", mono: "Ds", cat: "Offensive Security" },
  { name: "Gobuster", hex: "D35400", mono: "Gb", cat: "Offensive Security" },
  { name: "feroxbuster", hex: "C0392B", mono: "Fx", cat: "Offensive Security" },
  { name: "Custom Pentest Tools", hex: "0F78B4", mono: "{}", cat: "Offensive Security" },
  { name: "Wireshark", slug: "wireshark", hex: "1679A7", mono: "Ws", cat: "Offensive Security", orbit: "in" },
  { name: "Kali Linux", slug: "kalilinux", hex: "557C94", mono: "Ka", cat: "Offensive Security", orbit: "in" },

  // SOC & Defense
  { name: "Splunk", slug: "splunk", hex: "000000", mono: "Sp", cat: "SOC & Defense", orbit: "out" },
  { name: "Wazuh", local: "wazuh", hex: "00A98F", mono: "Wz", cat: "SOC & Defense", orbit: "out" },
  { name: "LogRhythm", local: "logrhythmn", hex: "1B7FBD", mono: "Lr", cat: "SOC & Defense", orbit: "out" },
  { name: "LogPoint", local: "logpoint", hex: "F05A28", mono: "Lp", cat: "SOC & Defense", orbit: "out" },
  { name: "FortiGate", slug: "fortinet", hex: "EE3124", mono: "Fg", cat: "SOC & Defense", orbit: "out" },
  { name: "pfSense", slug: "pfsense", hex: "212121", mono: "pf", cat: "SOC & Defense", orbit: "out" },
  { name: "Sophos", local: "sophos", hex: "0A2472", mono: "So", cat: "SOC & Defense" },
  { name: "MikroTik", local: "mikrotik", hex: "293239", mono: "Mt", cat: "SOC & Defense" },
  { name: "Suricata", local: "suricata", hex: "E67E22", mono: "Su", cat: "SOC & Defense", orbit: "out" },
  { name: "Snort", local: "snort", hex: "E91E63", mono: "Sn", cat: "SOC & Defense" },
  { name: "Shuffle SOAR", local: "shuffle", hex: "7C4DFF", mono: "Sf", cat: "SOC & Defense", orbit: "out" },

  // Threat Intelligence
  { name: "VirusTotal", slug: "virustotal", hex: "394EFF", mono: "Vt", cat: "Threat Intelligence", orbit: "out" },
  { name: "AbuseIPDB", local: "abuseipdb", hex: "1F6FEB", mono: "Ab", cat: "Threat Intelligence", orbit: "out" },
  { name: "MITRE ATT&CK", local: "mitre", hex: "E4002B", mono: "At", cat: "Threat Intelligence", orbit: "out" },

  // Forensics
  { name: "Autopsy", local: "autopsy", hex: "5B2C8D", mono: "Au", cat: "Forensics" },
  { name: "Volatility", local: "volatility", hex: "C0392B", mono: "Vo", cat: "Forensics" },
  { name: "FTK Imager", hex: "16A085", mono: "Ft", cat: "Forensics" },
];

const CATEGORIES: Cat[] = ["Offensive Security", "SOC & Defense", "Threat Intelligence", "Forensics"];

const logoSrc = (t: Tool): string | undefined =>
  t.slug
    ? `https://cdn.simpleicons.org/${t.slug}/${t.hex}`
    : t.local
    ? `/tool-logos/${t.local}.webp`
    : undefined;

const RINGS = {
  in: { tools: TOOLS.filter((t) => t.orbit === "in"), radius: 31, duration: 46, dir: 1 },
  out: { tools: TOOLS.filter((t) => t.orbit === "out"), radius: 47, duration: 62, dir: -1 },
};

// Shared logo/monogram renderer, sized by the caller.
function ToolLogo({ tool, imgClass }: { tool: Tool; imgClass: string }) {
  const src = logoSrc(tool);
  const [broken, setBroken] = useState(!src);
  if (broken)
    return (
      <span className="font-display font-semibold leading-none" style={{ color: `#${tool.hex}` }}>
        {tool.mono}
      </span>
    );
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      className={`object-contain ${imgClass}`}
      onError={() => setBroken(true)}
    />
  );
}

function OrbitNode({ tool, big }: { tool: Tool; big?: boolean }) {
  const box = big ? "h-14 w-14 sm:h-16 sm:w-16 text-lg" : "h-12 w-12 sm:h-14 sm:w-14 text-base";
  const img = big ? "h-7 w-7 sm:h-8 sm:w-8" : "h-6 w-6 sm:h-7 sm:w-7";
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className={`flex items-center justify-center rounded-2xl bg-card/90 backdrop-blur-sm ring-1 ring-foreground/[0.08] shadow-[0_4px_16px_hsl(var(--foreground)/0.06)] transition-all duration-300 hover:scale-110 hover:ring-accent/50 hover:shadow-[0_8px_28px_hsl(var(--accent)/0.18)] ${box}`}
      >
        <ToolLogo tool={tool} imgClass={img} />
      </div>
      <span className="hidden sm:block text-[0.55rem] font-mono uppercase tracking-[0.14em] text-muted-foreground whitespace-nowrap">
        {tool.name}
      </span>
    </div>
  );
}

function Ring({ radius, duration, dir, tools, big }: (typeof RINGS)["in"] & { big?: boolean }) {
  const reduce = useReducedMotion();
  const n = tools.length;
  return (
    <motion.div
      className="absolute inset-0"
      animate={reduce ? undefined : { rotate: 360 * dir }}
      transition={{ repeat: Infinity, ease: "linear", duration }}
    >
      {tools.map((tool, i) => {
        const rad = ((i / n) * 360 - 90) * (Math.PI / 180);
        const left = 50 + radius * Math.cos(rad);
        const top = 50 + radius * Math.sin(rad);
        return (
          <div
            key={tool.name}
            className="absolute"
            style={{ left: `${left}%`, top: `${top}%`, transform: "translate(-50%, -50%)" }}
          >
            {/* Counter-rotate so logos and labels stay upright */}
            <motion.div
              animate={reduce ? undefined : { rotate: -360 * dir }}
              transition={{ repeat: Infinity, ease: "linear", duration }}
            >
              <OrbitNode tool={tool} big={big} />
            </motion.div>
          </div>
        );
      })}
    </motion.div>
  );
}

export const Skills = () => {
  return (
    <section className="py-8 sm:py-12">
      {/* Header — editorial, matches Hero language */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto mb-10 sm:mb-14 px-4 border-b border-foreground/10 pb-8"
      >
        <h1 className="font-display font-semibold lowercase tracking-[-0.03em] text-5xl sm:text-6xl md:text-7xl text-foreground mb-5">
          the toolkit<span className="text-accent">.</span>
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg max-w-xl leading-relaxed">
          The tools and platforms I work with day to day, across offensive testing, SOC operations, threat intelligence, and forensics.
        </p>
      </motion.div>

      {/* Orbit — the centerpiece. Decorative; the index below is the accessible source. */}
      <div className="flex justify-center px-4" aria-hidden="true">
        <div className="relative aspect-square w-[min(94vw,640px)]">
          {/* Ambient accent glow */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px] opacity-70 pointer-events-none"
            style={{ width: "70%", height: "70%", background: "radial-gradient(circle, hsl(var(--accent) / 0.14), transparent 70%)" }}
          />

          {/* Ring guides — a solid hairline with a faint tinted fill reads richer than dashed */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/[0.08]"
            style={{ width: "62%", height: "62%", background: "radial-gradient(circle, hsl(var(--foreground) / 0.015), transparent 70%)" }}
          />
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/[0.06]"
            style={{ width: "94%", height: "94%" }}
          />

          {/* Center hub — gradient accent ring around a glass core */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 h-28 w-28 sm:h-32 sm:w-32 rounded-full p-[1.5px] shadow-[0_8px_40px_hsl(var(--accent)/0.25)]"
            style={{ background: "linear-gradient(140deg, hsl(var(--accent) / 0.9), hsl(var(--accent) / 0.15))" }}
          >
            <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-card/95 backdrop-blur-sm">
              <span className="font-display text-3xl sm:text-4xl font-semibold text-accent tabular-nums leading-none">
                {TOOLS.length}
              </span>
              <span className="mt-1.5 text-[0.5rem] sm:text-[0.55rem] font-mono uppercase tracking-[0.24em] text-muted-foreground">
                tools
              </span>
            </div>
          </div>

          <Ring {...RINGS.in} />
          <Ring {...RINGS.out} big />
        </div>
      </div>

      {/* Full logo index — every tool, grouped, mobile-friendly, SEO/a11y source */}
      <div className="max-w-6xl mx-auto mt-12 sm:mt-16 px-4 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10 border-t border-foreground/10 pt-10">
        {CATEGORIES.map((cat) => (
          <div key={cat}>
            <h2 className="text-[0.62rem] font-mono uppercase tracking-[0.22em] text-muted-foreground/70 mb-4">
              <span className="text-accent">/</span> {cat}
            </h2>
            <ul className="flex flex-wrap gap-2">
              {TOOLS.filter((t) => t.cat === cat).map((t) => (
                <li
                  key={t.name}
                  className="group inline-flex items-center gap-2 rounded-lg border border-foreground/10 bg-foreground/[0.02] pl-1.5 pr-3 py-1.5 transition-colors hover:border-accent/30"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-card text-[0.6rem]">
                    <ToolLogo tool={t} imgClass="h-4 w-4" />
                  </span>
                  <span className="text-[0.8rem] font-medium text-foreground/80 tracking-tight group-hover:text-foreground whitespace-nowrap">
                    {t.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};
