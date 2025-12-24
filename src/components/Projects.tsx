
import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ScanEye, Network, TerminalSquare, DatabaseZap, Workflow, ServerCog, Github, ExternalLink } from "lucide-react";
import siemDiagram from "@/assets/siem-architecture.png";
import socFrameworkDiagram from "@/assets/soc-framework-architecture.png";

export const Projects = () => {
  const minorProjectTools = [
    { name: "pfSense", icon: ShieldCheck, description: "Firewall & Router" },
    { name: "Wazuh", icon: ScanEye, description: "SIEM Solution" },
    { name: "Suricata", icon: Network, description: "IDS/IPS" },
    { name: "Kali Linux", icon: TerminalSquare, description: "Penetration Testing" }
  ];

  const majorProjectTools = [
    { name: "pfSense", icon: ShieldCheck, description: "Firewall & API" },
    { name: "Suricata", icon: Network, description: "IDS/IPS" },
    { name: "Wazuh", icon: ScanEye, description: "SIEM Platform" },
    { name: "Shuffle SOAR", icon: Workflow, description: "Automation" },
    { name: "TheHive", icon: DatabaseZap, description: "Case Management" },
    { name: "Cortex", icon: ServerCog, description: "Analysis Engine" }
  ];

  return (
    <section className="py-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto px-4"
      >
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            My Cybersecurity Projects
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real-world cybersecurity implementations and security solutions
          </p>
          <div className="w-24 h-1 bg-foreground mx-auto mt-6 rounded-full"></div>
        </motion.div>

        {/* Major Project */}
        <motion.div 
          className="relative max-w-5xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-foreground text-background">
                <DatabaseZap className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
                  Unified SOC Framework Integration
                </h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-foreground text-background text-sm rounded-full font-medium">
                    Major Project
                  </span>
                  <span className="px-3 py-1 bg-green-600 text-white text-sm rounded-full font-medium">
                    Open Source
                  </span>
                </div>
              </div>
              <a
                href="https://github.com/sujallamichhane18/Integration-of-Open-Source-Security-Tools-for-a-Unified-SOC-Framework"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-muted hover:bg-foreground hover:text-background border border-border rounded-lg transition-all duration-300 text-sm font-medium"
              >
                <Github className="w-4 h-4" />
                <span className="hidden sm:inline">View on GitHub</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            
            <p className="text-muted-foreground text-base leading-relaxed mb-6">
              Designed and implemented a unified Security Operations Center framework with automated threat detection and response. 
              Logs from pfSense and Suricata are collected in Wazuh SIEM and forwarded to Shuffle SOAR via webhooks. 
              OpenEDR Cloud is used with agents enrolled to endpoints for protection.
              The SOAR playbook extracts source IPs and enriches them with threat intelligence from VirusTotal, AlienVault OTX, and AbuseIPDB. 
              Using Python logic for analysis, IPs with severity &gt;7 and high malicious confidence are automatically blocked in pfSense. 
              Alerts above level 3 trigger alert creation in TheHive, while severity &gt;7 creates full cases. 
              All events are notified to the team via Discord, reducing manual alert handling by ~60%.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="w-2 h-2 rounded-full bg-foreground"></span>
                <span>pfSense + Suricata (Logs)</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="w-2 h-2 rounded-full bg-foreground"></span>
                <span>Wazuh SIEM (Collection)</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="w-2 h-2 rounded-full bg-foreground"></span>
                <span>Shuffle SOAR (Webhooks)</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="w-2 h-2 rounded-full bg-foreground"></span>
                <span>VirusTotal, AlienVault, AbuseIPDB</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="w-2 h-2 rounded-full bg-foreground"></span>
                <span>OpenEDR Cloud (Endpoint)</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="w-2 h-2 rounded-full bg-foreground"></span>
                <span>Python Logic (Analysis & Blocking)</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="w-2 h-2 rounded-full bg-foreground"></span>
                <span>TheHive & Discord</span>
              </div>
            </div>

            {/* Architecture Diagram */}
            <div className="mb-6 rounded-xl overflow-hidden border border-border bg-white">
              <img 
                src={socFrameworkDiagram} 
                alt="Unified SOC Framework Architecture by Sujal Lamichhane - featuring pfSense, Wazuh SIEM, Shuffle SOAR, TheHive, and OpenEDR"
                className="w-full h-auto"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {majorProjectTools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  className="relative group"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.05, duration: 0.4 }}
                >
                  <div className="bg-muted border border-border rounded-xl p-3 hover:bg-foreground hover:text-background transition-all duration-300 text-center">
                    <tool.icon className="w-5 h-5 mx-auto mb-1.5" />
                    <h4 className="font-medium text-xs">{tool.name}</h4>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Minor Project */}
        <motion.div 
          className="relative max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-muted">
                <ServerCog className="h-6 w-6 sm:h-7 sm:w-7 text-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
                  Multi-layer Security Integration with SIEM
                </h3>
                <span className="px-3 py-1 bg-muted text-foreground text-sm rounded-full font-medium">
                  Minor Project
                </span>
              </div>
              <a
                href="https://github.com/sujallamichhane18/Multi-Layer-Security-Integration-Based-on-SIEM-Solutions"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-muted hover:bg-foreground hover:text-background border border-border rounded-lg transition-all duration-300 text-sm font-medium"
              >
                <Github className="w-4 h-4" />
                <span className="hidden sm:inline">View on GitHub</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            
            <p className="text-muted-foreground text-base mb-6 leading-relaxed">
              Enterprise-grade security architecture implementing multiple defense layers with centralized monitoring. 
              Integrates Wazuh SIEM for real-time event correlation, pfSense firewall for perimeter protection, 
              and Suricata IDS/IPS for deep packet inspection with VirusTotal hash comparison.
            </p>

            {/* Architecture Diagram */}
            <div className="mb-6 rounded-xl overflow-hidden border border-border">
              <img 
                src={siemDiagram} 
                alt="Multi-Layer Security Integration Architecture by Sujal Lamichhane (CEH)"
                className="w-full h-auto"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {minorProjectTools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  className="relative group"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1, duration: 0.4 }}
                >
                  <div className="bg-muted border border-border rounded-xl p-3 hover:bg-foreground hover:text-background transition-all duration-300 text-center">
                    <tool.icon className="w-5 h-5 mx-auto mb-1.5" />
                    <h4 className="font-medium text-xs mb-0.5">{tool.name}</h4>
                    <p className="text-xs opacity-70">{tool.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};
