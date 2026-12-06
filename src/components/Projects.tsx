import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Github, ArrowUpRight, Shield, Eye, Network, Workflow, Bug, Terminal, Database, Cpu, Lock, Radar, Linkedin, Globe, Activity } from "lucide-react";
import siemDiagram from "@/assets/siem-architecture.webp";
import socFrameworkDiagram from "@/assets/soc-framework-architecture.webp";
import zabbixDiagram from "@/assets/zabbix-network-architecture.webp";
import siteToSiteVpnDiagram from "@/assets/site-to-site-vpn-architecture.png";

const EASE = [0.22, 1, 0.36, 1] as const;

const threatbaseImg = "/sujal-uploads/threatbase.webp";

interface ProjectData {
  id: string;
  icon: React.ElementType;
  title: string;
  subtitle: string;
  description: string;
  diagram?: string;
  diagramAlt?: string;
  diagramW?: number;
  diagramH?: number;
  highlights: { icon: React.ElementType; text: string }[];
  tags: { label: string; primary?: boolean }[];
  githubUrl?: string;
  linkedinUrl?: string;
  websiteUrl?: string;
  stats: { label: string; value: string }[];
}

type Category = "product" | "infrastructure" | "detection";

const categoryOf: Record<string, Category> = {
  threatbase: "product",
  "soc-framework": "detection",
  "siem-integration": "detection",
  "zabbix-monitoring": "infrastructure",
  "site-to-site-vpn": "infrastructure",
  "ssl-vpn": "infrastructure",
};

const filters: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "all" },
  { id: "product", label: "product" },
  { id: "infrastructure", label: "infrastructure" },
  { id: "detection", label: "detection" },
];

