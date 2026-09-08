import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import {
  Network, Bug, BookOpen,
  Wifi, KeyRound, TerminalSquare, SearchCode, ScanEye, Zap, Globe
} from "lucide-react";
import { ExhibitHeading } from "@/components/dossier";

const tools = [
  {
    category: "Scanning & Enumeration",
    items: ["Nmap", "Nikto", "Dirb", "Enum4linux", "WhoIs", "Netstat", "Traceroute"],
    icon: SearchCode,
  },
  {
    category: "Web Security",
    items: ["OWASP ZAP", "Burp Suite", "SQLMap", "Browser Dev Tools", "CookieEditor"],
    icon: Bug,
  },
  {
    category: "Network Tools",
    items: ["Wireshark", "Tcpdump", "Netcat", "Ettercap", "Angry IP Scanner", "PuTTY"],
    icon: Network,
  },
  {
    category: "Penetration Testing",
    items: ["Metasploit", "Hydra", "Searchsploit", "John the Ripper", "Hashcat", "ProxyChains"],
    icon: Zap,
  },
  {
    category: "System Tools",
    items: ["GnuPG", "OpenSSL", "Git", "PowerShell", "Bash Scripting"],
    icon: TerminalSquare,
  },
  {
    category: "Password & Auth",
    items: ["KeePass", "Hashcat", "John the Ripper", "Crunch", "2FA Apps"],
    icon: KeyRound,
  },
  {
    category: "Wireless Testing",
    items: ["Aircrack-ng", "Fluxion", "Wifite", "Wifi Analyzer", "NetworkManager"],
    icon: Wifi,
  },
  {
    category: "OSINT & Investigation",
    items: ["Maltego", "VirusTotal", "Sandbox Analysis", "Strings", "Process Explorer"],
    icon: ScanEye,
  },
  {
    category: "Anonymity & Privacy",
    items: ["Tor Browser", "ProxyChains", "VPN Tools", "Tails OS", "I2P"],
    icon: Globe,
  },
  {
    category: "Learning Resources",
    items: ["TryHackMe", "HackTheBox", "PicoCTF", "PortSwigger Academy", "OWASP Resources"],
    icon: BookOpen,
  }
];

const MAX = Math.max(...tools.map((t) => t.items.length));

const PanelRow = ({ group, index }: { group: (typeof tools)[number]; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const Icon = group.icon;
  const fill = (group.items.length / MAX) * 100;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: reduce ? 0 : 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: reduce ? 0 : index * 0.04 }}
      className="border-b border-border py-6 first:border-t"
    >
      {/* Ruled metered header */}
      <div className="flex items-center gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-border text-accent">
          <Icon className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-base font-medium lowercase tracking-tight text-foreground sm:text-lg">
            {group.category.toLowerCase()}
            <span className="text-accent">.</span>
          </h3>
          {/* Instrument bar: square metered track, ink fill, tabular count */}
          <div className="mt-2 flex items-center gap-3">
            <div
              className="h-2.5 flex-1 border border-border bg-card"
              role="img"
              aria-label={`${group.items.length} of ${MAX} entries`}
            >
              <motion.div
                className="h-full bg-[hsl(var(--manila))]"
                initial={{ width: reduce ? `${fill}%` : 0 }}
                animate={inView ? { width: `${fill}%` } : {}}
                transition={{ duration: 0.7, delay: 0.1 }}
              />
            </div>
            <span className="w-16 shrink-0 text-right font-mono text-[0.68rem] uppercase tracking-[0.12em] tabular-nums text-muted-foreground">
              {String(group.items.length).padStart(2, "0")} / {MAX}
            </span>
          </div>
        </div>
      </div>

      {/* Entries — square chips over the ruled row */}
      <ul className="mt-4 flex flex-wrap gap-2 pl-14">
        {group.items.map((item) => (
          <li
            key={item}
            className="border border-border bg-card px-2.5 py-1 font-mono text-[0.72rem] text-foreground/90"
          >
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

export const Tools = () => {
  const statsRef = useRef(null);
  const statsIn = useInView(statsRef, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();

  return (
    <section className="py-4 sm:py-8">
      <ExhibitHeading
        tab="Exhibit C — Instrument Panel"
        evidenceId="EX-TOOLS-01"
        title="the arsenal."
        italicWord="arsenal"
        note="instrument readings by category"
      />

      <div className="case-sheet px-5 py-2 sm:px-8">
        {tools.map((group, index) => (
          <PanelRow key={group.category} group={group} index={index} />
        ))}
      </div>

      {/* Summary metadata — ruled row, tabular-nums, no boxed metrics */}
      <motion.div
        ref={statsRef}
        initial={{ opacity: 0, y: reduce ? 0 : 20 }}
        animate={statsIn ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mt-10 sm:mt-14 grid grid-cols-2 divide-border file-rule-double border-t border-border sm:grid-cols-4 sm:divide-x"
      >
        {[
          { label: "Categories", value: "10" },
          { label: "Total Tools", value: "60+" },
          { label: "Platforms", value: "5+" },
          { label: "Years Using", value: "3+" },
        ].map((stat) => (
          <div key={stat.label} className="px-2 py-6 text-center sm:py-8">
            <p className="font-display text-2xl font-medium tabular-nums text-accent sm:text-3xl">
              {stat.value}
            </p>
            <p className="mt-1.5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted-foreground">
              {stat.label}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
};
