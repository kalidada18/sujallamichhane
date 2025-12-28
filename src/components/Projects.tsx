
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ArrowUpRight, Shield, Eye, Network, Workflow, Bug, Terminal, Database, Cpu, Lock, Radar, FileCode, RotateCcw } from "lucide-react";
import siemDiagram from "@/assets/siem-architecture.png";
import socFrameworkDiagram from "@/assets/soc-framework-architecture.png";

interface ProjectCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  diagram: string;
  diagramAlt: string;
  highlights: { icon: React.ElementType; text: string }[];
  tags: { label: string; primary?: boolean }[];
  githubUrl: string;
  delay: number;
}

const ProjectCard = ({ icon: Icon, title, description, diagram, diagramAlt, highlights, tags, githubUrl, delay }: ProjectCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div 
      className="group perspective-1000 h-[600px]"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
    >
      <motion.div
        className="relative w-full h-full cursor-pointer"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
        style={{ transformStyle: "preserve-3d" }}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        {/* Front of Card */}
        <div 
          className="absolute inset-0 bg-card border border-border rounded-2xl p-8 hover:border-foreground/30 transition-all duration-300 hover:shadow-xl backface-hidden"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <motion.div 
                className="p-3 bg-muted rounded-xl"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Icon className="w-6 h-6 text-foreground" />
              </motion.div>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, idx) => (
                  <motion.span 
                    key={idx}
                    className={`px-3 py-1 text-xs rounded-full font-medium flex items-center gap-1.5 ${
                      tag.primary 
                        ? "bg-foreground text-background" 
                        : "bg-muted text-foreground"
                    }`}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    {!tag.primary && <FileCode className="w-3 h-3" />}
                    {tag.label}
                  </motion.span>
                ))}
              </div>
            </div>
            <motion.div
              className="text-muted-foreground text-xs flex items-center gap-1"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <RotateCcw className="w-3 h-3" />
              Click to flip
            </motion.div>
          </div>
          
          <motion.h3 
            className="text-2xl font-bold text-foreground mb-4"
            whileHover={{ x: 4 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {title}
          </motion.h3>
          
          <p className="text-muted-foreground leading-relaxed mb-6 line-clamp-4">
            {description}
          </p>

          {/* Architecture Diagram with hover zoom */}
          <motion.div 
            className="mb-6 rounded-xl overflow-hidden border border-border bg-white"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <img 
              src={diagram} 
              alt={diagramAlt}
              className="w-full h-auto"
              loading="lazy"
            />
          </motion.div>

          <motion.a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-foreground font-medium hover:underline underline-offset-4 transition-all"
            onClick={(e) => e.stopPropagation()}
            whileHover={{ x: 4 }}
          >
            View Project
            <motion.span
              whileHover={{ x: 2, y: -2 }}
            >
              <ArrowUpRight className="w-4 h-4" />
            </motion.span>
          </motion.a>
        </div>

        {/* Back of Card */}
        <div 
          className="absolute inset-0 bg-card border border-border rounded-2xl p-8 backface-hidden overflow-y-auto"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-foreground">Tech Stack & Features</h3>
            <motion.div
              className="text-muted-foreground text-xs flex items-center gap-1"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <RotateCcw className="w-3 h-3" />
              Click to flip back
            </motion.div>
          </div>

          <div className="grid gap-3">
            {highlights.map((item, index) => (
              <motion.div 
                key={index}
                className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl text-sm text-foreground border border-transparent hover:border-foreground/20 transition-all"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.02, 
                  x: 8,
                  backgroundColor: "hsl(var(--muted))" 
                }}
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <item.icon className="w-5 h-5 text-foreground" />
                </motion.div>
                <span className="font-medium">{item.text}</span>
              </motion.div>
            ))}
          </div>

          <motion.a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-foreground text-background font-medium rounded-xl hover:opacity-90 transition-all"
            onClick={(e) => e.stopPropagation()}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Github className="w-5 h-5" />
            View on GitHub
            <ArrowUpRight className="w-4 h-4" />
          </motion.a>
        </div>
      </motion.div>
    </motion.div>
  );
};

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
    { icon: Shield, text: "pfSense Firewall Protection" },
    { icon: Radar, text: "Suricata IDS/IPS Detection" },
    { icon: Database, text: "Wazuh SIEM Platform" },
    { icon: Terminal, text: "Kali Linux Penetration Testing" },
    { icon: Eye, text: "Real-time Log Analysis" },
    { icon: Workflow, text: "Automated Alerting System" },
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
          <p className="text-muted-foreground mb-4">Click cards to explore tech stack details</p>
          <div className="w-16 h-1 bg-foreground mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <ProjectCard
            icon={Network}
            title="Unified SOC Framework"
            description="Unified SOC framework with pfSense, Suricata, Wazuh, Shuffle SOAR, and OpenEDR Cloud endpoint protection. Automated threat intel enrichment via VirusTotal, AlienVault, and AbuseIPDB with Python logic analysis, automated IP blocking, TheHive case management, and Discord notifications."
            diagram={socFrameworkDiagram}
            diagramAlt="Unified SOC Framework Architecture"
            highlights={majorProjectHighlights}
            tags={[
              { label: "Open Source" },
              { label: "60% Reduced Manual Handling", primary: true }
            ]}
            githubUrl="https://github.com/sujallamichhane18/Integration-of-Open-Source-Security-Tools-for-a-Unified-SOC-Framework"
            delay={0.1}
          />

          <ProjectCard
            icon={Lock}
            title="Multi-Layer Security Integration"
            description="Developed a comprehensive security solution with SIEM integration, featuring real-time log analysis and automated alerting. Enterprise-grade architecture with centralized monitoring, pfSense firewall, and Suricata IDS/IPS for deep packet inspection."
            diagram={siemDiagram}
            diagramAlt="Multi-Layer Security Integration Architecture"
            highlights={minorProjectHighlights}
            tags={[
              { label: "Open Source" },
              { label: "Real-time Monitoring", primary: true }
            ]}
            githubUrl="https://github.com/sujallamichhane18/Multi-Layer-Security-Integration-Based-on-SIEM-Solutions"
            delay={0.2}
          />
        </div>
      </motion.div>
    </section>
  );
};
