
import { motion } from "framer-motion";
import { Award, ExternalLink, Calendar, Shield, Code, Globe } from "lucide-react";

const certifications = [
  {
    name: "Certified Ethical Hacker (CEH)",
    issuer: "EC-Council",
    year: "2024",
    status: "In Progress",
    category: "Ethical Hacking",
    icon: Shield,
    color: "from-red-500 to-orange-600"
  },
  {
    name: "CompTIA Security+",
    issuer: "CompTIA",
    year: "2024",
    status: "Planned",
    category: "Security Fundamentals",
    icon: Award,
    color: "from-blue-500 to-indigo-600"
  },
  {
    name: "CISSP",
    issuer: "ISC2",
    year: "2025",
    status: "Planned",
    category: "Information Security",
    icon: Globe,
    color: "from-green-500 to-teal-600"
  },
  {
    name: "OSCP",
    issuer: "Offensive Security",
    year: "2025",
    status: "Planned",
    category: "Penetration Testing",
    icon: Code,
    color: "from-purple-500 to-pink-600"
  }
];

export const Certifications = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#0A1020] to-[#0c1428]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Certifications & Credentials
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Professional certifications and industry credentials that validate my cybersecurity expertise
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-6"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
              
              <div className="relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6 h-full hover:bg-white/15 hover:border-white/20 transition-all duration-300">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-3 rounded-full bg-gradient-to-r ${cert.color} group-hover:scale-110 transition-transform duration-300`}>
                    <cert.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${cert.color} text-white`}>
                        {cert.category}
                      </span>
                      <div className="flex items-center text-gray-400">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span className="text-sm">{cert.year}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {cert.name}
                </h3>
                
                <p className="text-gray-300 mb-4">
                  <span className="font-medium">Issued by:</span> {cert.issuer}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    {cert.status === "In Progress" ? (
                      <div className="flex items-center text-amber-400">
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="h-2 w-2 rounded-full bg-amber-400 mr-2"
                        ></motion.div>
                        <span className="text-sm font-medium">In Progress</span>
                      </div>
                    ) : cert.status === "Completed" ? (
                      <div className="flex items-center text-green-400">
                        <motion.div
                          initial={{ scale: 0.8 }}
                          animate={{ scale: 1 }}
                          className="h-4 w-4 mr-2"
                        >
                          ✓
                        </motion.div>
                        <span className="text-sm font-medium">Completed</span>
                      </div>
                    ) : (
                      <div className="flex items-center text-blue-400">
                        <div className="h-2 w-2 rounded-full bg-blue-400 mr-2"></div>
                        <span className="text-sm font-medium">Planned</span>
                      </div>
                    )}
                  </div>
                  
                  {cert.status === "Completed" && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      <ExternalLink className="h-4 w-4 mr-1" />
                      <span className="text-sm">View</span>
                    </motion.button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Future Goals Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">Continuous Learning Journey</h3>
            <p className="text-gray-300 leading-relaxed">
              Committed to staying at the forefront of cybersecurity through continuous education, 
              professional certifications, and hands-on experience with the latest security technologies 
              and methodologies.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
