
import { motion } from "framer-motion";
import { Activity, Shield, Search, Server, Bell, Terminal, Eye, Workflow } from "lucide-react";

const skills = [
  {
    title: "Cybersecurity & Threat Analysis",
    rating: 9,
    icon: Shield,
    description: "Expert-level security assessments, penetration testing, and vulnerability management",
    gradient: "from-red-500/20 to-red-600/10",
    accent: "text-red-400"
  },
  {
    title: "SIEM Engineering",
    rating: 9,
    icon: Eye,
    description: "Splunk, Wazuh - Advanced Security Information and Event Management system design and implementation",
    gradient: "from-blue-500/20 to-blue-600/10",
    accent: "text-blue-400"
  },
  {
    title: "Firewalls (Sophos, pfSense, Fortinet, OPNSense)",
    rating: 9,
    icon: Shield,
    description: "Expert configuration and management of enterprise firewall solutions",
    gradient: "from-orange-500/20 to-orange-600/10",
    accent: "text-orange-400"
  },
  {
    title: "OSINT & Digital Forensics",
    rating: 8,
    icon: Search,
    description: "Advanced Open-Source Intelligence methodologies and digital investigations",
    gradient: "from-purple-500/20 to-purple-600/10",
    accent: "text-purple-400"
  },
  {
    title: "Network Security & Administration",
    rating: 9,
    icon: Activity,
    description: "Advanced network security architecture and implementation",
    gradient: "from-green-500/20 to-green-600/10",
    accent: "text-green-400"
  },
  {
    title: "Linux & Server Management",
    rating: 8,
    icon: Server,
    description: "Professional-grade Linux infrastructure deployment and security",
    gradient: "from-cyan-500/20 to-cyan-600/10",
    accent: "text-cyan-400"
  },
  {
    title: "Security Monitoring Tools",
    rating: 9,
    icon: Bell,
    description: "Expert proficiency in Zabbix, Sophos, and Uptime Kuma",
    gradient: "from-yellow-500/20 to-yellow-600/10",
    accent: "text-yellow-400"
  },
  {
    title: "SOAR Automation",
    rating: 9,
    icon: Workflow,
    description: "Shuffle SOAR - Security Orchestration, Automation and Response for incident handling",
    gradient: "from-pink-500/20 to-pink-600/10",
    accent: "text-pink-400"
  },
  {
    title: "Terminal & Command Line",
    rating: 9,
    icon: Terminal,
    description: "Advanced command line proficiency for security operations and automation",
    gradient: "from-indigo-500/20 to-indigo-600/10",
    accent: "text-indigo-400"
  },
];

export const Skills = () => {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-[#0A1020] to-[#111827]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Expertise & Proficiencies</h2>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Professional competencies refined through years of practice and real-world application
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-6"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group"
            >
              <div className={`bg-gradient-to-br ${skill.gradient} backdrop-blur-sm border border-white/10 p-6 rounded-xl shadow-lg h-full transform transition-all duration-300 group-hover:shadow-xl group-hover:border-white/20`}>
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${skill.gradient} border border-white/20 group-hover:scale-110 transition-transform duration-300`}>
                    <skill.icon className={`h-6 w-6 ${skill.accent}`} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">{skill.title}</h3>
                </div>
                <p className="text-gray-300 text-sm sm:text-base mb-6 leading-relaxed">{skill.description}</p>
                <div className="relative pt-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full ${skill.accent} bg-white/10`}>
                      Proficiency
                    </span>
                    <span className={`text-xs font-semibold ${skill.accent}`}>
                      {skill.rating}/10
                    </span>
                  </div>
                  <div className="overflow-hidden h-2 mb-4 text-xs flex rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.rating * 10}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.4 + index * 0.1 }}
                      className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r ${skill.gradient.replace('/20', '').replace('/10', '')}`}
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
