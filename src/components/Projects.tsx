import React, { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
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
    tags: [
      { label: "Open Source" },
      { label: "Automation", primary: true }
    ],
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
    tags: [
      { label: "Open Source" },
      { label: "Real-time", primary: true }
    ],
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
    tags: [
      { label: "Network Monitoring" },
      { label: "SNMPv3", primary: true }
    ],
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
    tags: [
      { label: "Home Lab" },
      { label: "IPsec VPN", primary: true }
    ],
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
    tags: [
      { label: "VPN Configuration" },
      { label: "Secure Access", primary: true }
    ],
    linkedinUrl: "https://www.linkedin.com/posts/sujal-lamichhane_cybersecurity-vpn-remoteaccess-activity-7287813890015379456-1Mun",
    stats: [
      { label: "Connection Type", value: "SSL" },
      { label: "Access", value: "Remote" },
    ]
  }
];

// 3D Card with tilt effect
const ProjectCard = ({ project, index }: { project: ProjectData; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { stiffness: 150, damping: 20 };
  const rotateX = useSpring(useTransform(y, [-100, 100], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(x, [-100, 100], [-8, 8]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const Icon = project.icon;
  const hasExternalLink = project.githubUrl || project.linkedinUrl;
  const externalUrl = project.githubUrl || project.linkedinUrl;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.15, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group"
      style={{ perspective: 1200 }}
    >
      <motion.article
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative bg-card/80 backdrop-blur-xl border border-border rounded-3xl overflow-hidden transition-colors duration-500 hover:border-accent/50"
      >
        {/* Gradient overlay on hover */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: 'radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), hsl(var(--accent) / 0.08), transparent 40%)'
          }}
        />

        {/* Header */}
        <div className="p-6 sm:p-8 pb-0">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              <motion.div 
                className="relative p-4 bg-gradient-to-br from-accent/20 to-primary/10 rounded-2xl border border-accent/20"
                whileHover={{ scale: 1.1, rotate: 5 }}
                style={{ transform: "translateZ(40px)" }}
              >
                <Icon className="w-6 h-6 text-accent" />
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-accent/20 blur-xl"
                  animate={{ opacity: isHovered ? 0.6 : 0 }}
                />
              </motion.div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">{project.subtitle}</p>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground">{project.title}</h3>
              </div>
            </div>
            
            {hasExternalLink && (
              <motion.a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-border bg-background/50 hover:bg-accent/10 hover:border-accent/50 transition-all"
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.95 }}
                style={{ transform: "translateZ(30px)" }}
                onClick={(e) => e.stopPropagation()}
              >
                {project.githubUrl ? <Github className="w-5 h-5" /> : <Linkedin className="w-5 h-5" />}
              </motion.a>
            )}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${
                  tag.primary
                    ? "bg-accent/20 text-accent border border-accent/30"
                    : "bg-muted text-muted-foreground border border-border"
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
              <motion.div
                key={idx}
                className="text-center p-3 rounded-xl bg-muted/50 border border-border"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + idx * 0.1 }}
                style={{ transform: "translateZ(20px)" }}
              >
                <p className="text-lg sm:text-xl font-bold text-foreground">{stat.value}</p>
                <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wide">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Architecture Diagram */}
        {project.diagram && (
          <motion.div
            className="mx-6 sm:mx-8 mb-6 rounded-2xl overflow-hidden border border-border bg-white relative"
            style={{ transform: "translateZ(25px)" }}
          >
            {!imageLoaded && (
              <div className="absolute inset-0 bg-muted animate-pulse" />
            )}
            <motion.img
              src={project.diagram}
              alt={project.diagramAlt}
              className={`w-full h-auto transition-all duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
              whileHover={{ scale: 1.02 }}
            />
          </motion.div>
        )}

        {/* Tech Stack */}
        <div className="px-6 sm:px-8 pb-6 sm:pb-8">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
            <Sparkles className="w-3 h-3" />
            Tech Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {project.highlights.map((item, idx) => (
              <motion.div
                key={idx}
                className="flex items-center gap-2 px-3 py-2 bg-muted/50 rounded-lg border border-border text-xs font-medium text-foreground hover:bg-accent/10 hover:border-accent/30 transition-all cursor-default"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + idx * 0.05 }}
                whileHover={{ scale: 1.05, y: -2 }}
              >
                <item.icon className="w-3.5 h-3.5 text-accent" />
                {item.text}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        {hasExternalLink && (
          <motion.a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 py-4 border-t border-border bg-muted/30 text-foreground font-medium hover:bg-accent/10 transition-all group/cta"
            whileHover={{ backgroundColor: "hsl(var(--accent) / 0.1)" }}
          >
            <span>{project.githubUrl ? "View Full Project" : "View on LinkedIn"}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover/cta:translate-x-1 group-hover/cta:-translate-y-1" />
          </motion.a>
        )}
      </motion.article>
    </motion.div>
  );
};

export const Projects = () => {
  return (
    <section className="py-8 sm:py-12">
      {/* Hero Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-4xl mx-auto mb-12 sm:mb-20 px-4"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6"
        >
          <Shield className="w-4 h-4" />
          Security Projects
        </motion.div>
        
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
          Building Secure
          <span className="block text-accent">Digital Defenses</span>
        </h1>
        
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Open-source security solutions designed to protect, detect, and respond to modern cyber threats with enterprise-grade capabilities.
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
        <motion.a
          href="https://github.com/sujallamichhane18"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background font-medium rounded-full hover:opacity-90 transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          <Github className="w-5 h-5" />
          View GitHub Profile
          <ExternalLink className="w-4 h-4" />
        </motion.a>
      </motion.div>
    </section>
  );
};
