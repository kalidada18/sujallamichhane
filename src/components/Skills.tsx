
import { motion } from "framer-motion";
import { Activity, Shield, Search, Server, Bell, Terminal } from "lucide-react";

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
  {
    title: "Terminal & Command Line",
    rating: 9,
    icon: Terminal,
    description: "Advanced command line proficiency for security operations and automation",
  },
];

export const Skills = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#0A1020] to-[#111827]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Expertise & Proficiencies</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">Professional competencies refined through years of practice and real-world application</p>
          <div className="w-24 h-1 bg-indigo-500 mx-auto mt-6"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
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
              <div className="bg-gradient-to-br from-gray-900/80 to-indigo-900/10 backdrop-blur-sm border border-indigo-500/10 p-6 rounded-xl shadow-lg h-full transform transition-all duration-300 group-hover:shadow-indigo-500/20">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-2 rounded-lg bg-indigo-900/30 border border-indigo-500/30 group-hover:bg-indigo-900/40 transition-colors">
                    <skill.icon className="h-7 w-7 text-indigo-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{skill.title}</h3>
                </div>
                <p className="text-gray-300 mb-6">{skill.description}</p>
                <div className="relative pt-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-indigo-400 bg-indigo-900/30">
                        Proficiency
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-semibold inline-block text-indigo-400">
                        {skill.rating}/10
                      </span>
                    </div>
                  </div>
                  <div className="overflow-hidden h-1.5 mb-4 text-xs flex rounded-full bg-indigo-900/30">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.rating * 10}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.4 + index * 0.1 }}
                      className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-indigo-500"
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
