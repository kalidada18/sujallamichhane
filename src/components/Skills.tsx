import { useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ExhibitHeading, Stamp } from "@/components/dossier";
import { cn } from "@/lib/utils";

/**
 * THE TAPE LINE — the Skills page as a tool wall rebuilt from dossier
 * material: day-to-day tools hang on a long strip of manila tape (big,
 * full-color prints), everything else is filed below the line as small
 * ruled ledger rows (grayscale at rest). Four bays, four different
 * compositions — the real 18/7, 11/8... ratios are the design, so the
 * empty hooks in Forensics and the full line in SOC read as data, not bugs.
 */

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
};

const TOOLS: Tool[] = [
  // Offensive Security
  { name: "Python", slug: "python", hex: "3776AB", mono: "Py", cat: "Offensive Security" },
  { name: "Bash", slug: "gnubash", hex: "4EAA25", mono: "Sh", cat: "Offensive Security" },
  { name: "C++", local: "C++-01", hex: "00599C", mono: "C+", cat: "Offensive Security" },
  { name: "Nmap", local: "nmap", hex: "4E9A06", mono: "Nm", cat: "Offensive Security" },
  { name: "Metasploit", slug: "metasploit", hex: "2A6FDB", mono: "Ms", cat: "Offensive Security" },
  { name: "Burp Suite", slug: "burpsuite", hex: "FF6633", mono: "Bp", cat: "Offensive Security" },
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
  { name: "Wireshark", slug: "wireshark", hex: "1679A7", mono: "Ws", cat: "Offensive Security" },
  { name: "Kali Linux", slug: "kalilinux", hex: "557C94", mono: "Ka", cat: "Offensive Security" },

  // SOC & Defense
  { name: "Splunk", slug: "splunk", hex: "000000", mono: "Sp", cat: "SOC & Defense" },
  { name: "Wazuh", local: "wazuh", hex: "00A98F", mono: "Wz", cat: "SOC & Defense" },
  { name: "LogRhythm", local: "logrhythmn", hex: "1B7FBD", mono: "Lr", cat: "SOC & Defense" },
  { name: "LogPoint", local: "logpoint", hex: "F05A28", mono: "Lp", cat: "SOC & Defense" },
  { name: "FortiGate", slug: "fortinet", hex: "EE3124", mono: "Fg", cat: "SOC & Defense" },
  { name: "pfSense", slug: "pfsense", hex: "212121", mono: "pf", cat: "SOC & Defense" },
  { name: "Sophos", local: "sophos", hex: "0A2472", mono: "So", cat: "SOC & Defense" },
  { name: "MikroTik", local: "mikrotik", hex: "293239", mono: "Mt", cat: "SOC & Defense" },
  { name: "Suricata", local: "suricata", hex: "E67E22", mono: "Su", cat: "SOC & Defense" },
  { name: "Snort", local: "snort", hex: "E91E63", mono: "Sn", cat: "SOC & Defense" },
  { name: "Shuffle SOAR", local: "shuffle", hex: "7C4DFF", mono: "Sf", cat: "SOC & Defense" },

  // Threat Intelligence
  { name: "VirusTotal", slug: "virustotal", hex: "394EFF", mono: "Vt", cat: "Threat Intelligence" },
  { name: "AbuseIPDB", local: "abuseipdb", hex: "1F6FEB", mono: "Ab", cat: "Threat Intelligence" },
  { name: "MITRE ATT&CK", local: "mitre", hex: "E4002B", mono: "At", cat: "Threat Intelligence" },

  // Forensics
  { name: "Autopsy", local: "autopsy", hex: "5B2C8D", mono: "Au", cat: "Forensics" },
  { name: "Volatility", local: "volatility", hex: "C0392B", mono: "Vo", cat: "Forensics" },
  { name: "FTK Imager", local: "ftk-forensic-toolkit", hex: "16A085", mono: "Ft", cat: "Forensics" },
];

const CATEGORIES: Cat[] = ["Offensive Security", "SOC & Defense", "Threat Intelligence", "Forensics"];

const logoSrc = (t: Tool): string | undefined =>
  t.slug
    ? `https://cdn.simpleicons.org/${t.slug}/${t.hex}`
    : t.local
    ? `/tool-logos/${t.local}.webp`
    : undefined;

