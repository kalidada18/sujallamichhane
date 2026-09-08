import React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Github, ArrowUpRight, Shield, Eye, Network, Workflow, Bug, Terminal, Database, Cpu, Lock, Radar, Linkedin, Globe, Activity } from "lucide-react";
import { ExhibitHeading } from "@/components/dossier";
import { cn } from "@/lib/utils";
import siemDiagram from "@/assets/siem-architecture.png";
import socFrameworkDiagram from "@/assets/soc-framework-architecture.png";
import zabbixDiagram from "@/assets/zabbix-network-architecture.png";
import siteToSiteVpnDiagram from "@/assets/site-to-site-vpn-architecture.png";

const threatbaseImg = "/sujal-uploads/threatbase.png";

interface ProjectData {
  id: string;
  icon: React.ElementType;
  title: string;
  subtitle: string;
  description: string;
  diagram?: string;
  diagramAlt?: string;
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

// Masking-tape corners that anchor a taped-in exhibit image.
function TapeCorners() {
  return (
    <>
      <span
        aria-hidden="true"
        className="tape"
        style={{ top: "-0.55rem", left: "1.25rem", transform: "rotate(-4deg)" }}
      />
      <span
        aria-hidden="true"
        className="tape"
        style={{ top: "-0.55rem", right: "1.25rem", transform: "rotate(4deg)" }}
      />
    </>
  );
}

const ExhibitSheet = ({ project, index }: { project: ProjectData; index: number }) => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const Icon = project.icon;
  const externalUrl = project.websiteUrl || project.githubUrl || project.linkedinUrl;
  const hasExternalLink = Boolean(externalUrl);
  const LinkIcon = project.websiteUrl ? Globe : project.githubUrl ? Github : Linkedin;
  const linkLabel = project.websiteUrl ? "Visit website" : project.githubUrl ? "View full project" : "View on LinkedIn";
  const num = String(index + 1).padStart(2, "0");
  const evidenceId = `EX-PJ-${num}`;

  return (
    <motion.article
      ref={ref}
      id={`exhibit-${project.id}`}
      initial={{ opacity: 0, y: reduce ? 0 : 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="case-sheet case-sheet-hover p-6 sm:p-8"
    >
      {/* Sheet header: evidence id + status tab */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <span className="evidence-id">{evidenceId}</span>
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-muted-foreground">
          {project.subtitle}
        </span>
      </div>

      <div className="flex items-start gap-4 sm:gap-5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-border bg-foreground/[0.03] text-accent">
          <Icon className="h-[1.4rem] w-[1.4rem]" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h3 className="font-display text-2xl sm:text-[1.7rem] font-semibold tracking-tight text-foreground">
            {project.title}
            <span className="text-accent">.</span>
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className={cn(
                  "border px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em]",
                  tag.primary
                    ? "border-accent text-accent"
                    : "border-border text-muted-foreground"
                )}
              >
                {tag.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="mt-6 text-[0.95rem] leading-relaxed text-foreground/90 max-w-prose">
        {project.description}
      </p>

      {/* Metadata row — ruled, tabular, never boxed metric cards */}
      <dl className="mt-6 file-rule flex flex-wrap divide-x divide-border">
        {project.stats.map((stat, idx) => (
          <div key={idx} className="flex-1 min-w-[7rem] px-4 py-4 first:pl-0">
            <dt className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted-foreground">
              {stat.label}
            </dt>
            <dd className="mt-1 font-display text-lg font-medium tabular-nums text-foreground">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Taped-in architecture diagram */}
      {project.diagram && (
        <figure className="mt-7">
          <div className="relative">
            <TapeCorners />
            <div className="archive-image">
              <img
                src={project.diagram}
                alt={project.diagramAlt ?? project.title}
                loading="lazy"
                className="w-full h-auto bg-white"
              />
            </div>
          </div>
          <figcaption className="mt-3 flex items-center gap-3">
            <span className="evidence-id">{`EV-${num}-ARCH`}</span>
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">
              Fig. {num} — {project.diagramAlt}
            </span>
          </figcaption>
        </figure>
      )}

      {/* Stack as ruled evidence chips */}
      <div className="mt-7">
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-muted-foreground mb-3">
          stack
        </p>
        <div className="flex flex-wrap gap-2">
          {project.highlights.map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-2 border border-border bg-card px-2.5 py-1.5 text-[0.72rem] text-foreground"
            >
              <item.icon className="h-3.5 w-3.5 text-accent" strokeWidth={2} aria-hidden="true" />
              {item.text}
            </span>
          ))}
        </div>
      </div>

      {/* External action */}
      {hasExternalLink && (
        <a
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-queued mt-7 w-full sm:w-auto"
        >
          <LinkIcon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          {linkLabel}
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </a>
      )}
    </motion.article>
  );
};

export const Projects = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();

  return (
    <section className="py-4 sm:py-8">
      <ExhibitHeading
        tab="Exhibit A — Project File"
        evidenceId="EX-PROJECTS-01"
        title="case exhibits."
        italicWord="exhibits"
        note="real deployments, real diagrams, taped into the file"
      />

      {/* Cross-reference index: one manila tab per exhibit, jump to its sheet */}
      <nav aria-label="Exhibit index" className="mb-10 sm:mb-14 -mx-1 overflow-x-auto pb-1">
        <div className="flex items-end gap-1 w-max px-1">
          {projects.map((p, i) => (
            <a
              key={p.id}
              href={`#exhibit-${p.id}`}
              className="exhibit-tab px-3.5 py-1.5 text-[0.62rem] shrink-0 no-underline"
            >
              <span className="font-mono tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              {p.title}
            </a>
          ))}
        </div>
        <div className="file-rule-double mt-0" aria-hidden="true" />
      </nav>

      {/* One sheet per exhibit */}
      <div ref={ref} className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
        {projects.map((project, index) => (
          <ExhibitSheet key={project.id} project={project} index={index} />
        ))}
      </div>

      {/* Closing stamped CTA */}
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mt-14 sm:mt-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 file-rule-double pt-8"
      >
        <p className="font-display text-xl sm:text-2xl font-medium lowercase tracking-tight text-foreground">
          want to collaborate on security<span className="text-accent">?</span>
        </p>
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
