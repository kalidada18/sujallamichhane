import { motion } from "framer-motion";
import { Activity, Shield, Search, Server, Bell } from "lucide-react";

const skills = [
  {
    title: "Cybersecurity & Threat Analysis",
    rating: 9,
    icon: Shield,
    description: "Expert-level security assessments, penetration testing, and vulnerability management",
  },
  {
    title: "OSINT & Digital Forensics",
    rating: 8,
    icon: Search,
    description: "Advanced Open-Source Intelligence methodologies and digital investigations",
  },
  {
    title: "Network Security & Administration",
    rating: 9,
    icon: Activity,
    description: "Advanced network security architecture and implementation",
  },
  {
    title: "Linux & Server Management",
    rating: 8,
    icon: Server,
    description: "Professional-grade Linux infrastructure deployment and security",
  },
  {
    title: "Security Monitoring Tools",
    rating: 9,
    icon: Bell,
    description: "Expert proficiency in Zabbix, Sophos, and Uptime Kuma",
  },
];

const getRatingColor = (rating: number) => {
  const baseColor = "bg-gradient-to-r from-cyber-purple via-cyber-accent to-cyber-blue";
  return baseColor;
};

const Skills = () => {
  return (
    <section className="py-16 sm:py-20 bg-cyber-dark">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-10"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Skills & Expertise</h2>
          <p className="text-sm sm:text-base text-cyber-light/60">Professional competencies and technical expertise</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="glass-card p-4 sm:p-5 rounded-lg transform transition-transform duration-300 hover:scale-[1.01]"
            >
              <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                <skill.icon className="h-6 w-6 sm:h-8 sm:w-8 text-cyber-accent" />
                <h3 className="text-lg sm:text-xl font-semibold text-white">{skill.title}</h3>
              </div>
              <p className="text-sm sm:text-base text-cyber-light/60 mb-4">{skill.description}</p>
              <div className="w-full bg-white/10 rounded-full h-2 sm:h-2.5 overflow-hidden">
                <div
                  className={`h-full rounded-full ${getRatingColor(skill.rating)}`}
                  style={{ width: `${skill.rating * 10}%` }}
                />
              </div>
              <p className="text-right text-xs sm:text-sm text-cyber-light/60 mt-2 font-mono">
                {skill.rating}/10
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