function ToolLogo({ tool, px = 44 }: { tool: Tool; px?: 44 | 26 }) {
  const src = logoSrc(tool);
  const [broken, setBroken] = useState(!src);
  if (broken)
    return (
      <span
        className={cn("font-display font-semibold leading-none", px === 44 ? "text-xl" : "text-base")}
        style={{ color: `#${tool.hex}` }}
      >
        {tool.mono}
      </span>
    );
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      className={px === 44 ? "h-11 w-11 object-contain" : "h-[26px] w-[26px] object-contain"}
      onError={() => setBroken(true)}
    />
  );
}

// The honest hierarchy: tools this site itself names as day-to-day work —
// quoted from WorkExperience ("24/7 security monitoring using ... LogRhythm,
// and LogPoint"), the /projects toolSigs (Wazuh, Suricata, Shuffle SOAR,
// pfSense), and the CEH pentest kit. Not proficiency bars, not inventories
// of hours — just what the file already says he uses.
const LINE = new Set([
  "Python", "Bash", "Nmap", "Metasploit", "Burp Suite", "Wireshark", "Kali Linux",
  "Splunk", "Wazuh", "LogRhythm", "LogPoint", "FortiGate", "pfSense", "Suricata", "Shuffle SOAR",
  "VirusTotal", "AbuseIPDB", "MITRE ATT&CK",
]);

const catInitial: Record<Cat, string> = {
  "Offensive Security": "O",
  "SOC & Defense": "S",
  "Threat Intelligence": "T",
  Forensics: "F",
};

interface Slot {
  tool: Tool;
  code: string;
}
interface Bay {
  n: number;
  cat: Cat;
  line: Slot[];
  filed: Slot[];
  dense?: boolean;
  absence?: string;
  emptyRail?: number;
  railNote?: string;
}

const codeOf = new Map(TOOLS.map((t, i) => [t.name, `${String(i + 1).padStart(2, "0")}·${catInitial[t.cat]}`]));

const BAYS: Bay[] = CATEGORIES.map((cat, i) => {
  const items: Slot[] = TOOLS.filter((t) => t.cat === cat).map((t) => ({ tool: t, code: codeOf.get(t.name) ?? "" }));
  const bay: Bay = {
    n: i + 1,
    cat,
    line: items.filter((s) => LINE.has(s.tool.name)),
    filed: items.filter((s) => !LINE.has(s.tool.name)),
  };
  if (i === 0) bay.dense = true; // 11 filed rows — the crowded bay gets two columns
  if (i === 2) bay.absence = "shelf empty — all three answer a live query, none wait";
  if (i === 3) {
    bay.emptyRail = bay.filed.length; // the empty-hooks beat, made literal
    bay.railNote = "rail empty — pulled from the shelf per case";
  }
  return bay;
});

const LINE_N = BAYS.reduce((s, b) => s + b.line.length, 0);
const FILED_N = BAYS.reduce((s, b) => s + b.filed.length, 0);

// Drift guard: a renamed tool silently drops off the line and inverts the story.
if (import.meta.env.DEV) {
  for (const n of LINE) {
    if (!TOOLS.some((t) => t.name === n)) throw new Error(`LINE name "${n}" not in TOOLS`);
  }
}

