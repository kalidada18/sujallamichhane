
import React from "react";
import { motion } from "framer-motion";
import { Github, Shield, ExternalLink, Network, Eye, Terminal, Server, Lock, Database, Activity, Zap } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const Projects = () => {
  const securityTools = [
    { name: "pfSense", icon: Shield, description: "Firewall & Router" },
    { name: "Wazuh", icon: Eye, description: "SIEM Solution" },
    { name: "Suricata", icon: Network, description: "IDS/IPS" },
    { name: "Kali Linux", icon: Terminal, description: "Penetration Testing" }
  ];

  const smallProjects = [
    {
      title: "DOS Attack Tool",
      description: "Educational DOS attack simulation tool for security testing.",
      github: "https://github.com/sujallamichhane18/dos-attack",
      icon: Zap
    },
    {
      title: "Ransomware Simulation",
      description: "Educational ransomware behavior simulation for training.",
      github: "https://github.com/sujallamichhane18/Ransomware-Simulation",
      icon: Lock
    },
    {
      title: "Secta Browser Extension",
      description: "Security browser extension with phishing protection.",
      github: "https://github.com/sujallamichhane18/Secta-Browerextension",
      icon: Shield
    }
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
            Security Projects
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Practical applications of cybersecurity principles showcasing my expertise and technical capabilities
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-6"></div>
        </motion.div>

        {/* Multi-layer Security Integration Section */}
        <motion.div 
          className="relative max-w-5xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="bg-gradient-to-br from-indigo-900/40 to-purple-900/40 backdrop-blur-lg border border-indigo-500/30 rounded-xl p-8 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-full bg-indigo-600/30 border border-indigo-500/50">
                <Database className="h-8 w-8 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Multi-layer Security Integration with SIEM Solution
                </h3>
                <span className="px-3 py-1 bg-purple-900/50 text-purple-300 text-sm rounded-full font-medium">
                  Minor Project
                </span>
              </div>
            </div>
            
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Comprehensive security architecture implementing multiple defense layers with centralized monitoring. 
              This integration combines network security, intrusion detection, and real-time threat analysis through 
              a unified SIEM platform, providing enterprise-grade protection and incident response capabilities.
            </p>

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
                  <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-lg p-4 hover:bg-white/10 hover:border-indigo-500/30 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-indigo-500/10">
                    <tool.icon className="w-8 h-8 text-indigo-400 mx-auto mb-3" />
                    <h4 className="text-white font-medium text-sm mb-1">{tool.name}</h4>
                    <p className="text-white/60 text-xs">{tool.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Small Projects Section */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Small Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {smallProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <Card className="h-full bg-gradient-to-br from-gray-900/60 to-gray-800/60 border border-gray-700/40 shadow-lg hover:shadow-xl hover:border-gray-600/50 transition-all duration-300">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between mb-2">
                      <project.icon className="h-6 w-6 text-cyan-400" />
                      <span className="px-2 py-1 text-xs rounded-full font-medium bg-cyan-900/30 text-cyan-400">
                        Small Project
                      </span>
                    </div>
                    <CardTitle className="text-lg text-white">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-gray-300 text-sm">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-white hover:text-cyan-300 transition-colors group"
                      >
                        <Github className="group-hover:rotate-12 transition-transform" size={16} />
                        <span className="text-sm font-medium">View Source</span>
                      </a>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-cyan-300 transition-colors"
                      >
                        <ExternalLink size={16} />
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
