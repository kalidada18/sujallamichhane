
import { motion } from "framer-motion";
import { Activity, Shield, Search, Server, Bell, Terminal } from "lucide-react";

const skills = [
  {
    title: "Advanced Penetration Testing",
    rating: 9,
    icon: Shield,
    description: "Expert-level security assessments, red team operations, and comprehensive vulnerability management with industry-standard methodologies",
    level: "Expert"
  },
  {
    title: "Digital Forensics & OSINT",
    rating: 8,
    icon: Search,
    description: "Advanced Open-Source Intelligence gathering, digital investigations, and threat intelligence analysis using cutting-edge tools",
    level: "Advanced"
  },
  {
    title: "Network Security Architecture",
    rating: 9,
    icon: Activity,
    description: "Enterprise-grade network security design, implementation, and monitoring with multi-layered defense strategies",
    level: "Expert"
  },
  {
    title: "Linux Security Administration",
    rating: 8,
    icon: Server,
    description: "Professional-grade Linux infrastructure hardening, security automation, and enterprise server management",
    level: "Advanced"
  },
  {
    title: "SIEM & Security Monitoring",
    rating: 9,
    icon: Bell,
    description: "Expert proficiency in Wazuh, Suricata, and advanced security monitoring with real-time threat detection",
    level: "Expert"
  },
  {
    title: "Security Automation & Scripting",
    rating: 9,
    icon: Terminal,
    description: "Advanced automation for security operations, custom tool development, and incident response orchestration",
    level: "Expert"
  },
];

export const Skills = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-[#0B1426] via-[#1A2332] to-[#0F1729]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.h2 
            className="text-4xl sm:text-5xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Core Expertise
          </motion.h2>
          <motion.p 
            className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Professional competencies developed through extensive hands-on experience and continuous learning in cybersecurity
          </motion.p>
          <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-8"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group"
            >
              <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/80 backdrop-blur-sm border border-slate-700/50 p-8 rounded-2xl shadow-2xl h-full transform transition-all duration-300 group-hover:shadow-blue-500/10 group-hover:border-blue-500/30">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 group-hover:from-blue-500/30 group-hover:to-cyan-500/30 transition-all duration-300">
                    <skill.icon className="h-8 w-8 text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">{skill.title}</h3>
                    <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                      {skill.level}
                    </span>
                  </div>
                </div>
                <p className="text-slate-300 mb-8 leading-relaxed">{skill.description}</p>
                <div className="relative pt-1">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-sm font-semibold inline-block py-1 px-3 uppercase rounded-full text-blue-300 bg-blue-900/30 border border-blue-500/30">
                        Proficiency
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-bold inline-block text-blue-300">
                        {skill.rating}/10
                      </span>
                    </div>
                  </div>
                  <div className="overflow-hidden h-2 mb-4 text-xs flex rounded-full bg-slate-700/50">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.rating * 10}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.6 + index * 0.1 }}
                      className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-blue-500 to-cyan-400"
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