function RailStrip({ slots, empty = 0, note, reduce }: { slots: Slot[]; empty?: number; note?: string; reduce: boolean }) {
  const inner = (
    <>
      <ul className="rail-track" role="list">
        {slots.map((s, i) => (
          <li
            key={s.tool.name}
            className="rail-slot loose"
            style={{ "--rest": i % 2 ? "1deg" : "-1deg" } as CSSProperties}
          >
            <div className="slot-frame">
              <ToolLogo tool={s.tool} />
            </div>
            <p className="slot-name">{s.tool.name}</p>
            <span className="slot-code">{s.code}</span>
          </li>
        ))}
        {Array.from({ length: empty }).map((_, i) => (
          <li key={`empty-${i}`} aria-hidden="true" className="rail-slot rail-slot--empty" />
        ))}
      </ul>
      {note && <p className="rail-note">{note}</p>}
    </>
  );
  if (reduce) return <div className="rail-strip">{inner}</div>;
  return (
    // the tape gets applied, once per bay — reveal wipes down over tape line + slots together
    <motion.div
      className="rail-strip"
      initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
      whileInView={{ opacity: 1, clipPath: "inset(0 0 0 0)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {inner}
    </motion.div>
  );
}

function ShelfBlock({ rows, dense, reduce }: { rows: Slot[]; dense?: boolean; reduce: boolean }) {
  const inner = (
    <div className="shelf-block">
      <p className="shelf-head">
        filed below the line
        <span className="file-rule flex-1" aria-hidden="true" />
      </p>
      <ul className={cn("shelf-rows", dense && "shelf-rows--dense")} role="list">
        {rows.map((r) => (
          <li className="shelf-row" key={r.tool.name}>
            <span className="shelf-chip">
              <ToolLogo tool={r.tool} px={26} />
            </span>
            <span className="shelf-name">{r.tool.name}</span>
            <span className="slot-code">{r.code}</span>
          </li>
        ))}
      </ul>
    </div>
  );
  if (reduce) return inner;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {inner}
    </motion.div>
  );
}

function BaySection({ bay, reduce }: { bay: Bay; reduce: boolean }) {
  return (
    <section className="bay" aria-labelledby={`bay-${bay.n}`}>
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        {reduce ? (
          <span className="bay-num">0{bay.n}</span>
        ) : (
          <motion.span
            className="bay-num"
            initial={{ opacity: 0, scale: 1.35, rotate: -6, filter: "blur(3px)" }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, ease: [0.2, 0.9, 0.3, 1.1] }}
          >
            0{bay.n}
          </motion.span>
        )}
        <h3
          id={`bay-${bay.n}`}
          className="font-display text-xl font-medium lowercase tracking-tight text-foreground"
        >
          {bay.cat.toLowerCase()}
          <span className="text-accent">.</span>
        </h3>
        <span className="bay-count">
          {bay.line.length} on the line · {bay.filed.length} filed
        </span>
        <span className="evidence-id ml-auto">{`EX-SK-0${bay.n}`}</span>
      </div>

      <RailStrip slots={bay.line} empty={bay.emptyRail} note={bay.railNote} reduce={reduce} />

      {bay.filed.length > 0 ? (
        <ShelfBlock rows={bay.filed} dense={bay.dense} reduce={reduce} />
      ) : (
        bay.absence && <p className="absence">{bay.absence}</p>
      )}
    </section>
  );
}

export const Skills = () => {
  const reduce = !!useReducedMotion();

  const carry = (
    <div className="carry">
      {(
        [
          ["brought forward", TOOLS.length],
          ["on the line", LINE_N],
          ["filed below", FILED_N],
        ] as const
      ).map(([label, value]) => (
        <div className="carry-row" key={label}>
          <span>{label}</span>
          <span className="dot-leader" aria-hidden="true" />
          <span className="tb-value">{value}</span>
        </div>
      ))}
      <span className="stamp-carry">
        <Stamp tone="accent" tilt={-2.5}>
          <span className="text-[0.62rem]">stock verified</span>
        </Stamp>
      </span>
    </div>
  );

  return (
    <section className="py-4 sm:py-8">
      <ExhibitHeading
        tab="Exhibit B — The Tool Wall"
        evidenceId="EX-SKILLS-01"
        title="the tool wall."
        italicWord="wall"
        note={`${TOOLS.length} tools · ${LINE_N} on the line · ${FILED_N} filed`}
      />

      <p className="wall-legend">
        <b>[ on the line ]</b> tools this file names as day-to-day work
        <span aria-hidden="true">·</span>
        <b>[ filed below ]</b> stock, pulled when the case needs them
      </p>

      <div className="case-sheet">
        {BAYS.map((bay, i) => (
          <div key={bay.cat}>
            {i > 0 && <div className="file-rule-double" aria-hidden="true" />}
            <BaySection bay={bay} reduce={reduce} />
          </div>
        ))}

        {reduce ? (
          carry
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {carry}
          </motion.div>
        )}
      </div>

      <p className="carry-belt">
        on the line: {BAYS.flatMap((b) => b.line).map((s) => s.tool.name).join(" · ").toLowerCase()}
      </p>
      <div className="evidence-id mt-2">counts machine-true · generated from {TOOLS.length} entries</div>
    </section>
  );
};
