
import { motion } from "framer-motion";
import { ShieldCheck, ShieldAlert, SearchCode, ServerCog, BellRing, TerminalSquare, ScanEye, Workflow, Network } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const getSkillLevel = (rating: number): { label: string; color: string } => {
  if (rating >= 9) return { label: "Expert", color: "text-emerald-500" };
  if (rating >= 7) return { label: "Advanced", color: "text-blue-500" };
  if (rating >= 5) return { label: "Intermediate", color: "text-amber-500" };
  return { label: "Beginner", color: "text-gray-500" };
};

const skills = [
  {
    title: "Cybersecurity & Threat Analysis",
    rating: 9,
    icon: ShieldCheck,
    description: "Expert-level security assessments, penetration testing, and vulnerability management",
    details: "Specialized in advanced threat hunting, malware analysis, incident response, and security architecture design. Experience with MITRE ATT&CK framework and various security tools."
  },
  {
    title: "SIEM Engineering",
    rating: 9,
    icon: ScanEye,
    description: "Splunk, Wazuh - Advanced Security Information and Event Management system design and implementation",
    details: "Expertise in log aggregation, correlation rules, custom dashboards, and real-time alerting. Implemented enterprise-scale SIEM solutions processing millions of events daily."
  },
  {
    title: "Firewalls (Sophos, pfSense, Fortinet, OPNSense)",
    rating: 9,
    icon: ShieldAlert,
    description: "Expert configuration and management of enterprise firewall solutions",
    details: "Deep experience with firewall rule optimization, VPN configuration, network segmentation, and high-availability setups. Certified in multiple firewall platforms."
  },
  {
    title: "OSINT & Digital Forensics",
    rating: 8,
    icon: SearchCode,
    description: "Advanced Open-Source Intelligence methodologies and digital investigations",
    details: "Proficient in reconnaissance techniques, social engineering assessment, evidence preservation, chain of custody, and forensic analysis tools like Autopsy and FTK."
  },
  {
    title: "Network Security & Administration",
    rating: 9,
    icon: Network,
    description: "Advanced network security architecture and implementation",
    details: "Expert in network segmentation, IDS/IPS deployment, traffic analysis, and secure network design. Experience with enterprise routing/switching and network monitoring."
  },
  {
    title: "Linux & Server Management",
    rating: 8,
    icon: ServerCog,
    description: "Professional-grade Linux infrastructure deployment and security",
    details: "Strong command of Linux administration, shell scripting, server hardening, containerization (Docker), and infrastructure automation with Ansible."
  },
  {
    title: "Security Monitoring Tools",
    rating: 9,
    icon: BellRing,
    description: "Expert proficiency in Zabbix, Sophos, and Uptime Kuma",
    details: "Implemented comprehensive monitoring solutions for infrastructure health, security events, and service availability. Custom alert workflows and escalation procedures."
  },
  {
    title: "FortiSOAR & FortiSIEM",
    rating: 8,
    icon: Workflow,
    description: "Fortinet Security Orchestration, Automation and Response & Security Information and Event Management",
    details: "Experience with FortiSOAR playbook automation, incident response workflows, and FortiSIEM log correlation, threat detection, and compliance reporting."
  },
  {
    title: "MITRE ATT&CK Framework",
    rating: 8,
    icon: ShieldAlert,
    description: "Knowledge of adversary tactics, techniques, and procedures for threat detection",
    details: "Proficient in mapping threats to MITRE ATT&CK framework, developing detection rules based on TTPs, and using the framework for threat hunting and security assessments."
  },
  {
    title: "SOAR Automation",
    rating: 9,
    icon: Workflow,
    description: "Shuffle SOAR - Security Orchestration, Automation and Response for incident handling",
    details: "Designed and implemented automated playbooks reducing incident response time by 60%. Integration with ticketing systems, threat intelligence feeds, and remediation tools."
  },
  {
    title: "Terminal & Command Line",
    rating: 9,
    icon: TerminalSquare,
    description: "Advanced command line proficiency for security operations and automation",
    details: "Expert in Bash/Zsh scripting, PowerShell, automation workflows, and CLI-based security tools. Comfortable in any terminal environment."
  },
];

