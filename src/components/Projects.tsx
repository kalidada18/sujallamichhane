
import React from "react";
import { motion } from "framer-motion";
import { Shield, Eye, Network, Terminal, Database, ExternalLink } from "lucide-react";
import siemDiagram from "@/assets/siem-architecture.png";

export const Projects = () => {
  const securityTools = [
    { name: "pfSense", icon: Shield, description: "Firewall & Router" },
    { name: "Wazuh", icon: Eye, description: "SIEM Solution" },
    { name: "Suricata", icon: Network, description: "IDS/IPS" },
    { name: "Kali Linux", icon: Terminal, description: "Penetration Testing" }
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
            Practical applications of cybersecurity principles showcasing expertise in threat intelligence, SIEM implementation, digital forensics, and network security by Sujal Lamichhane (CEH)
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-6"></div>
        </motion.div>

        {/* Multi-layer Security Integration Section */}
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
              Developed by <strong>Sujal Lamichhane (CEH)</strong>, this comprehensive security architecture implements multiple defense layers with centralized monitoring using Wazuh SIEM, pfSense firewall, and Suricata IDS/IPS. 
              This integration combines network security, intrusion detection, and real-time threat analysis through 
              a unified SIEM platform, providing enterprise-grade protection and incident response capabilities. The project includes VirusTotal hash comparison for enhanced malware detection and threat intelligence.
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
              {securityTools.map((tool, index) => (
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
