
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award, Terminal, Code, Shield } from "lucide-react";

export const Timeline = () => {
  const timelineItems = [
    {
      id: 1,
      title: "Ethical Hacking & Cybersecurity",
      period: "2020 - Present",
      description: "Specializing in penetration testing, vulnerability assessments, and security research.",
      icon: Shield,
      color: "text-blue-400"
    },
    {
      id: 2,
      title: "Bachelor of Computer Engineering",
      period: "2018 - 2022",
      description: "Studied computer engineering with a focus on cybersecurity and network security.",
      icon: GraduationCap,
      color: "text-purple-400"
    },
    {
      id: 3,
      title: "CompTIA Security+ Certification",
      period: "2022",
      description: "Earned industry-standard certification in IT security fundamentals and best practices.",
      icon: Award,
      color: "text-amber-400"
    },
    {
      id: 4,
      title: "Certified Ethical Hacker (CEH)",
      period: "2023",
      description: "Professional certification demonstrating expertise in ethical hacking methodologies.",
      icon: Terminal,
      color: "text-green-400"
    },
    {
      id: 5,
      title: "Security Projects & Contributions",
      period: "Ongoing",
      description: "Active contributions to open-source security tools and participation in bug bounty programs.",
      icon: Code,
      color: "text-cyan-400"
    }
  ];

  return (
    <section className="py-20 bg-[#0a1021]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">My Journey</h2>
          <p className="text-blue-200/70 max-w-2xl mx-auto">
            Exploring the path that led me to becoming a cybersecurity expert
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {timelineItems.map((item, index) => (
            <motion.div
              key={item.id}
              className="timeline-item"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="timeline-dot" />
              <div className="mb-2 flex items-center">
                <item.icon className={`mr-2 h-5 w-5 ${item.color}`} />
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
              </div>
              <p className="text-sm text-blue-200/70 mb-3">{item.period}</p>
              <div className="timeline-content">
                <p className="text-blue-100/90">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
