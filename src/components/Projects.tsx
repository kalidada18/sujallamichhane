import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ArrowUpRight, Shield, ChevronDown } from "lucide-react";
import siemDiagram from "@/assets/siem-architecture.png";
import socFrameworkDiagram from "@/assets/soc-framework-architecture.png";

interface ProjectData {
  id: string;
  title: string;
  description: string;
  diagram: string;
  diagramAlt: string;
  tags: { label: string; primary?: boolean }[];
  githubUrl: string;
}

const projects: ProjectData[] = [
  {
    id: "soc-framework",
    title: "Unified SOC Framework",
    description: "Unified SOC framework with pfSense, Suricata, Wazuh, Shuffle SOAR, and OpenEDR Cloud endpoint protection. Automated threat intel enrichment via VirusTotal, AlienVault, and AbuseIPDB with Python logic analysis, automated IP blocking, TheHive case management, and Discord notifications.",
    diagram: socFrameworkDiagram,
    diagramAlt: "Unified SOC Framework Architecture",
    tags: [
      { label: "Open Source" },
      { label: "60% Reduced Manual Handling", primary: true }
    ],
    githubUrl: "https://github.com/sujallamichhane18/Integration-of-Open-Source-Security-Tools-for-a-Unified-SOC-Framework",
  },
  {
    id: "siem-integration",
    title: "Multi-Layer Security Integration",
    description: "Developed a comprehensive security solution with SIEM integration, featuring real-time log analysis and automated alerting.",
    diagram: siemDiagram,
    diagramAlt: "Multi-Layer Security Integration Architecture",
    tags: [
      { label: "Open Source" },
      { label: "Real-time Monitoring", primary: true }
    ],
    githubUrl: "https://github.com/sujallamichhane18/Multi-Layer-Security-Integration-Based-on-SIEM-Solutions",
  }
];

const ProjectCard = ({ project, index }: { project: ProjectData; index: number }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
      className="p-8 sm:p-10 bg-card/60 backdrop-blur-sm border border-border rounded-2xl hover:border-border/80 transition-colors duration-300"
    >
      {/* Title */}
      <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 leading-tight">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-muted-foreground text-base leading-relaxed mb-6">
        {project.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-3 mb-6">
        {project.tags.map((tag, idx) => (
          <span
            key={idx}
            className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full transition-all ${
              tag.primary
                ? "text-accent border border-accent/40"
                : "text-foreground border border-border bg-card/50"
            }`}
          >
            {!tag.primary && <Shield className="w-4 h-4" />}
            {tag.label}
          </span>
        ))}
      </div>

      {/* Expandable Architecture Diagram */}
      <div className="mb-6">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
        >
          <motion.span
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.span>
          <span>{isExpanded ? "Hide" : "View"} Architecture Diagram</span>
        </button>
        
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="mt-4 rounded-xl overflow-hidden border border-border bg-white">
                <img
                  src={project.diagram}
                  alt={project.diagramAlt}
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* View Project Link */}
      <motion.a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-foreground font-semibold hover:text-accent transition-colors group"
        whileHover={{ x: 4 }}
      >
        View Project
        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </motion.a>
    </motion.article>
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
        className="text-center max-w-4xl mx-auto mb-12 sm:mb-16 px-4"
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
          Open-source security solutions designed to protect, detect, and respond to modern cyber threats.
        </p>
      </motion.div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto px-4">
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
        className="text-center mt-16 px-4"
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
        </motion.a>
      </motion.div>
    </section>
  );
};
