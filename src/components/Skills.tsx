
import { motion } from "framer-motion";
import { ShieldCheck, ShieldAlert, SearchCode, ServerCog, BellRing, TerminalSquare, ScanEye, Workflow, Network } from "lucide-react";

const skills = [
  {
    title: "Cybersecurity & Threat Analysis",
    rating: 9,
    icon: ShieldCheck,
    description: "Expert-level security assessments, penetration testing, and vulnerability management"
  },
  {
    title: "SIEM Engineering",
    rating: 9,
    icon: ScanEye,
    description: "Splunk, Wazuh - Advanced Security Information and Event Management system design and implementation"
  },
  {
    title: "Firewalls (Sophos, pfSense, Fortinet, OPNSense)",
    rating: 9,
    icon: ShieldAlert,
    description: "Expert configuration and management of enterprise firewall solutions"
  },
  {
    title: "OSINT & Digital Forensics",
    rating: 8,
    icon: SearchCode,
    description: "Advanced Open-Source Intelligence methodologies and digital investigations"
  },
  {
    title: "Network Security & Administration",
    rating: 9,
    icon: Network,
    description: "Advanced network security architecture and implementation"
  },
  {
    title: "Linux & Server Management",
    rating: 8,
    icon: ServerCog,
    description: "Professional-grade Linux infrastructure deployment and security"
  },
  {
    title: "Security Monitoring Tools",
    rating: 9,
    icon: BellRing,
    description: "Expert proficiency in Zabbix, Sophos, and Uptime Kuma"
  },
  {
    title: "SOAR Automation",
    rating: 9,
    icon: Workflow,
    description: "Shuffle SOAR - Security Orchestration, Automation and Response for incident handling"
  },
  {
    title: "Terminal & Command Line",
    rating: 9,
    icon: TerminalSquare,
    description: "Advanced command line proficiency for security operations and automation"
  },
];

export const Skills = () => {
  return (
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
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group"
            >
              <div className="bg-card border border-border p-6 rounded-xl shadow-soft h-full hover:shadow-medium hover:border-foreground/20 transition-all duration-300">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-muted group-hover:bg-foreground group-hover:text-background transition-colors duration-300">
                    <skill.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground leading-tight">{skill.title}</h3>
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
                  <div className="overflow-hidden h-2 rounded-full bg-muted">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.rating * 10}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.4 + index * 0.1 }}
                      className="h-full bg-foreground rounded-full"
                    ></motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
