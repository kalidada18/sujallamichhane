
import React from "react";
import { motion } from "framer-motion";
import { Shield, Eye, Network, Terminal, Database, ExternalLink } from "lucide-react";
import siemDiagram from "@/assets/siem-architecture.png";

export const Projects = () => {
  const minorProjectTools = [
    { name: "pfSense", icon: Shield, description: "Firewall & Router" },
    { name: "Wazuh", icon: Eye, description: "SIEM Solution" },
    { name: "Suricata", icon: Network, description: "IDS/IPS" },
    { name: "Kali Linux", icon: Terminal, description: "Penetration Testing" }
  ];

  const majorProjectTools = [
    { name: "pfSense", icon: Shield, description: "Firewall & API" },
    { name: "Suricata", icon: Network, description: "IDS/IPS" },
    { name: "Wazuh", icon: Eye, description: "SIEM Platform" },
    { name: "Shuffle SOAR", icon: Network, description: "Automation" },
    { name: "TheHive", icon: Database, description: "Case Management" },
    { name: "Cortex", icon: Eye, description: "Analysis Engine" }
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
          <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-soft">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-muted">
                <Database className="h-6 w-6 sm:h-8 sm:w-8 text-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
                  Integration of Open-Source and Enterprise Security Tools for a Unified SOC Framework
                </h3>
                <span className="px-3 py-1 bg-foreground text-background text-sm rounded-full font-medium">
                  Major Project
                </span>
              </div>
            </div>
            
            <div className="space-y-6 text-muted-foreground">
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-3">Overview</h4>
                <p className="text-base leading-relaxed">
                  Designed and implemented a unified Security Operations Center (SOC) framework by integrating multiple open-source and enterprise-grade security solutions to achieve centralized monitoring, automated response, and enhanced threat visibility.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-foreground mb-3">Key Integrations</h4>
                <ul className="space-y-3 text-base">
                  <li className="flex items-start gap-3">
                    <span className="text-foreground mt-1">•</span>
                    <span><span className="font-semibold text-foreground">Network Security:</span> pfSense (firewall) and Suricata (IDS/IPS) for real-time network traffic monitoring and intrusion detection.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-foreground mt-1">•</span>
                    <span><span className="font-semibold text-foreground">SIEM Platform:</span> Wazuh for log aggregation, correlation, and security event management.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-foreground mt-1">•</span>
                    <span><span className="font-semibold text-foreground">SOAR Automation:</span> Shuffle to orchestrate automated workflows for alert triage and incident response.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-foreground mt-1">•</span>
                    <span><span className="font-semibold text-foreground">Threat Intelligence & Analysis:</span> TheHive (case management) integrated with Cortex, AlienVault OTX, and VirusTotal for threat enrichment and investigation.</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-foreground mb-3">Enhanced Automation & Incident Response</h4>
                <ul className="space-y-3 text-base">
                  <li className="flex items-start gap-3">
                    <span className="text-foreground mt-1">•</span>
                    <span>Implemented automatic blocking of malicious IPs via the pfSense API by adding IPs to a dedicated alias list and enforcing blocking rules at the WAN interface.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-foreground mt-1">•</span>
                    <span>Built SOAR playbooks to trigger IP blocking in real-time based on threat intelligence enrichment.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-foreground mt-1">•</span>
                    <span>Automated correlation and enrichment of security alerts from multiple sources, reducing manual alert handling by ~60%.</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-foreground mb-3">Tech Stack</h4>
                <p className="text-base">
                  pfSense (API) | Suricata | Wazuh | Shuffle SOAR | TheHive | Cortex | AlienVault OTX | VirusTotal | Python | REST APIs | Linux
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {majorProjectTools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  className="relative group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                >
                  <div className="bg-muted border border-border rounded-xl p-4 hover:bg-foreground hover:text-background transition-all duration-300 text-center">
                    <tool.icon className="w-6 h-6 mx-auto mb-2" />
                    <h4 className="font-medium text-sm mb-1">{tool.name}</h4>
                    <p className="text-xs opacity-70">{tool.description}</p>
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
          <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-soft">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-muted">
                <Database className="h-6 w-6 sm:h-8 sm:w-8 text-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
                  Multi-layer Security Integration with SIEM Solution
                </h3>
                <span className="px-3 py-1 bg-muted text-foreground text-sm rounded-full font-medium">
                  Minor Project
                </span>
              </div>
            </div>
            
            <p className="text-muted-foreground text-base mb-6 leading-relaxed">
              A comprehensive security architecture that implements multiple defense layers with centralized monitoring and threat intelligence. 
              This enterprise-grade solution integrates Wazuh SIEM for real-time security event correlation, pfSense firewall for network perimeter protection, 
              and Suricata IDS/IPS for deep packet inspection and intrusion prevention.
            </p>

            {/* Architecture Diagram */}
            <div className="mb-8 rounded-xl overflow-hidden border border-border">
              <img 
                src={siemDiagram} 
                alt="Multi-Layer Security Integration Architecture by Sujal Lamichhane (CEH)"
                className="w-full h-auto"
              />
            </div>

            <div className="flex flex-wrap gap-3 mb-8">
              <a
                href="https://www.linkedin.com/posts/sujal-lamichhane_cybersecurity-siem-threatdetection-activity-7358856801150267392-VFxi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 bg-muted border border-border rounded-lg text-foreground hover:bg-foreground hover:text-background transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span className="text-sm">LinkedIn: SIEM Threat Detection</span>
              </a>
              
              <a
                href="https://www.linkedin.com/posts/sujal-lamichhane_cybersecurity-siem-wazuh-activity-7333424429273649153-6bpX"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 bg-muted border border-border rounded-lg text-foreground hover:bg-foreground hover:text-background transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span className="text-sm">LinkedIn: Wazuh SIEM</span>
              </a>

              <span className="inline-flex items-center gap-2 px-3 py-2 bg-green-50 border border-green-200 rounded-lg text-green-700">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-sm">VirusTotal hash comparison integrated</span>
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {minorProjectTools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  className="relative group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.2, duration: 0.5 }}
                >
                  <div className="bg-muted border border-border rounded-xl p-4 hover:bg-foreground hover:text-background transition-all duration-300 text-center">
                    <tool.icon className="w-6 h-6 mx-auto mb-2" />
                    <h4 className="font-medium text-sm mb-1">{tool.name}</h4>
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
