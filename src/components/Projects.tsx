
import { motion } from "framer-motion";
import { Github, Shield, Link } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const projects = [
  {
    title: "Secta Browser Extension",
    description: "A comprehensive security browser extension featuring phishing protection, HTTPS enforcement, IP analysis, and real-time security alerts. Built to enhance user security while browsing the internet.",
    github: "https://github.com/sujallamichhane18/Secta-Browerextension",
    techStack: ["JavaScript", "Browser Security", "Network Security", "Real-time Monitoring"]
  },
  {
    title: "Honeypot",
    description: "A Java-based honeypot system designed to detect and track potential security threats by creating decoy systems that appear vulnerable to attackers. This tool helps in understanding attack patterns and improving security defenses.",
    github: "https://github.com/sujallamichhane18/honeypot-java",
    techStack: ["Java", "Network Security", "Threat Detection", "Security Monitoring"]
  },
  {
    title: "Ransomware Simulation",
    description: "An educational tool that simulates ransomware behavior to demonstrate encryption techniques and security vulnerabilities. Designed for cybersecurity training and awareness in controlled environments.",
    github: "https://github.com/sujallamichhane18/Ransomware-Simulation",
    techStack: ["Python", "Cryptography", "System Security", "Education"]
  },
  {
    title: "DOS Attack Tool",
    description: "A powerful DOS (Denial of Service) attack simulation tool developed in Python. This tool demonstrates various DOS attack vectors and can be used for security testing and educational purposes.",
    github: "https://github.com/sujallamichhane18/dos-attack",
    techStack: ["Python", "Network Security", "Cybersecurity"]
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

const Projects = () => {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-[#080810] to-[#0A1020]">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto px-4"
      >
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-playfair mb-4">
            Security Projects
          </h2>
          <p className="text-cyber-light/70 text-lg">
            Practical applications of cybersecurity principles showcasing my expertise and technical capabilities
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * (index + 1) }}
              whileHover={{ y: -5 }}
            >
              <Card className="glass-card group transition-all duration-300 bg-cyber-dark/50 border border-cyber-accent/20 h-full hover:border-cyber-accent/40 hover:bg-cyber-dark/70">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Shield className="h-6 w-6 text-cyber-accent/80 group-hover:text-cyber-accent" />
                    <span className="px-2 py-1 bg-cyber-accent/10 text-cyber-accent text-xs rounded-full">
                      Security Tool
                    </span>
                  </div>
                  <CardTitle className="text-xl sm:text-2xl text-white group-hover:text-cyber-accent transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-cyber-light/70 group-hover:text-cyber-light/90">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 rounded-full text-xs bg-cyber-accent/20 text-cyber-accent hover:bg-cyber-accent/30 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white hover:text-cyber-accent transition-colors group"
                  >
                    <Github className="group-hover:rotate-12 transition-transform" size={20} />
                    <span>View on GitHub</span>
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
