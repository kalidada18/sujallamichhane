import React, { useState } from "react";
import { motion } from "framer-motion";
import { Github, ArrowUpRight, Shield, Eye, Network, Workflow, Bug, Terminal, Database, Cpu, Lock, Radar, ExternalLink, Sparkles, Linkedin, Globe, Activity } from "lucide-react";
import siemDiagram from "@/assets/siem-architecture.png";
import socFrameworkDiagram from "@/assets/soc-framework-architecture.png";
import zabbixDiagram from "@/assets/zabbix-network-architecture.png";
import siteToSiteVpnDiagram from "@/assets/site-to-site-vpn-architecture.png";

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
  stats: { label: string; value: string }[];
}

const projects: ProjectData[] = [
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

const ProjectCard = ({ project, index }: { project: ProjectData; index: number }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const Icon = project.icon;
  const hasExternalLink = project.githubUrl || project.linkedinUrl;
  const externalUrl = project.githubUrl || project.linkedinUrl;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
    >
      <article className="glass-section overflow-hidden">
        {/* Header */}
        <div className="p-6 sm:p-8 pb-0">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              <div className="relative p-4 rounded-2xl border border-accent/20" style={{ background: 'hsl(var(--accent) / 0.1)' }}>
                <Icon className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">{project.subtitle}</p>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground">{project.title}</h3>
              </div>
            </div>
            
            {hasExternalLink && (
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl transition-colors"
                style={{
                  background: 'hsl(var(--card) / 0.4)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid hsl(var(--foreground) / 0.08)',
                }}
                onClick={(e) => e.stopPropagation()}
              >
                {project.githubUrl ? <Github className="w-5 h-5" /> : <Linkedin className="w-5 h-5" />}
              </a>
            )}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className={`px-3 py-1.5 text-xs font-medium rounded-full ${
                  tag.primary
                    ? "bg-accent/20 text-accent border border-accent/30"
                    : "glass-tag"
                }`}
              >
                {tag.label}
              </span>
            ))}
          </div>

          {/* Description */}
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {project.stats.map((stat, idx) => (
              <div
                key={idx}
                className="text-center p-3 rounded-xl"
                style={{
                  background: 'hsl(var(--card) / 0.4)',
                  border: '1px solid hsl(var(--foreground) / 0.06)',
                }}
              >
                <p className="text-lg sm:text-xl font-bold text-foreground">{stat.value}</p>
                <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Architecture Diagram */}
        {project.diagram && (
          <div className="mx-6 sm:mx-8 mb-6 rounded-2xl overflow-hidden border border-foreground/10 bg-white relative">
            {!imageLoaded && (
              <div className="absolute inset-0 bg-muted animate-pulse" />
            )}
            <img
              src={project.diagram}
              alt={project.diagramAlt}
              className={`w-full h-auto transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
            />
          </div>
        )}

        {/* Tech Stack */}
        <div className="px-6 sm:px-8 pb-6 sm:pb-8">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
            <Sparkles className="w-3 h-3" />
            Tech Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {project.highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass-tag"
              >
                <item.icon className="w-3.5 h-3.5 text-accent" />
                {item.text}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        {hasExternalLink && (
          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 py-4 border-t border-foreground/10 text-foreground font-medium transition-colors hover:bg-foreground/[0.03]"
          >
            <span>{project.githubUrl ? "View Full Project" : "View on LinkedIn"}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        )}
      </article>
    </motion.div>
  );
};

export const Projects = () => {
  return (
    <section className="py-8 sm:py-12">
      {/* Hero Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mb-12 sm:mb-20 px-4"
      >
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-foreground tracking-tight lowercase mb-4">
          projects<span className="text-accent">.</span>
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg max-w-xl leading-relaxed">
          Open-source security solutions to protect, detect, and respond to modern cyber threats.
        </p>
      </motion.div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-7xl mx-auto px-4">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="text-center mt-16 sm:mt-20 px-4"
      >
        <p className="text-muted-foreground mb-6">Want to collaborate on security projects?</p>
        <a
          href="https://github.com/sujallamichhane18"
          target="_blank"
          rel="noopener noreferrer"
          className="glass-button-primary inline-flex"
        >
          <Github className="w-5 h-5" />
          View GitHub Profile
          <ExternalLink className="w-4 h-4" />
        </a>
      </motion.div>
    </section>
  );
};
