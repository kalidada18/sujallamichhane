import { useRef, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Github, Globe, Linkedin, ArrowUpRight } from "lucide-react";
import { ExhibitHeading, Stamp } from "@/components/dossier";
import { cn } from "@/lib/utils";
import siemDiagram from "@/assets/siem-architecture.png";
import socFrameworkDiagram from "@/assets/soc-framework-architecture.png";
import zabbixDiagram from "@/assets/zabbix-network-architecture.png";
import siteToSiteVpnDiagram from "@/assets/site-to-site-vpn-architecture.png";

const threatbaseImg = "/sujal-uploads/threatbase.png";

/**
 * THE PROJECT BINDER — the Work page is one open ring binder:
 * fixed D-rails (lg+), sticky manila dividers that pin and get covered by
 * the next tab, and six structurally different sheets behind them.
 * Each tab below is hand-composed on purpose — do not data-drive it.
 * The exhibits are uneven evidence (a live product, blueprints, a memo,
 * a checklist, an index card, a referral slip); uniformity would lie.
 */

type Disposition = "live" | "closed" | "norec" | "referral";

const ccLabel: Record<Disposition, string> = {
  live: "live",
  closed: "closed",
  norec: "no rec",
  referral: "referral",
};

function CC({ d }: { d: Disposition }) {
  return <span className={cn("cc", `cc-${d}`)}>{ccLabel[d]}</span>;
}

interface Filing {
  id: string;
  letter: string;
  title: string;
  subtitle: string;
  toolSig: string;
  disposition: Disposition;
  plates: number;
  sheets: number;
}

// Filing metadata only — drives the contents table and the six dividers.
const filings: Filing[] = [
  { id: "threatbase", letter: "A", title: "ThreatBase", subtitle: "Threat Intelligence Platform", toolSig: "ioc lookup · enrichment · osint feeds", disposition: "live", plates: 1, sheets: 2 },
  { id: "soc-framework", letter: "B", title: "Unified SOC Framework", subtitle: "Security Operations Center", toolSig: "Wazuh · Suricata · Shuffle SOAR", disposition: "closed", plates: 1, sheets: 2 },
  { id: "siem-integration", letter: "C", title: "Multi-Layer Security", subtitle: "SIEM Integration", toolSig: "Wazuh · pfSense · Suricata", disposition: "closed", plates: 1, sheets: 2 },
  { id: "zabbix-monitoring", letter: "D", title: "Secure Network Monitoring", subtitle: "Zabbix + Sophos + Cisco", toolSig: "Zabbix · Sophos · SNMPv3", disposition: "norec", plates: 1, sheets: 3 },
  { id: "site-to-site-vpn", letter: "E", title: "Site-to-Site IPsec VPN", subtitle: "pfSense + MikroTik Home Lab", toolSig: "pfSense · MikroTik · IPsec", disposition: "closed", plates: 1, sheets: 2 },
  { id: "ssl-vpn", letter: "F", title: "Remote SSL VPN", subtitle: "Sophos Connect Configuration", toolSig: "Sophos Connect · SSL", disposition: "referral", plates: 0, sheets: 1 },
];

// Tape that anchors a physical sheet (decorative).
function TapeCorners() {
  return (
    <>
      <span aria-hidden="true" className="tape" style={{ top: "-0.55rem", left: "1.25rem", transform: "rotate(-4deg)" }} />
      <span aria-hidden="true" className="tape" style={{ top: "-0.55rem", right: "1.25rem", transform: "rotate(4deg)" }} />
    </>
  );
}