const projects: ProjectData[] = [
  {
    id: "threatbase",
    icon: Radar,
    title: "ThreatBase",
    subtitle: "Threat Intelligence Platform",
    description: "A live threat intelligence platform for looking up indicators of compromise, enriching IOCs, and tracking emerging threats. Built as a self-hosted, web-based tool for analysts to speed up triage and investigation workflows.",
    diagram: threatbaseImg,
    diagramAlt: "ThreatBase threat intelligence platform interface",
    diagramW: 1024,
    diagramH: 474,
    highlights: [
      { icon: Eye, text: "IOC Lookup" },
      { icon: Database, text: "Threat Enrichment" },
      { icon: Globe, text: "Web Platform" },
      { icon: Radar, text: "OSINT Feeds" },
      { icon: Terminal, text: "Analyst Workflow" },
    ],
    tags: [{ label: "Live Product" }, { label: "Threat Intel", primary: true }],
    websiteUrl: "https://threatbase.qzz.io/",
    stats: [
      { label: "Status", value: "Live" },
      { label: "Interface", value: "Web" },
      { label: "Focus", value: "IOC / TI" },
    ]
  },
  {
    id: "soc-framework",
    icon: Network,
    title: "Unified SOC Framework",
    subtitle: "Security Operations Center",
    description: "Designed and implemented a unified Security Operations Center framework with automated threat detection and response. Logs from pfSense and Suricata are collected in Wazuh SIEM and forwarded to Shuffle SOAR via webhooks.",
    diagram: socFrameworkDiagram,
    diagramAlt: "Unified SOC Framework Architecture",
    diagramW: 1024,
    diagramH: 643,
    highlights: [
      { icon: Shield, text: "pfSense + Suricata" },
      { icon: Database, text: "Wazuh SIEM" },
      { icon: Workflow, text: "Shuffle SOAR" },
      { icon: Eye, text: "Threat Intelligence" },
      { icon: Cpu, text: "OpenEDR Cloud" },
      { icon: Terminal, text: "Python Automation" },
      { icon: Bug, text: "TheHive Cases" },
    ],
    tags: [{ label: "Open Source" }, { label: "Automation", primary: true }],
    githubUrl: "https://github.com/sujallamichhane18/Integration-of-Open-Source-Security-Tools-for-a-Unified-SOC-Framework",
    stats: [
      { label: "Manual Handling Reduced", value: "60%" },
      { label: "Tools Integrated", value: "7+" },
      { label: "Alert Automation", value: "100%" },
    ]
  },
  {
    id: "siem-integration",
    icon: Lock,
    title: "Multi-Layer Security",
    subtitle: "SIEM Integration",
    description: "Enterprise-grade security architecture implementing multiple defense layers with centralized monitoring. Integrates Wazuh SIEM for real-time event correlation, pfSense firewall for perimeter protection.",
    diagram: siemDiagram,
    diagramAlt: "Multi-Layer Security Integration Architecture",
    diagramW: 1024,
    diagramH: 350,
    highlights: [
      { icon: Shield, text: "pfSense Firewall" },
      { icon: Radar, text: "Suricata IDS/IPS" },
      { icon: Database, text: "Wazuh SIEM" },
      { icon: Terminal, text: "Kali Linux" },
      { icon: Eye, text: "Log Analysis" },
      { icon: Workflow, text: "Auto Alerting" },
    ],
    tags: [{ label: "Open Source" }, { label: "Real-time", primary: true }],
    githubUrl: "https://github.com/sujallamichhane18/Multi-Layer-Security-Integration-Based-on-SIEM-Solutions",
    stats: [
      { label: "Defense Layers", value: "4+" },
      { label: "Monitoring", value: "24/7" },
      { label: "Detection Rate", value: "99%" },
    ]
  },
  {
    id: "zabbix-monitoring",
    icon: Activity,
    title: "Secure Network Monitoring",
    subtitle: "Zabbix + Sophos + Cisco",
    description: "Implemented a secure network monitoring setup where a Sophos Firewall protects the network perimeter, a Cisco Router handles internal routing, and Zabbix monitors network devices and services using SNMPv3 for real-time detection of performance issues, failures, and security incidents.",
    diagram: zabbixDiagram,
    diagramAlt: "Zabbix Network Monitoring Architecture with Sophos Firewall and Cisco Router",
    diagramW: 1024,
    diagramH: 586,
    highlights: [
      { icon: Activity, text: "Zabbix Server" },
      { icon: Shield, text: "Sophos Firewall" },
      { icon: Network, text: "Cisco Router" },
      { icon: Lock, text: "SNMPv3" },
      { icon: Eye, text: "Real-time Monitoring" },
    ],
    tags: [{ label: "Network Monitoring" }, { label: "SNMPv3", primary: true }],
    stats: [
      { label: "Protocol", value: "SNMPv3" },
      { label: "Monitoring", value: "24/7" },
      { label: "Detection", value: "Real-time" },
    ]
  },
  {
    id: "site-to-site-vpn",
    icon: Network,
    title: "Site-to-Site IPsec VPN",
    subtitle: "pfSense + MikroTik Home Lab",
    description: "Demonstrates a working Site-to-Site IPsec VPN tunnel between a pfSense firewall and a MikroTik router. Connects two LAN networks securely through an encrypted IPsec tunnel for seamless inter-network communication.",
    diagram: siteToSiteVpnDiagram,
    diagramAlt: "Site-to-Site VPN Architecture between pfSense and MikroTik",
    diagramW: 570,
    diagramH: 326,
    highlights: [
      { icon: Shield, text: "pfSense Firewall" },
      { icon: Network, text: "MikroTik Router" },
      { icon: Lock, text: "IPsec Tunnel" },
      { icon: Eye, text: "LAN-to-LAN" },
    ],
    tags: [{ label: "Home Lab" }, { label: "IPsec VPN", primary: true }],
    githubUrl: "https://github.com/sujallamichhane18/sitetositevpn-pfsense-mikrotik-",
    stats: [
      { label: "Protocol", value: "IPsec" },
      { label: "Networks", value: "2 LANs" },
      { label: "Encryption", value: "AES" },
    ]
  },
  {
    id: "ssl-vpn",
    icon: Globe,
    title: "Remote SSL VPN",
    subtitle: "Sophos Connect Configuration",
    description: "Successfully configured a Remote SSL VPN using the Sophos Connect Client, enhancing secure remote access with encrypted and authenticated connections for seamless and secure data exchange.",
    highlights: [
      { icon: Lock, text: "SSL Encryption" },
      { icon: Network, text: "Remote Access" },
      { icon: Shield, text: "Sophos Connect" },
      { icon: Eye, text: "Authentication" },
    ],
    tags: [{ label: "VPN Configuration" }, { label: "Secure Access", primary: true }],
    linkedinUrl: "https://www.linkedin.com/posts/sujal-lamichhane_cybersecurity-vpn-remoteaccess-activity-7287813890015379456-1Mun",
    stats: [
      { label: "Connection Type", value: "SSL" },
      { label: "Access", value: "Remote" },
    ]
  }
];

