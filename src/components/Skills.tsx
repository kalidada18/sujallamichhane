import { useState } from "react";
import { ExhibitHeading } from "@/components/dossier";

// One source of truth per tool. Logo resolution order:
//   1. `slug`  -> official Simple Icons brand logo via CDN (crisp SVG)
//   2. `local` -> /tool-logos/<file>.webp in public/tool-logos (filename, no ext)
//   3. `mono`  -> colored monogram fallback (also used if an image 404s)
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

// Shared logo/monogram renderer. Image enters the locker as a scanned photo
// (grayscale, inks on hover via .archive-image); monogram fallback if it 404s.
function ToolLogo({ tool }: { tool: Tool }) {
  const src = logoSrc(tool);
  const [broken, setBroken] = useState(!src);
  if (broken)
    return (
      <span className="font-display text-lg font-semibold leading-none" style={{ color: `#${tool.hex}` }}>
        {tool.mono}
      </span>
    );
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      className="h-8 w-8 object-contain"
      onError={() => setBroken(true)}
    />
  );
}

// One locker tile: square, hairline, grayscale logo that inks on hover.
function LockerTile({ tool }: { tool: Tool }) {
  return (
    <div className="case-sheet case-sheet-hover flex items-center gap-3 p-3">
      <div className="archive-image flex h-14 w-14 shrink-0 items-center justify-center !p-0">
        <ToolLogo tool={tool} />
      </div>
      <div className="min-w-0">
        <p className="truncate font-mono text-[0.78rem] uppercase tracking-[0.08em] text-foreground">
          {tool.name}
        </p>
        <p className="mt-0.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted-foreground">
          {tool.cat}
        </p>
      </div>
    </div>
  );
}

export const Skills = () => {
  return (
    <section className="py-4 sm:py-8">
      <ExhibitHeading
        tab="Exhibit B — Evidence Locker"
        evidenceId="EX-SKILLS-01"
        title="the toolkit."
        italicWord="toolkit"
        note={`${TOOLS.length} tools logged across four sections`}
      />

      <div className="space-y-12 sm:space-y-16">
        {CATEGORIES.map((cat) => {
          const items = TOOLS.filter((t) => t.cat === cat);
          return (
            <div key={cat}>
              <div className="mb-5 flex items-baseline justify-between gap-4 file-rule pt-4">
                <h2 className="font-display text-lg font-medium lowercase tracking-tight text-foreground">
                  {cat.toLowerCase()}
                  <span className="text-accent">.</span>
                </h2>
                <span className="evidence-id">{`${items.length} items`}</span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((t) => (
                  <LockerTile key={t.name} tool={t} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
