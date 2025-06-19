
import React from "react";
import { motion } from "framer-motion";
import { Github, Shield, ExternalLink, Network, Eye, Terminal, Server } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const miniProjects = [
  {
    title: "DOS Attack Tool",
    description: "A powerful DOS (Denial of Service) attack simulation tool developed in Python. This tool demonstrates various DOS attack vectors and can be used for security testing and educational purposes.",
    github: "https://github.com/sujallamichhane18/dos-attack",
    techStack: ["Python", "Network Security", "Cybersecurity"]
  },
  {
    title: "Ransomware Simulation",
    description: "An educational tool that simulates ransomware behavior to demonstrate encryption techniques and security vulnerabilities. Designed for cybersecurity training and awareness in controlled environments.",
    github: "https://github.com/sujallamichhane18/Ransomware-Simulation",
    techStack: ["Python", "Cryptography", "System Security", "Education"]
  },
  {
    title: "DNS Spoofing Tool",
    description: "A DNS spoofing tool implemented in Python that demonstrates DNS security vulnerabilities. This tool is designed for educational purposes and security testing in controlled environments.",
    github: "https://github.com/sujallamichhane18/dns-spoofing-tool",
    techStack: ["Python", "DNS Security", "Network Analysis"]
  },
  {
    title: "Disk Filler - System Resource Exploiter",
    description: "A sophisticated Java-based program demonstrating system resource exploitation techniques. This educational tool illustrates how malicious software can impact system storage and performance.",
    github: "https://github.com/sujallamichhane18/DiskFiller-malicious-java-program",
    techStack: ["Java", "System Security", "Malware Analysis", "Resource Management"]
  }
];

const mainProjects = [
  {
    title: "Secta Browser Extension",
    description: "A comprehensive security browser extension featuring phishing protection, HTTPS enforcement, IP analysis, and real-time security alerts. Built to enhance user security while browsing the internet.",
    github: "https://github.com/sujallamichhane18/Secta-Browerextension",
    techStack: ["JavaScript", "Browser Security", "Network Security", "Real-time Monitoring"]
  }
];

const ProjectCard = React.memo(({ project, index, isMini = false }: { project: typeof miniProjects[0], index: number, isMini?: boolean }) => (
  <motion.div
    key={index}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, duration: 0.4 }}
    whileHover={{ y: -5, transition: { duration: 0.2 } }}
  >
    <Card className="h-full bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-[1px] border-gray-700/50 shadow-lg hover:shadow-xl hover:border-gray-600/50 transition-all duration-300">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between mb-2">
          <Shield className="h-6 w-6 text-cyan-400" />
          <span className={`px-2 py-1 text-xs rounded-full font-medium ${
            isMini 
              ? "bg-purple-900/30 text-purple-400" 
              : "bg-cyan-900/30 text-cyan-400"
          }`}>
            {isMini ? "Mini Project" : "Security Tool"}
          </span>
        </div>
        <CardTitle className="text-xl sm:text-2xl text-white group-hover:text-cyber-accent transition-colors">
          {project.title}
        </CardTitle>
        <CardDescription className="text-gray-300 text-sm leading-relaxed">
          {project.description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2 mb-5">
          {project.techStack.map((tech, techIndex) => (
            <span
              key={techIndex}
              className="px-3 py-1 rounded-full text-xs bg-gray-800/70 text-cyan-300 border border-gray-700/50"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex justify-between items-center">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white hover:text-cyan-300 transition-colors group"
          >
            <Github className="group-hover:rotate-12 transition-transform" size={18} />
            <span className="text-sm font-medium">View Source</span>
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-cyan-300 transition-colors"
          >
            <ExternalLink size={18} />
          </a>
        </div>
      </CardContent>
    </Card>
  </motion.div>
));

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
                <Server className="h-8 w-8 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Multi-layer Security Integration with SIEM Solution
                </h3>
                <span className="px-3 py-1 bg-indigo-900/50 text-indigo-300 text-sm rounded-full font-medium">
                  Featured Architecture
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

        {/* Main Projects */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Main Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {mainProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} isMini={false} />
            ))}
          </div>
        </div>

        {/* Mini Projects */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Mini Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {miniProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} isMini={true} />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