const ProjectCard = ({ project, index }: { project: ProjectData; index: number }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const Icon = project.icon;
  const externalUrl = project.websiteUrl || project.githubUrl || project.linkedinUrl;
  const hasExternalLink = Boolean(externalUrl);
  const LinkIcon = project.websiteUrl ? Globe : project.githubUrl ? Github : Linkedin;
  const linkLabel = project.websiteUrl ? "Visit website" : project.githubUrl ? "View full project" : "View on LinkedIn";

  // Spotlight tracking: cache the card rect on enter, write cursor position
  // straight to CSS vars. No state, so hovering never re-renders the tree.
  const cacheRect = () => {
    rectRef.current = cardRef.current?.getBoundingClientRect() ?? null;
  };
  const trackCursor = (e: React.PointerEvent) => {
    const el = cardRef.current;
    const rect = rectRef.current;
    if (!el || !rect) return;
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      ref={cardRef}
      layout="position"
      onPointerEnter={cacheRect}
      onPointerMove={trackCursor}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, ease: EASE, delay: (index % 2) * 0.08 }}
      className="spotlight-card group relative flex flex-col border border-foreground/10 rounded-2xl bg-card overflow-hidden shadow-[0_1px_2px_hsl(var(--foreground)/0.04),0_12px_36px_-18px_hsl(var(--foreground)/0.14)] transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_2px_4px_hsl(var(--foreground)/0.05),0_24px_60px_-24px_hsl(var(--accent)/0.30)]"
    >
      {/* Header */}
      <div className="p-6 sm:p-8 pb-0">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-accent/[0.07] ring-1 ring-inset ring-accent/15 text-accent transition-all duration-500 group-hover:bg-accent group-hover:text-accent-foreground group-hover:ring-accent">
              <Icon className="w-[1.35rem] h-[1.35rem]" strokeWidth={1.75} />
            </div>
            <div>
              <p className="text-[0.65rem] font-mono uppercase tracking-[0.22em] text-muted-foreground mb-1.5">
                {project.subtitle}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-foreground">
                {project.title}
              </h3>
            </div>
          </div>

          {hasExternalLink && (
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/10 bg-background text-muted-foreground transition-all duration-300 hover:border-accent hover:text-accent hover:rotate-[8deg]"
              aria-label={linkLabel}
              onClick={(e) => e.stopPropagation()}
            >
              <LinkIcon className="w-4 h-4" />
            </a>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag, idx) => (
            <span
              key={idx}
              className={`px-3 py-1 text-[0.62rem] font-mono uppercase tracking-[0.18em] rounded-full border ${
                tag.primary
                  ? "bg-accent text-accent-foreground border-accent"
                  : "text-muted-foreground border-foreground/15"
              }`}
            >
              {tag.label}
            </span>
          ))}
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-[1.7] mb-6 max-w-prose">
          {project.description}
        </p>

        {/* Stats — hairline row, no boxed cards */}
        <div className="grid grid-cols-3 divide-x divide-foreground/10 border-y border-foreground/10 mb-7">
          {project.stats.map((stat, idx) => (
            <div key={idx} className="px-2 py-4 text-center first:pl-0 last:pr-0">
              <p className="font-display text-xl sm:text-2xl font-medium text-accent tabular-nums">{stat.value}</p>
              <p className="text-[0.56rem] font-mono uppercase tracking-[0.16em] text-muted-foreground mt-1.5 leading-tight">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Architecture Diagram — floating browser-chrome frame */}
      {project.diagram && (
        <div className="relative mx-6 sm:mx-8 mb-7">
          {/* accent glow behind the frame */}
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[1.25rem] bg-accent/[0.07] blur-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          <figure className="relative overflow-hidden rounded-xl border border-foreground/10 bg-white shadow-[0_1px_2px_hsl(var(--foreground)/0.04),0_10px_30px_-16px_hsl(var(--foreground)/0.18)]">
            {/* chrome bar */}
            <div className="flex items-center gap-1.5 border-b border-foreground/[0.07] bg-muted/40 px-3 py-2">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-foreground/15" />
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-foreground/15" />
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent/40" />
              <span className="ml-2 h-3.5 flex-1 max-w-[60%] rounded-sm bg-foreground/[0.06]" />
            </div>
            {!imageLoaded && (
              <div aria-hidden="true" className="absolute inset-x-0 top-9 bottom-0 bg-muted animate-pulse" />
            )}
            <img
              src={project.diagram}
              alt={project.diagramAlt}
              width={project.diagramW ?? 1024}
              height={project.diagramH ?? 640}
              className={`w-full h-auto transition-all duration-700 ease-out ${imageLoaded ? "opacity-100" : "opacity-0"} group-hover:scale-[1.04]`}
              loading="lazy"
              decoding="async"
              onLoad={() => setImageLoaded(true)}
            />
          </figure>
        </div>
      )}

      {/* Tech Stack */}
      <div className="px-6 sm:px-8 pb-7 mt-auto">
        <p className="text-[0.6rem] font-mono uppercase tracking-[0.24em] text-muted-foreground mb-4">
          stack
        </p>
        <div className="flex flex-wrap gap-2">
          {project.highlights.map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-2 rounded-lg border border-foreground/10 bg-foreground/[0.02] pl-1.5 pr-3 py-1.5 text-[0.72rem] font-medium text-foreground/80 transition-colors hover:border-accent/30 hover:text-foreground"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                <item.icon className="w-3 h-3" strokeWidth={2} />
              </span>
              {item.text}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      {hasExternalLink && (
        <a
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-fill group/cta flex items-center justify-between gap-3 px-6 sm:px-8 py-4 border-t border-foreground/10 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-foreground transition-colors duration-300 hover:text-accent-foreground"
        >
          <span className="cta-fill-bg" aria-hidden="true" />
          <span className="relative">{linkLabel}</span>
          <ArrowUpRight className="relative w-4 h-4 transition-all duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
        </a>
      )}
    </motion.article>
  );
};

/** Full-width featured card for ThreatBase — larger diagram, inline stats,
 *  pulsing live badge. Reuses the spotlight tracking from ProjectCard. */
const FeaturedCard = ({ project }: { project: ProjectData }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const Icon = project.icon;

  const cacheRect = () => {
    rectRef.current = cardRef.current?.getBoundingClientRect() ?? null;
  };
  const trackCursor = (e: React.PointerEvent) => {
    const el = cardRef.current;
    const rect = rectRef.current;
    if (!el || !rect) return;
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      ref={cardRef}
      onPointerEnter={cacheRect}
      onPointerMove={trackCursor}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: EASE }}
      className="spotlight-card group relative overflow-hidden rounded-2xl border border-accent/25 bg-card shadow-[0_1px_2px_hsl(var(--foreground)/0.04),0_16px_48px_-20px_hsl(var(--accent)/0.28)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_2px_4px_hsl(var(--foreground)/0.05),0_30px_70px_-26px_hsl(var(--accent)/0.4)]"
    >
      {/* accent wash behind the featured card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-accent/[0.06] to-transparent"
      />

      <div className="relative grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* Text column */}
        <div className="flex flex-col p-6 sm:p-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-[0.6rem] font-mono uppercase tracking-[0.24em] text-muted-foreground">
              live product
            </span>
          </div>

          <div className="flex items-start gap-4 mb-5">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/[0.07] ring-1 ring-inset ring-accent/15 text-accent">
              <Icon className="w-[1.35rem] h-[1.35rem]" strokeWidth={1.75} />
            </div>
            <div>
              <p className="text-[0.62rem] font-mono uppercase tracking-[0.22em] text-muted-foreground mb-1.5">
                {project.subtitle}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                {project.title}
              </h3>
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-[1.7] mb-8 max-w-prose">
            {project.description}
          </p>

          {/* Stats — hairline row */}
          <div className="grid grid-cols-3 divide-x divide-foreground/10 border-y border-foreground/10 mb-7">
            {project.stats.map((stat, idx) => (
              <div key={idx} className="px-2 py-4 text-center first:pl-0 last:pr-0">
                <p className="font-display text-xl sm:text-2xl font-medium text-accent tabular-nums">{stat.value}</p>
                <p className="text-[0.56rem] font-mono uppercase tracking-[0.16em] text-muted-foreground mt-1.5 leading-tight">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Stack chips */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.highlights.map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-2 rounded-lg border border-foreground/10 bg-foreground/[0.02] pl-1.5 pr-3 py-1.5 text-[0.72rem] font-medium text-foreground/80 transition-colors hover:border-accent/30 hover:text-foreground"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                  <item.icon className="w-3 h-3" strokeWidth={2} />
                </span>
                {item.text}
              </span>
            ))}
          </div>

          {/* CTA */}
          {project.websiteUrl && (
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-fill group/cta mt-auto inline-flex w-fit items-center justify-between gap-3 px-6 py-4 rounded-xl border border-accent/30 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-foreground transition-colors duration-300 hover:text-accent-foreground"
            >
              <span className="cta-fill-bg" aria-hidden="true" />
              <span className="relative">Visit ThreatBase</span>
              <ArrowUpRight className="relative w-4 h-4 transition-all duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
            </a>
          )}
        </div>

        {/* Diagram column */}
        <div className="relative border-t lg:border-t-0 lg:border-l border-foreground/10 bg-muted/30 p-6 sm:p-8 flex items-center">
          <figure className="relative w-full overflow-hidden rounded-xl border border-foreground/10 bg-white shadow-[0_1px_2px_hsl(var(--foreground)/0.04),0_10px_30px_-16px_hsl(var(--foreground)/0.18)]">
            <div className="flex items-center gap-1.5 border-b border-foreground/[0.07] bg-muted/40 px-3 py-2">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-foreground/15" />
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-foreground/15" />
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent/40" />
              <span className="ml-2 h-3.5 flex-1 max-w-[60%] rounded-sm bg-foreground/[0.06]" />
            </div>
            {!imageLoaded && (
              <div aria-hidden="true" className="absolute inset-x-0 top-9 bottom-0 bg-muted animate-pulse" />
            )}
            <img
              src={project.diagram}
              alt={project.diagramAlt}
              width={project.diagramW ?? 1024}
              height={project.diagramH ?? 640}
              className={`w-full h-auto transition-all duration-700 ease-out ${imageLoaded ? "opacity-100" : "opacity-0"} group-hover:scale-[1.03]`}
              loading="eager"
              decoding="async"
              onLoad={() => setImageLoaded(true)}
            />
          </figure>
        </div>
      </div>
    </motion.article>
  );
};

