
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Github, ArrowUpRight, Shield, Eye, Network, Workflow, Bug, Terminal, Database, Cpu, Lock, Radar, FileCode, RotateCcw } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import siemDiagram from "@/assets/siem-architecture.png";
import socFrameworkDiagram from "@/assets/soc-framework-architecture.png";

// Skeleton Card Component
const ProjectCardSkeleton = () => {
  return (
    <div className="min-h-[400px] md:min-h-[600px] bg-card border border-border rounded-2xl p-4 sm:p-6 md:p-8 animate-pulse">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Skeleton className="w-12 h-12 rounded-xl" />
          <div className="flex gap-2">
            <Skeleton className="w-24 h-6 rounded-full" />
            <Skeleton className="w-32 h-6 rounded-full" />
          </div>
        </div>
        <Skeleton className="w-20 h-4 rounded" />
      </div>
      
      <Skeleton className="w-3/4 h-8 rounded mb-4" />
      
      <div className="space-y-2 mb-6">
        <Skeleton className="w-full h-4 rounded" />
        <Skeleton className="w-full h-4 rounded" />
        <Skeleton className="w-2/3 h-4 rounded" />
      </div>

      <Skeleton className="w-full h-48 rounded-xl mb-6" />

      <Skeleton className="w-28 h-5 rounded" />
    </div>
  );
};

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
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <motion.div 
      className="group perspective-1000 min-h-[400px] md:min-h-[600px]"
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
          className="absolute inset-0 bg-card border border-border rounded-2xl p-4 sm:p-6 md:p-8 hover:border-foreground/30 transition-all duration-300 hover:shadow-xl backface-hidden overflow-y-auto"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 mb-4 sm:mb-6">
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
            className="text-xl sm:text-2xl font-bold text-foreground mb-3 sm:mb-4"
            whileHover={{ x: 4 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {title}
          </motion.h3>
          
          <p className="text-muted-foreground leading-relaxed mb-4 sm:mb-6 text-xs sm:text-sm">
            {description}
          </p>

          {/* Architecture Diagram with loading skeleton */}
          <motion.div
            className="mb-4 sm:mb-6 rounded-xl overflow-hidden border border-border bg-white relative"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-muted">
                <div className="w-full h-48 animate-pulse bg-gradient-to-r from-muted via-muted-foreground/10 to-muted bg-[length:200%_100%] animate-shimmer" />
              </div>
            )}
            <img 
              src={diagram} 
              alt={diagramAlt}
              className={`w-full h-auto transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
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
          className="absolute inset-0 bg-card border border-border rounded-2xl p-4 sm:p-6 md:p-8 backface-hidden overflow-y-auto"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg sm:text-xl font-bold text-foreground">Tech Stack & Features</h3>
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
  const [isLoading, setIsLoading] = useState(false);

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
          {isLoading ? (
            <>
              <ProjectCardSkeleton />
              <ProjectCardSkeleton />
            </>
          ) : (
            <>
              <ProjectCard
                icon={Lock}
                title="Multi-Layer Security Integration"
                description="Enterprise-grade security architecture implementing multiple defense layers with centralized monitoring. Integrates Wazuh SIEM for real-time event correlation, pfSense firewall for perimeter protection, and Suricata IDS/IPS for deep packet inspection with VirusTotal hash comparison."
                diagram={siemDiagram}
                diagramAlt="Multi-Layer Security Integration Architecture"
                highlights={minorProjectHighlights}
                tags={[
                  { label: "Open Source" },
                  { label: "Real-time Monitoring", primary: true }
                ]}
                githubUrl="https://github.com/sujallamichhane18/Multi-Layer-Security-Integration-Based-on-SIEM-Solutions"
                delay={0.1}
              />

              <ProjectCard
                icon={Network}
                title="Unified SOC Framework"
                description="Designed and implemented a unified Security Operations Center framework with automated threat detection and response. Logs from pfSense and Suricata are collected in Wazuh SIEM and forwarded to Shuffle SOAR via webhooks. OpenEDR Cloud is used with agents enrolled to endpoints for protection. The SOAR playbook extracts source IPs and enriches them with threat intelligence from VirusTotal, AlienVault OTX, and AbuseIPDB. Using Python logic for analysis, IPs with severity >7 and high malicious confidence are automatically blocked in pfSense. Alerts above level 3 trigger alert creation in TheHive, while severity >7 creates full cases. All events are notified to the team via Discord, reducing manual alert handling by ~60%."
                diagram={socFrameworkDiagram}
                diagramAlt="Unified SOC Framework Architecture"
                highlights={majorProjectHighlights}
                tags={[
                  { label: "Open Source" },
                  { label: "60% Reduced Manual Handling", primary: true }
                ]}
                githubUrl="https://github.com/sujallamichhane18/Integration-of-Open-Source-Security-Tools-for-a-Unified-SOC-Framework"
                delay={0.2}
              />
            </>
          )}
        </div>
      </motion.div>
    </section>
  );
};
