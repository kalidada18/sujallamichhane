
import { motion } from "framer-motion";
import { Activity, Shield, Search, Server, Bell } from "lucide-react";

const skills = [
  {
    title: "Cybersecurity & Threat Analysis",
    rating: 10,
    icon: Shield,
    description: "Expert-level security assessments, penetration testing, and vulnerability management",
  },
  {
    title: "OSINT & Digital Forensics",
    rating: 10,
    icon: Search,
    description: "Mastery in Open-Source Intelligence methodologies and digital investigations",
  },
  {
    title: "Network Security & Administration",
    rating: 9,
    icon: Activity,
    description: "Advanced network security architecture and implementation",
  },
  {
    title: "Linux & Server Management",
    rating: 9,
    icon: Server,
    description: "Professional-grade Linux infrastructure deployment and security",
  },
  {
    title: "Security Monitoring Tools",
    rating: 10,
    icon: Bell,
    description: "Expert proficiency in Zabbix, Sophos, and Uptime Kuma",
  },
];

const getRatingColor = (rating: number) => {
  if (rating === 10) return "bg-gradient-to-r from-cyber-purple via-cyber-accent to-cyber-blue";
  if (rating === 9) return "bg-gradient-to-r from-cyber-blue to-cyber-purple";
  return "bg-cyber-accent";
};

export const Skills = () => {
  return (
    <section className="py-20 bg-cyber-dark">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Skills & Expertise</h2>
          <p className="text-cyber-light/60">Professional competencies and technical expertise</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 rounded-lg hover:scale-105 transition-transform duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <skill.icon className="h-8 w-8 text-cyber-accent" />
                <h3 className="text-xl font-semibold text-white">{skill.title}</h3>
              </div>
              <p className="text-cyber-light/60 mb-4">{skill.description}</p>
              <div className="w-full bg-white/10 rounded-full h-2.5 overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${getRatingColor(skill.rating)}`}
                  initial={{ width: "0%" }}
                  whileInView={{ width: `${skill.rating * 10}%` }}
                  transition={{ 
                    duration: 2,
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatType: "reverse",
                    repeatDelay: 1
                  }}
                />
              </div>
              <p className="text-right text-sm text-cyber-light/60 mt-2 font-mono">
                {skill.rating}/10
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