export const Projects = () => {
  const [filter, setFilter] = useState<Category | "all">("all");

  const visible = projects.filter(
    (p) => filter === "all" || categoryOf[p.id] === filter
  );
  // ThreatBase leads the page as a full-width featured card; under any
  // non-product filter it falls back into the normal grid.
  const showFeatured = visible[0]?.id === "threatbase";
  const rest = showFeatured ? visible.slice(1) : visible;

  return (
    <section className="py-8 sm:py-12">
      {/* Header — statement block */}
      <div className="max-w-6xl mx-auto mb-10 sm:mb-14 px-4 pb-8">
        <p className="text-[0.65rem] font-mono uppercase tracking-[0.24em] text-muted-foreground mb-4">
          / selected work · 2024–2026
        </p>
        <h1 className="font-display font-semibold lowercase tracking-[-0.03em] text-5xl sm:text-6xl md:text-7xl text-foreground mb-5">
          <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
            <motion.span
              className="block"
              initial={{ y: "115%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              projects<span className="text-accent">.</span>
            </motion.span>
          </span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6, ease: EASE }}
          className="text-muted-foreground text-base sm:text-lg max-w-xl leading-relaxed"
        >
          Security engineering work — from live threat intelligence to detection pipelines and hardened network infrastructure.
        </motion.p>

        {/* Filter row */}
        <motion.div
          role="group"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap items-center gap-2"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6, ease: EASE }}
        >
          {filters.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={active}
                className={`px-4 py-1.5 text-[0.62rem] font-mono uppercase tracking-[0.18em] rounded-full border transition-all duration-300 ${
                  active
                    ? "bg-accent text-accent-foreground border-accent shadow-[0_6px_18px_-8px_hsl(var(--accent)/0.5)]"
                    : "text-muted-foreground border-foreground/15 hover:border-accent/40 hover:text-foreground"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </motion.div>

        <motion.div
          aria-hidden="true"
          className="mt-6 h-px w-full origin-left bg-foreground/10"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
        />
      </div>

      {/* Featured — ThreatBase full-width */}
      {showFeatured && (
        <div className="max-w-6xl mx-auto px-4 mb-10 sm:mb-12">
          <FeaturedCard project={visible[0]} />
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto px-4">
        {(showFeatured ? rest : visible).map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      {/* Closing strip */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="max-w-6xl mx-auto mt-20 sm:mt-28 px-4"
      >
        <div className="border-t border-foreground/10 pt-14 pb-4 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-8">
          <div>
            <p className="text-[0.65rem] font-mono uppercase tracking-[0.24em] text-muted-foreground mb-3">
              next
            </p>
            <p className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-foreground lowercase leading-[1.05]">
              have something<br className="hidden sm:block" /> to build<span className="text-accent">?</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/contact"
              className="group inline-flex items-center gap-2 h-12 px-6 rounded-full border border-foreground/15 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-foreground transition-all duration-300 hover:border-accent hover:text-accent"
            >
              Contact
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="https://github.com/sujallamichhane18"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 h-12 px-7 rounded-full bg-accent text-accent-foreground text-[0.72rem] font-medium uppercase tracking-[0.2em] transition-all duration-300 hover:gap-4 shadow-[0_8px_24px_-10px_hsl(var(--accent)/0.5)]"
            >
              <Github className="w-4 h-4" />
              View GitHub
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