// One sheet feeding into the binder as it arrives. No cross-sheet stagger —
// the waterfall cadence is the generic tell; sheets arrive one at a time.
function Sheet({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function BinderRail() {
  return (
    <div aria-hidden="true" className="binder-rail">
      <span className="binder-ring" style={{ top: "22%" }} />
      <span className="binder-ring" style={{ top: "50%" }} />
      <span className="binder-ring" style={{ top: "78%" }} />
    </div>
  );
}

function ContentsTable() {
  return (
    <nav aria-label="Binder contents" className="mb-10 sm:mb-14">
      <ol role="list">
        {filings.map((p, i) => (
          <li key={p.id}>
            <a
              href={`#tab-${p.id}`}
              className="contents-row group grid-cols-[2.5rem_1fr_auto] py-3 transition-colors hover:bg-foreground/[0.04] sm:grid-cols-[2.75rem_1fr_auto_3rem] lg:grid-cols-[2.75rem_minmax(0,1fr)_auto_auto_3rem]"
            >
              <span className="exhibit-tab px-2 py-0.5 text-[0.58rem] leading-none" aria-hidden="true">
                {p.letter}
              </span>
              <span className="flex min-w-0 items-baseline">
                <span className="font-display text-base sm:text-lg font-medium lowercase tracking-tight text-foreground group-hover:text-accent">
                  {p.title}
                  <span className="text-accent">.</span>
                </span>
                <span className="dot-leader" aria-hidden="true" />
                <span className="hidden whitespace-nowrap font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted-foreground sm:inline">
                  {p.subtitle}
                </span>
              </span>
              <span className="hidden truncate font-mono text-[0.62rem] text-muted-foreground lg:block">
                {p.toolSig}
              </span>
              <CC d={p.disposition} />
              <span className="hidden font-mono text-[0.6rem] tabular-nums text-muted-foreground sm:inline">
                {`p.0${i + 1}`}
              </span>
            </a>
          </li>
        ))}
      </ol>
      <div className="file-rule-double" aria-hidden="true" />
    </nav>
  );
}

// Sticky divider + punch-gutter wrapper shared by all six tabs.
// NOTE: never add an overflow/transform wrapper between <section> and the divider —
// it silently unpins the sticky spine. Entry motion lives on the sheets, not here.
function TabShell({
  filing,
  index,
  loudLetter,
  children,
}: {
  filing: Filing;
  index: number;
  loudLetter?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={`tab-${filing.id}`}
      aria-labelledby={`divider-${filing.id}`}
      className="relative scroll-mt-24"
      style={{ zIndex: 10 + index }}
    >
      <div className="binder-divider">
        <span
          className={cn("divider-letter", loudLetter && "border-transparent bg-[hsl(var(--accent))] text-[hsl(var(--accent-foreground))]")}
          aria-hidden="true"
        >
          {filing.letter}
        </span>
        <h3
          id={`divider-${filing.id}`}
          className="truncate font-display text-lg sm:text-xl font-semibold lowercase tracking-tight"
        >
          {filing.title}
        </h3>
        <span className="hidden truncate font-mono text-[0.58rem] uppercase tracking-[0.18em] opacity-75 sm:inline">
          {filing.subtitle}
        </span>
        <span className="ml-auto flex shrink-0 items-center gap-3">
          <span className="evidence-id">{`EX-PJ-0${index + 1}`}</span>
          <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em]">
            {`${filing.plates} plates`}
            <span className="hidden sm:inline">{` · ${filing.sheets} sheets`}</span>
          </span>
        </span>
      </div>
      <div className="punch-3 ml-2 mt-5 mb-10 pl-10 lg:ml-6 lg:pl-14">{children}</div>
    </section>
  );
}

function MaterialsLine({ items }: { items: string }) {
  return (
    <p className="mt-6 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground">
      {items}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Tab A — ThreatBase. Photo page: the live product taped into the file */
/* ------------------------------------------------------------------ */
function TabA() {
  const reduce = useReducedMotion();
  return (
    <div>
      <Sheet className="case-sheet my-8 p-5 sm:p-8 lg:my-10">
        <div className="relative">
          <TapeCorners />
          <span aria-hidden="true" className="tape" style={{ bottom: "-0.55rem", right: "2rem", transform: "rotate(3deg)" }} />
          <div className="archive-image" style={{ transform: "rotate(-0.8deg)" }}>
            <img
              src={threatbaseImg}
              alt="ThreatBase threat intelligence platform interface"
              loading="eager"
              className="w-full h-auto bg-white"
            />
          </div>
          <span className="absolute left-3 top-3 z-10 flex items-center gap-2">
            <span
              aria-hidden="true"
              className={cn(
                "inline-block h-1.5 w-1.5 rounded-full bg-[hsl(var(--evidence))]",
                !reduce && "animate-status-blink"
              )}
            />
            <Stamp tone="evidence" tilt={-4}>
              <span className="text-[0.62rem]">live</span>
            </Stamp>
          </span>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <span className="evidence-id">EX-PJ-01</span>
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
            plate A-1 · interface as filed
          </span>
        </div>
        <p className="mt-3 font-serif text-lg italic leading-snug text-foreground">
          A live threat intelligence platform for looking up indicators of compromise, enriching IOCs,
          and tracking emerging threats — self-hosted, built for analyst triage.
        </p>
        <MaterialsLine items="ioc lookup · enrichment · osint feeds · analyst workflow · web platform" />

        <a
          href="https://threatbase.qzz.io/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-queued mt-7"
        >
          <Globe className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          Open ThreatBase
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </a>
      </Sheet>

      {/* Ledger slip — the stat trio re-filed as ruled ledger rows */}
      <Sheet className="case-sheet my-8 ml-8 max-w-[46ch] border-l-2 border-l-accent p-5 lg:my-10">
        <dl>
          {[
            ["status", "live"],
            ["interface", "web"],
            ["focus", "ioc · ti"],
          ].map(([label, value], i) => (
            <div key={label} className={cn("flex items-baseline justify-between gap-4 py-2.5 font-mono text-[0.68rem]", i > 0 && "file-rule")}>
              <dt className="uppercase tracking-[0.18em] text-muted-foreground">{label}</dt>
              <dd className="uppercase tracking-[0.18em] text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      </Sheet>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tab B — Unified SOC Framework. Folded blueprint, sticky at lg.       */
/* ------------------------------------------------------------------ */
function TabB() {
  const reduce = useReducedMotion();
  const pipeRef = useRef<HTMLOListElement>(null);
  const pipeIn = useInView(pipeRef, { once: true, margin: "-60px" });

  const steps = [
    ["01", "Collect", "pfSense + Suricata"],
    ["02", "Correlate", "Wazuh SIEM"],
    ["03", "Respond", "Shuffle SOAR · TheHive"],
    ["04", "Extend", "OpenEDR · Python automation"],
  ];

  return (
    <div>
      {/* Sheet 1 — drafting title block; the stats live here as spec cells */}
      <Sheet className="case-sheet my-8 p-5 sm:p-8 lg:my-10">
        <div className="title-block">
          {[
            ["sheet", "02 of 06"],
            ["scale", "as built"],
            ["drawn by", "S.L."],
            ["rev", "0"],
            ["manual handling reduced", "60%"],
            ["tools integrated", "7+"],
            ["alert automation", "100%"],
          ].map(([label, value]) => (
            <div key={label} className="tb-cell">
              <div className="tb-label">{label}</div>
              <div className="tb-value">{value}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-3">
          <span className="evidence-id">EX-PJ-02</span>
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
            *self-assessed from playbook coverage
          </span>
        </div>
      </Sheet>

      {/* Sheet 2 — the blueprint: sticky plate left, report right */}
      <div className="my-8 grid gap-x-8 gap-y-8 lg:my-10 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="lg:sticky lg:top-[9rem] lg:col-span-7 lg:self-start"
        >
          <UnfoldBeat reduce={reduce}>
            <div className="blueprint-sheet relative -ml-2 w-[calc(100%+1rem)] p-6 lg:-ml-8 lg:w-[calc(100%+2rem)] lg:p-10">
              <span aria-hidden="true" className="fold-line" />
              <span aria-hidden="true" className="fold-flap" />
              <span aria-hidden="true" className="fold-tag">FOLD</span>
              <span aria-hidden="true" className="tape" style={{ top: "-0.55rem", left: "50%", marginLeft: "-2.25rem", transform: "rotate(-1deg)" }} />
              <div className="archive-image">
                <img
                  src={socFrameworkDiagram}
                  alt="Unified SOC Framework Architecture"
                  loading="lazy"
                  className="w-full h-auto bg-white"
                />
              </div>
            </div>
          </UnfoldBeat>
          <figcaption className="mt-3 flex flex-wrap items-center gap-3">
            <span className="evidence-id">EV-02-ARCH</span>
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">
              fig. 02 — integrated pipeline
            </span>
          </figcaption>
        </motion.div>

        <div className="lg:col-span-5">
          <p className="font-display text-2xl font-medium lowercase tracking-tight text-foreground">
            unified soc framework<span className="text-accent">.</span>
          </p>
          <p className="mt-4 max-w-prose text-[0.95rem] leading-relaxed text-muted-foreground">
            Designed and implemented a unified Security Operations Center framework with automated
            threat detection and response. Logs from pfSense and Suricata are collected in Wazuh SIEM
            and forwarded to Shuffle SOAR via webhooks.
          </p>
          <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.24em] text-muted-foreground">
            pipeline
          </p>
          <ol ref={pipeRef} role="list" className="mt-1 divide-y divide-border">
            {steps.map(([n, verb, detail], i) => (
              <motion.li
                key={n}
                initial={{ opacity: 0, x: reduce ? 0 : 24 }}
                animate={pipeIn ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: reduce ? 0 : i * 0.12 }}
                className="grid grid-cols-[2.5rem_1fr] items-baseline gap-3 py-2.5"
              >
                <span className="font-mono text-[0.62rem] tabular-nums text-accent/80">{n}</span>
                <span className="text-sm text-foreground">
                  <span className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-muted-foreground">
                    {verb} —{" "}
                  </span>
                  {detail}
                </span>
              </motion.li>
            ))}
          </ol>
          <MaterialsLine items="pfSense · Suricata · Wazuh · Shuffle SOAR · OpenEDR · TheHive · Python" />
          <a
            href="https://github.com/sujallamichhane18/Integration-of-Open-Source-Security-Tools-for-a-Unified-SOC-Framework"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-queued mt-7"
          >
            <Github className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            View full project
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

// The folded drawing opens flat — a paint-only clip wipe, no layout animation.
function UnfoldBeat({ reduce, children }: { reduce: boolean; children: ReactNode }) {
  if (reduce) return <>{children}</>;
  return (
    <motion.div
      initial={{ clipPath: "inset(0 40% 0 0)" }}
      whileInView={{ clipPath: "inset(0 0 0 0)" }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Tab C — Multi-Layer Security. Typed memorandum with fill-in rows.    */
/* ------------------------------------------------------------------ */
function TabC() {
  return (
    <div>
      <Sheet className="memo-sheet my-8 p-6 sm:p-8 lg:my-10">
        <p className="text-[0.66rem] uppercase tracking-[0.24em] text-muted-foreground">
          memorandum · case file SL-2026
        </p>
        <div className="mt-4 space-y-0.5 border-b border-dashed border-border pb-4">
          <p><span className="text-muted-foreground">TO:  </span>security hiring manager</p>
          <p><span className="text-muted-foreground">FROM:  </span>sujal lamichhane</p>
          <p><span className="text-muted-foreground">RE:  </span>defense-in-depth build</p>
        </div>
        <p className="mt-6 leading-[2.4] text-foreground">
          Enterprise-grade security architecture implementing multiple defense layers with centralized
          monitoring. Integrates Wazuh SIEM for real-time event correlation, pfSense firewall for
          perimeter protection.
        </p>
        <div className="mt-8 space-y-3">
          {[
            ["detection layers", "4+"],
            ["monitoring", "24/7"],
            ["detection rate", "99%"],
          ].map(([label, value]) => (
            <div key={label} className="fill-row">
              <span className="text-muted-foreground">{label}</span>
              <span className="fill-blank" aria-hidden="true" />
              <b className="text-foreground">{value}</b>
            </div>
          ))}
        </div>
      </Sheet>

      <Sheet className="my-8 lg:my-10">
        <div className="relative">
          <span aria-hidden="true" className="tape" style={{ top: "-0.55rem", left: "50%", marginLeft: "-2.25rem", transform: "rotate(1deg)" }} />
          <div className="archive-image">
            <img
              src={siemDiagram}
              alt="Multi-Layer Security Integration Architecture"
              loading="lazy"
              className="w-full h-auto bg-white"
            />
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className="evidence-id">EV-03-ARCH</span>
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">
            attachment C-1 — layered architecture
          </span>
        </div>
        <MaterialsLine items="pfSense · Suricata IDS/IPS · Wazuh · Kali Linux · auto alerting" />
        <div className="mt-7 flex items-end justify-between gap-4">
          <a
            href="https://github.com/sujallamichhane18/Multi-Layer-Security-Integration-Based-on-SIEM-Solutions"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-queued"
          >
            <Github className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            View full project
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
          <span className="font-mono text-[0.68rem] text-muted-foreground">/// END MEMO</span>
        </div>
      </Sheet>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tab D — Secure Network Monitoring. Inspection checklist — the        */
/* no-link exhibit; the missing record is the composition.              */
/* ------------------------------------------------------------------ */
function TabD() {
  return (
    <div>
      <Sheet className="case-sheet my-8 p-6 sm:p-8 lg:my-10">
        <div className="flex items-center justify-between gap-4">
          <p className="font-display text-lg font-medium lowercase tracking-tight text-foreground">
            site surveillance — device check
          </p>
          <span className="evidence-id shrink-0">EX-PJ-04</span>
        </div>
        <ul role="list" className="mt-4 divide-y divide-border">
          {[
            ["Zabbix Server", "SNMPv3 authenticated polling"],
            ["Sophos Firewall", "perimeter"],
            ["Cisco Router", "internal routing"],
            ["Real-time detection", "failures + incidents"],
          ].map(([name, detail]) => (
            <li key={name} className="checklist-item grid grid-cols-[1.75rem_1fr_auto] items-baseline gap-3 py-3">
              <span aria-hidden="true" />
              <span className="font-display text-sm sm:text-base text-foreground">{name}</span>
              <span className="text-right font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground">
                {detail}
              </span>
            </li>
          ))}
        </ul>
      </Sheet>

      <Sheet className="case-sheet my-8 p-6 sm:p-8 lg:my-10">
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-muted-foreground">findings</p>
        <div className="file-rule mt-3 mb-4" aria-hidden="true" />
        <p className="max-w-prose text-[0.95rem] leading-relaxed text-muted-foreground">
          Implemented a secure network monitoring setup where a Sophos Firewall protects the network
          perimeter, a Cisco Router handles internal routing, and Zabbix monitors network devices and
          services using SNMPv3 for real-time detection of performance issues, failures, and security
          incidents.
        </p>
        <MaterialsLine items="Zabbix · Sophos Firewall · Cisco · SNMPv3" />
      </Sheet>

      <Sheet className="my-8 lg:my-10">
        <div className="relative mt-4">
          <span className="absolute -top-3 -right-3 z-10">
            <Stamp tone="accent" tilt={-8}>
              <span className="text-[0.7rem]">no external ref</span>
            </Stamp>
          </span>
          <span className="sr-only">No public repository for this build.</span>
          <span aria-hidden="true" className="tape" style={{ top: "-0.55rem", left: "1.5rem", transform: "rotate(-5deg)" }} />
          <span aria-hidden="true" className="tape" style={{ bottom: "-0.55rem", right: "1.5rem", transform: "rotate(-3deg)" }} />
          <div className="archive-image" style={{ transform: "rotate(-1deg)" }}>
            <img
              src={zabbixDiagram}
              alt="Zabbix Network Monitoring Architecture with Sophos Firewall and Cisco Router"
              loading="lazy"
              className="w-full h-auto bg-white"
            />
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className="evidence-id">EV-04-ARCH</span>
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">
            on file — no external record
          </span>
        </div>
        <Link to="/contact" className="btn-queued mt-7">
          ask about this build
        </Link>
      </Sheet>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tab E — Site-to-Site IPsec VPN. Diagram plate + loose index card.    */
/* ------------------------------------------------------------------ */
function TabE() {
  return (
    <div>
      <Sheet className="my-8 lg:my-10">
        <div className="relative mx-auto max-w-[570px]">
          <TapeCorners />
          <div className="archive-image" style={{ transform: "rotate(0.6deg)" }}>
            <img
              src={siteToSiteVpnDiagram}
              alt="Site-to-Site VPN Architecture between pfSense and MikroTik"
              loading="lazy"
              className="w-full h-auto bg-white"
            />
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <span className="evidence-id">EV-05-TUN</span>
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">
            submitted at natural size — never upscaled
          </span>
        </div>
      </Sheet>

      <Sheet className="my-8 lg:my-10">
        <div className="index-card loose" style={{ "--rest": "0.5deg" } as CSSProperties}>
          <p className="font-serif text-2xl italic text-foreground">
            site-to-site ipsec vpn<span className="text-accent">.</span>
          </p>
          <p className="mt-3 text-[0.95rem] text-foreground/90" style={{ lineHeight: "27px" }}>
            A working Site-to-Site IPsec VPN tunnel between a pfSense firewall and a MikroTik router.
            Connects two LAN networks securely through an encrypted IPsec tunnel for seamless
            inter-network communication.
          </p>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground" style={{ lineHeight: "27px" }}>
            tunnel: ipsec · endpoints: 2 lans · cipher: aes
          </p>
        </div>
        <a
          href="https://github.com/sujallamichhane18/sitetositevpn-pfsense-mikrotik-"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-queued mt-6"
        >
          <Github className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          View full project
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </a>
      </Sheet>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tab F — Remote SSL VPN. Bare board, NO PLATE ON FILE, referral slip. */
/* ------------------------------------------------------------------ */
function TabF() {
  return (
    <div>
      <div className="relative mt-8 min-h-[13rem]">
        <span aria-hidden="true" className="reg-mark" style={{ top: 0, left: 0 }} />
        <span aria-hidden="true" className="reg-mark" style={{ top: 0, right: 0 }} />
        <span aria-hidden="true" className="reg-mark" style={{ bottom: 0, left: 0 }} />
        <span aria-hidden="true" className="reg-mark" style={{ bottom: 0, right: 0 }} />
        <div className="grid h-full min-h-[13rem] place-items-center text-2xl sm:text-3xl">
          <span aria-hidden="true">
            <Stamp tone="muted" tilt={-8}>no plate on file</Stamp>
          </span>
          <span className="sr-only">No diagrams on file for this build.</span>
        </div>
      </div>

      <Sheet className="mt-2 mb-8 lg:mb-10">
        <div className="slip loose ml-6 p-5" style={{ "--rest": "-1.4deg" } as CSSProperties}>
          <span className="evidence-id">EX-PJ-06</span>
          <p className="mt-3 text-[0.9rem] leading-relaxed">
            Configured a Remote SSL VPN using the Sophos Connect Client, enhancing secure remote
            access with encrypted and authenticated connections for seamless data exchange.
          </p>
          <p className="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.16em] opacity-80">
            sophos connect · ssl · remote access · authentication
          </p>
          <a
            href="https://www.linkedin.com/posts/sujal-lamichhane_cybersecurity-vpn-remoteaccess-activity-7287813890015379456-1Mun"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-queued mt-5 !border-secondary-foreground/50 !bg-transparent !text-secondary-foreground"
          >
            <Linkedin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            View on LinkedIn
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </Sheet>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export const Projects = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();

  const tabs = [TabA, TabB, TabC, TabD, TabE, TabF];

  return (
    <section className="py-4 sm:py-8">
      <ExhibitHeading
        tab="Exhibit A — Project Binder"
        evidenceId="EX-PROJECTS-01"
        title="project binder."
        italicWord="binder"
        note="six exhibits, punched and filed"
      />

      <BinderRail />
      <ContentsTable />

      {filings.map((f, i) => {
        const Tab = tabs[i];
        return (
          <TabShell key={f.id} filing={f} index={i} loudLetter={i === 0}>
            <Tab />
          </TabShell>
        );
      })}

      {/* The binder closes: a hairline pins, then slides over the last divider. */}
      <div aria-hidden="true" className="relative h-[45vh]" style={{ zIndex: 16 }}>
        <span className="binder-release-rule" />
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <Stamp tone="muted" tilt={-2}>
            <span className="text-[0.7rem]">volume closed</span>
          </Stamp>
        </div>
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: reduce ? 0 : 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-start justify-between gap-6 file-rule-double pt-8 sm:flex-row sm:items-center"
      >
        <div>
          <p className="font-display text-xl sm:text-2xl font-medium lowercase tracking-tight text-foreground">
            want to collaborate on security<span className="text-accent">?</span>
          </p>
          <p className="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground">
            artifacts on file: 4 architecture diagrams · 1 live platform · 1 external referral · compiled by sujal.
          </p>
        </div>
        <a
          href="https://github.com/sujallamichhane18"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-stamp"
        >
          <Github className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          View GitHub
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </a>
      </motion.div>
    </section>
  );
};
