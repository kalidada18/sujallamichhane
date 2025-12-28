
import React from "react";
import { motion } from "framer-motion";
import { Github, ArrowUpRight, Shield, Server, Eye, Network, Workflow, Bug, Terminal, Database, Cpu, Lock, Activity, Radar, FileCode } from "lucide-react";
import siemDiagram from "@/assets/siem-architecture.png";
import socFrameworkDiagram from "@/assets/soc-framework-architecture.png";

export const Projects = () => {
  const majorProjectHighlights = [
    { icon: Shield, text: "pfSense + Suricata (Logs)" },
    { icon: Database, text: "Wazuh SIEM (Collection)" },
    { icon: Workflow, text: "Shuffle SOAR (Webhooks)" },
    { icon: Eye, text: "VirusTotal, AlienVault, AbuseIPDB" },
    { icon: Cpu, text: "OpenEDR Cloud (Endpoint)" },
    { icon: Terminal, text: "Python Logic (Analysis)" },
    { icon: Bug, text: "TheHive & Discord" },
  ];

  const minorProjectHighlights = [
    { icon: Shield, text: "pfSense Firewall" },
    { icon: Radar, text: "Suricata IDS/IPS" },
    { icon: Database, text: "Wazuh SIEM" },
    { icon: Terminal, text: "Kali Linux Testing" },
  ];

  return (
    <section className="py-12">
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
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            My Work
          </h2>
          <div className="w-16 h-1 bg-foreground mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Major Project Card */}
          <motion.div 
            className="group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <div className="h-full bg-card border border-border rounded-2xl p-8 hover:border-foreground/20 transition-all duration-300 hover:shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-muted rounded-xl">
                  <Network className="w-6 h-6 text-foreground" />
                </div>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-muted text-foreground text-xs rounded-full font-medium flex items-center gap-1.5">
                    <FileCode className="w-3 h-3" />
                    Open Source
                  </span>
                  <span className="px-3 py-1 bg-foreground text-background text-xs rounded-full font-medium">
                    60% Reduced Manual Handling
                  </span>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Unified SOC Framework
              </h3>
              
              <p className="text-muted-foreground leading-relaxed mb-6">
                Unified SOC framework with pfSense, Suricata, Wazuh, Shuffle SOAR, and OpenEDR Cloud endpoint protection. 
                Automated threat intel enrichment via VirusTotal, AlienVault, and AbuseIPDB with Python logic analysis, 
                automated IP blocking, TheHive case management, and Discord notifications.
              </p>

              {/* Architecture Diagram */}
              <div className="mb-6 rounded-xl overflow-hidden border border-border bg-white">
                <img 
                  src={socFrameworkDiagram} 
                  alt="Unified SOC Framework Architecture"
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {majorProjectHighlights.map((item, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-lg text-sm text-muted-foreground"
                  >
                    <item.icon className="w-3.5 h-3.5" />
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>

              <a
                href="https://github.com/sujallamichhane18/Integration-of-Open-Source-Security-Tools-for-a-Unified-SOC-Framework"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-foreground font-medium hover:underline underline-offset-4 transition-all group/link"
              >
                View Project
                <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Minor Project Card */}
          <motion.div 
            className="group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="h-full bg-card border border-border rounded-2xl p-8 hover:border-foreground/20 transition-all duration-300 hover:shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-muted rounded-xl">
                  <Lock className="w-6 h-6 text-foreground" />
                </div>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-muted text-foreground text-xs rounded-full font-medium flex items-center gap-1.5">
                    <FileCode className="w-3 h-3" />
                    Open Source
                  </span>
                  <span className="px-3 py-1 bg-foreground text-background text-xs rounded-full font-medium">
                    Real-time Monitoring
                  </span>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Multi-Layer Security Integration
              </h3>
              
              <p className="text-muted-foreground leading-relaxed mb-6">
                Developed a comprehensive security solution with SIEM integration, featuring real-time log analysis and automated alerting. 
                Enterprise-grade architecture with centralized monitoring, pfSense firewall, and Suricata IDS/IPS for deep packet inspection.
              </p>

              {/* Architecture Diagram */}
              <div className="mb-6 rounded-xl overflow-hidden border border-border">
                <img 
                  src={siemDiagram} 
                  alt="Multi-Layer Security Integration Architecture"
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {minorProjectHighlights.map((item, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-lg text-sm text-muted-foreground"
                  >
                    <item.icon className="w-3.5 h-3.5" />
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>

              <a
                href="https://github.com/sujallamichhane18/Multi-Layer-Security-Integration-Based-on-SIEM-Solutions"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-foreground font-medium hover:underline underline-offset-4 transition-all group/link"
              >
                View Project
                <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
