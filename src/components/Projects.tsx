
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
    { name: "Palo Alto", icon: Shield, description: "Enterprise Firewall" },
    { name: "Suricata", icon: Network, description: "IDS/IPS" },
    { name: "Wazuh", icon: Eye, description: "SIEM Platform" },
    { name: "Shuffle SOAR", icon: Network, description: "Automation" },
    { name: "Splunk SOAR", icon: Database, description: "SOAR Platform" },
    { name: "Splunk Enterprise", icon: Database, description: "Analytics" },
    { name: "Red Hat Linux 9", icon: Terminal, description: "OS Platform" }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#0c1428] to-[#1a2a4a]">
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
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            My Cybersecurity Projects
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Real-world cybersecurity implementations and security solutions
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-6"></div>
        </motion.div>

        {/* Major Project: Unified SOC Framework */}
        <motion.div 
          className="relative max-w-5xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="bg-gradient-to-br from-purple-900/50 to-indigo-900/50 backdrop-blur-lg border border-purple-500/40 rounded-xl p-6 sm:p-8 shadow-2xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
              <div className="p-3 rounded-full bg-purple-600/40 border border-purple-500/60 flex-shrink-0">
                <Database className="h-6 w-6 sm:h-8 sm:w-8 text-purple-300" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  Integration of Open-Source and Enterprise Security Tools for a Unified SOC Framework
                </h3>
                <span className="px-3 py-1 bg-purple-600/50 text-purple-200 text-sm rounded-full font-medium">
                  Major Project
                </span>
              </div>
            </div>
            
            <div className="space-y-6 text-gray-200">
              <div>
                <h4 className="text-lg font-semibold text-white mb-3">Overview</h4>
                <p className="text-base sm:text-lg leading-relaxed">
                  Designed and implemented a unified Security Operations Center (SOC) framework by integrating multiple open-source and enterprise-grade security solutions to achieve centralized monitoring, automated response, and enhanced threat visibility.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-white mb-3">Key Integrations</h4>
                <ul className="space-y-3 text-base sm:text-lg">
                  <li className="flex items-start gap-3">
                    <span className="text-purple-400 mt-1">•</span>
                    <span><span className="font-semibold text-white">Network Security:</span> pfSense (firewall) and Suricata (IDS/IPS) for real-time network traffic monitoring and intrusion detection.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-purple-400 mt-1">•</span>
                    <span><span className="font-semibold text-white">SIEM Platform:</span> Wazuh for log aggregation, correlation, and security event management.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-purple-400 mt-1">•</span>
                    <span><span className="font-semibold text-white">SOAR Automation:</span> Shuffle to orchestrate automated workflows for alert triage and incident response.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-purple-400 mt-1">•</span>
                    <span><span className="font-semibold text-white">Threat Intelligence & Analysis:</span> TheHive (case management) integrated with Cortex, AlienVault OTX, and VirusTotal for threat enrichment and investigation.</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-white mb-3">Enhanced Automation & Incident Response</h4>
                <ul className="space-y-3 text-base sm:text-lg">
                  <li className="flex items-start gap-3">
                    <span className="text-purple-400 mt-1">•</span>
                    <span>Implemented automatic blocking of malicious IPs via the pfSense API by adding IPs to a dedicated alias list and enforcing blocking rules at the WAN interface to prevent external threats from reaching internal networks.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-purple-400 mt-1">•</span>
                    <span>Built SOAR playbooks to trigger IP blocking in real-time based on threat intelligence enrichment.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-purple-400 mt-1">•</span>
                    <span>Automated correlation and enrichment of security alerts from multiple sources, reducing manual alert handling by ~60%.</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-white mb-3">Tech Stack</h4>
                <p className="text-base sm:text-lg">
                  pfSense (API) | Suricata | Wazuh | Shuffle SOAR | TheHive | Cortex | AlienVault OTX | VirusTotal | Python | REST APIs | Linux
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-8">
              {majorProjectTools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  className="relative group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                >
                  <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-lg p-3 sm:p-4 hover:bg-white/10 hover:border-purple-500/30 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-purple-500/10">
                    <tool.icon className="w-6 h-6 sm:w-8 sm:h-8 text-purple-400 mx-auto mb-2 sm:mb-3" />
                    <h4 className="text-white font-medium text-sm mb-1">{tool.name}</h4>
                    <p className="text-white/60 text-xs">{tool.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Minor Project: Multi-layer Security Integration Section */}
        <motion.div 
          className="relative max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="bg-gradient-to-br from-indigo-900/40 to-purple-900/40 backdrop-blur-lg border border-indigo-500/30 rounded-xl p-6 sm:p-8 shadow-2xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
              <div className="p-3 rounded-full bg-indigo-600/30 border border-indigo-500/50 flex-shrink-0">
                <Database className="h-6 w-6 sm:h-8 sm:w-8 text-indigo-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  Multi-layer Security Integration with SIEM Solution
                </h3>
                <span className="px-3 py-1 bg-purple-900/50 text-purple-300 text-sm rounded-full font-medium">
                  Minor Project
                </span>
              </div>
            </div>
            
            <p className="text-gray-300 text-base sm:text-lg mb-6 leading-relaxed">
              A comprehensive security architecture that implements multiple defense layers with centralized monitoring and threat intelligence. 
              This enterprise-grade solution integrates Wazuh SIEM for real-time security event correlation, pfSense firewall for network perimeter protection, 
              and Suricata IDS/IPS for deep packet inspection and intrusion prevention. The system features automated threat detection, 
              VirusTotal hash comparison for malware analysis, and unified incident response capabilities across all security layers.
            </p>

            {/* Architecture Diagram */}
            <div className="mb-8 rounded-lg overflow-hidden border border-white/10 bg-white/5">
              <img 
                src={siemDiagram} 
                alt="Multi-Layer Security Integration Architecture by Sujal Lamichhane (CEH) - SIEM solution with pfSense firewall, Suricata IDS/IPS, Wazuh SIEM, and VirusTotal hash comparison for comprehensive threat detection and network security"
                className="w-full h-auto"
              />
            </div>

            <div className="flex flex-wrap gap-3 sm:gap-4 mb-8">
              <a
                href="https://www.linkedin.com/posts/sujal-lamichhane_cybersecurity-siem-threatdetection-activity-7358856801150267392-VFxi?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEWsbvsBiAzibSChSTDJyuZs2hLmTTEtkL0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white/90 hover:bg-white/10 hover:border-indigo-500/30 transition-colors"
                aria-label="View LinkedIn post: SIEM Threat Detection"
              >
                <ExternalLink className="w-4 h-4 text-indigo-300" />
                <span className="text-sm">LinkedIn: SIEM Threat Detection</span>
              </a>
              
              <a
                href="https://www.linkedin.com/posts/sujal-lamichhane_cybersecurity-siem-wazuh-activity-7333424429273649153-6bpX?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEWsbvsBiAzibSChSTDJyuZs2hLmTTEtkL0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white/90 hover:bg-white/10 hover:border-indigo-500/30 transition-colors"
                aria-label="View LinkedIn post: Wazuh SIEM"
              >
                <ExternalLink className="w-4 h-4 text-indigo-300" />
                <span className="text-sm">LinkedIn: Wazuh SIEM</span>
              </a>

              <span className="inline-flex items-center gap-2 px-3 py-2 bg-emerald-500/10 border border-emerald-400/20 rounded-lg text-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-sm">VirusTotal hash comparison integrated</span>
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {minorProjectTools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  className="relative group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.2, duration: 0.5 }}
                >
                  <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-lg p-3 sm:p-4 hover:bg-white/10 hover:border-indigo-500/30 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-indigo-500/10">
                    <tool.icon className="w-6 h-6 sm:w-8 sm:h-8 text-indigo-400 mx-auto mb-2 sm:mb-3" />
                    <h4 className="text-white font-medium text-sm mb-1">{tool.name}</h4>
                    <p className="text-white/60 text-xs">{tool.description}</p>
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