export const Skills = () => {
  return (
    <TooltipProvider delayDuration={300}>
      <section className="py-8">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Expertise & Proficiencies</h2>
            <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto px-4">
              Professional competencies refined through years of practice and real-world application
            </p>
            <div className="w-24 h-1 bg-foreground mx-auto mt-6 rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {skills.map((skill, index) => {
              const skillLevel = getSkillLevel(skill.rating);
              
              return (
                <motion.div
                  key={skill.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="group"
                >
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="bg-card border border-border p-6 rounded-xl shadow-soft h-full hover:shadow-medium hover:border-foreground/20 transition-all duration-300 cursor-pointer">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="p-3 rounded-xl bg-muted group-hover:bg-foreground group-hover:text-background transition-colors duration-300">
                            <skill.icon className="h-6 w-6" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-foreground leading-tight">{skill.title}</h3>
                            <span className={`text-xs font-semibold ${skillLevel.color} mt-1 inline-block`}>
                              {skillLevel.label}
                            </span>
                          </div>
                        </div>
                        <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{skill.description}</p>
                        <div className="relative pt-1">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold py-1 px-2 uppercase rounded-full bg-muted text-muted-foreground">
                              Proficiency
                            </span>
                            <span className="text-xs font-semibold text-foreground">
                              {skill.rating}/10
                            </span>
                          </div>
                          <div className="overflow-hidden h-3 rounded-full bg-muted relative">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.rating * 10}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1.5, delay: 0.4 + index * 0.1 }}
                              className="h-full rounded-full relative overflow-hidden"
                              style={{
                                background: skill.rating >= 9 
                                  ? 'linear-gradient(90deg, hsl(var(--primary)) 0%, hsl(160, 84%, 39%) 50%, hsl(142, 76%, 36%) 100%)'
                                  : skill.rating >= 7
                                  ? 'linear-gradient(90deg, hsl(var(--primary)) 0%, hsl(217, 91%, 60%) 50%, hsl(221, 83%, 53%) 100%)'
                                  : 'linear-gradient(90deg, hsl(var(--primary)) 0%, hsl(45, 93%, 47%) 100%)'
                              }}
                            >
                              {/* Glow effect */}
                              <motion.div
                                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                style={{
                                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                                  animation: 'shimmer 2s infinite'
                                }}
                              />
                              {/* Pulse glow on hover */}
                              <div className="absolute inset-0 opacity-0 group-hover:opacity-50 transition-opacity duration-300 blur-sm bg-inherit" />
                            </motion.div>
                            {/* Animated glow border on hover */}
                            <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                              style={{
                                boxShadow: skill.rating >= 9 
                                  ? '0 0 12px hsl(142, 76%, 36%, 0.5), inset 0 0 8px hsl(142, 76%, 36%, 0.2)'
                                  : skill.rating >= 7
                                  ? '0 0 12px hsl(221, 83%, 53%, 0.5), inset 0 0 8px hsl(221, 83%, 53%, 0.2)'
                                  : '0 0 12px hsl(45, 93%, 47%, 0.5), inset 0 0 8px hsl(45, 93%, 47%, 0.2)'
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent 
                      side="top" 
                      className="max-w-xs p-4 bg-popover border border-border shadow-lg"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-foreground">{skill.title}</span>
                          <span className={`text-xs font-bold ${skillLevel.color}`}>
                            {skillLevel.label}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {skill.details}
                        </p>
                        <div className="flex items-center gap-2 pt-1">
                          <div className="h-1.5 flex-1 rounded-full bg-muted overflow-hidden">
                            <div 
                              className="h-full rounded-full"
                              style={{
                                width: `${skill.rating * 10}%`,
                                background: skill.rating >= 9 
                                  ? 'linear-gradient(90deg, hsl(160, 84%, 39%), hsl(142, 76%, 36%))'
                                  : skill.rating >= 7
                                  ? 'linear-gradient(90deg, hsl(217, 91%, 60%), hsl(221, 83%, 53%))'
                                  : 'linear-gradient(90deg, hsl(38, 92%, 50%), hsl(45, 93%, 47%))'
                              }}
                            />
                          </div>
                          <span className="text-xs font-bold text-foreground">{skill.rating}/10</span>
                        </div>
                      </div>
                    </TooltipContent>
                  </Tooltip>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </TooltipProvider>
  );
};
