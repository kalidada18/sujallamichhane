import { motion } from "framer-motion";
import { ShieldCheck, ShieldAlert, SearchCode, ServerCog, BellRing, TerminalSquare, ScanEye, Workflow, Network, Sparkles, TrendingUp } from "lucide-react";

const getSkillLevel = (rating: number): { label: string; color: string; bgColor: string } => {
  if (rating >= 9) return { label: "Expert", color: "text-emerald-500", bgColor: "bg-emerald-500/10 border-emerald-500/20" };
  if (rating >= 7) return { label: "Advanced", color: "text-blue-500", bgColor: "bg-blue-500/10 border-blue-500/20" };
  if (rating >= 5) return { label: "Intermediate", color: "text-amber-500", bgColor: "bg-amber-500/10 border-amber-500/20" };
  return { label: "Beginner", color: "text-gray-500", bgColor: "bg-gray-500/10 border-gray-500/20" };
};

const skills = [
  {
    title: "Cybersecurity & Threat Analysis",
    rating: 9,
    icon: ShieldCheck,
    description: "Expert-level security assessments, penetration testing, and vulnerability management",
    highlights: ["MITRE ATT&CK", "Threat Hunting", "Malware Analysis"]
  },
  {
    title: "SIEM Engineering",
    rating: 9,
    icon: ScanEye,
    description: "Splunk, Wazuh - Advanced SIEM design and implementation",
    highlights: ["Log Correlation", "Custom Dashboards", "Real-time Alerting"]
  },
  {
    title: "Enterprise Firewalls",
    rating: 9,
    icon: ShieldAlert,
    description: "Sophos, pfSense, Fortinet, OPNSense configuration and management",
    highlights: ["Rule Optimization", "VPN Setup", "HA Configuration"]
  },
  {
    title: "OSINT & Digital Forensics",
    rating: 8,
    icon: SearchCode,
    description: "Open-Source Intelligence and digital investigations",
    highlights: ["Evidence Preservation", "Chain of Custody", "Forensic Analysis"]
  },
  {
    title: "Network Security",
    rating: 9,
    icon: Network,
    description: "Advanced network security architecture and implementation",
    highlights: ["IDS/IPS", "Traffic Analysis", "Segmentation"]
  },
  {
    title: "Linux & Server Management",
    rating: 8,
    icon: ServerCog,
    description: "Linux infrastructure deployment and security hardening",
    highlights: ["Shell Scripting", "Docker", "Ansible"]
  },
  {
    title: "Security Monitoring",
    rating: 9,
    icon: BellRing,
    description: "Zabbix, Sophos, and Uptime Kuma proficiency",
    highlights: ["Infrastructure Health", "Custom Alerts", "Escalation"]
  },
  {
    title: "FortiSOAR & FortiSIEM",
    rating: 8,
    icon: Workflow,
    description: "Fortinet Security Orchestration and SIEM",
    highlights: ["Playbook Automation", "Incident Response", "Compliance"]
  },
  {
    title: "SOAR Automation",
    rating: 9,
    icon: Workflow,
    description: "Shuffle SOAR for automated incident handling",
    highlights: ["60% Time Reduction", "Threat Intel", "Auto Remediation"]
  },
  {
    title: "Terminal & CLI",
    rating: 9,
    icon: TerminalSquare,
    description: "Advanced command line for security operations",
    highlights: ["Bash/Zsh", "PowerShell", "Automation"]
  },
];

export const Skills = () => {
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
          <TrendingUp className="w-4 h-4" />
          Technical Expertise
        </motion.div>
        
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
          Skills &
          <span className="block text-accent">Proficiencies</span>
        </h1>
        
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Professional competencies refined through years of hands-on experience in cybersecurity operations and threat management.
        </p>
      </motion.div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-7xl mx-auto px-4">
        {skills.map((skill, index) => {
          const skillLevel = getSkillLevel(skill.rating);
          const Icon = skill.icon;
          
          return (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.08, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="group"
            >
              <motion.div 
                className="relative bg-card/80 backdrop-blur-xl border border-border rounded-2xl p-5 sm:p-6 h-full hover:border-accent/40 transition-all duration-300"
                whileHover={{ y: -4, scale: 1.01 }}
              >
                {/* Top Row */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <motion.div 
                    className="p-3 bg-gradient-to-br from-accent/20 to-primary/10 rounded-xl border border-accent/20"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Icon className="w-5 h-5 text-accent" />
                  </motion.div>
                  
                  <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${skillLevel.bgColor} ${skillLevel.color}`}>
                    <Sparkles className="w-3 h-3" />
                    {skillLevel.label}
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="text-lg font-bold text-foreground mb-2 leading-tight">
                  {skill.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {skill.description}
                </p>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-muted-foreground uppercase tracking-wide">Proficiency</span>
                    <span className="text-xs font-bold text-foreground">{skill.rating}/10</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.rating * 10}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.3 + index * 0.05, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-accent to-primary"
                    />
                  </div>
                </div>

                {/* Highlights */}
                <div className="flex flex-wrap gap-1.5">
                  {skill.highlights.map((highlight, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 text-[10px] font-medium bg-muted text-muted-foreground rounded-md border border-border"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Stats Summary */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="max-w-4xl mx-auto mt-12 sm:mt-16 px-4"
      >
        <div className="grid grid-cols-3 gap-4 p-6 bg-card/50 backdrop-blur-sm border border-border rounded-2xl">
          {[
            { label: "Expert Skills", value: "7+" },
            { label: "Years Experience", value: "3+" },
            { label: "Tools Mastered", value: "50+" },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + idx * 0.1 }}
            >
              <p className="text-2xl sm:text-3xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
