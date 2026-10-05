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
      onPointerEnter={cacheRect}
      onPointerMove={trackCursor}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, ease: EASE, delay: (index % 2) * 0.08 }}
      className="spotlight-card group relative flex flex-col border border-foreground/10 rounded-xl bg-card overflow-hidden transition-colors duration-500 hover:border-accent/40"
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
              className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/10 text-muted-foreground transition-colors hover:border-accent hover:text-accent"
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
        <p className="text-sm text-muted-foreground leading-[1.7] mb-7 max-w-prose">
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

      {/* Architecture Diagram */}
      {project.diagram && (
        <div className="mx-6 sm:mx-8 mb-7 rounded-lg overflow-hidden border border-foreground/10 bg-white relative">
          {!imageLoaded && <div className="absolute inset-0 bg-muted animate-pulse" />}
          <img
            src={project.diagram}
            alt={project.diagramAlt}
            width={project.diagramW ?? 1024}
            height={project.diagramH ?? 640}
            className={`w-full h-auto transition-all duration-700 ease-out ${imageLoaded ? "opacity-100" : "opacity-0"} group-hover:scale-[1.02]`}
            loading="lazy"
            decoding="async"
            onLoad={() => setImageLoaded(true)}
          />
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
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-accent/10 text-accent">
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
          <ArrowUpRight className="relative w-4 h-4 transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
        </a>
      )}
    </motion.article>
  );
};

export const Projects = () => {
  return (
    <section className="py-8 sm:py-12">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-12 sm:mb-16 px-4 pb-8">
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
          Open-source security solutions to protect, detect, and respond to modern cyber threats.
        </motion.p>
        <motion.div
          aria-hidden="true"
          className="mt-8 h-px w-full origin-left bg-foreground/10"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto px-4">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="max-w-6xl mx-auto mt-16 sm:mt-20 px-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-foreground/10 pt-10"
      >
        <p className="font-display text-xl sm:text-2xl font-medium tracking-tight text-foreground lowercase">
          want to collaborate on security<span className="text-accent">?</span>
        </p>
        <a
          href="https://github.com/sujallamichhane18"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 h-12 px-7 rounded-full bg-accent text-accent-foreground text-[0.72rem] font-medium uppercase tracking-[0.2em] transition-all hover:gap-4"
        >
          <Github className="w-4 h-4" />
          View GitHub
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </motion.div>
    </section>
  );
};
