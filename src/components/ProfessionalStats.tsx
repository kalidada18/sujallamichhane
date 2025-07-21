import { motion } from "framer-motion";
import { Shield, Award, Code, Users } from "lucide-react";

const stats = [
  {
    number: "3+",
    label: "Years Experience",
    description: "in Cybersecurity",
    icon: Shield,
    color: "from-blue-500 to-cyan-500"
  },
  {
    number: "15+",
    label: "Projects Completed",
    description: "Security Solutions",
    icon: Code,
    color: "from-purple-500 to-pink-500"
  },
  {
    number: "8+",
    label: "Certifications",
    description: "Industry Standards",
    icon: Award,
    color: "from-green-500 to-emerald-500"
  },
  {
    number: "50+",
    label: "Clients Served",
    description: "Trusted Solutions",
    icon: Users,
    color: "from-orange-500 to-red-500"
  }
];

export const ProfessionalStats = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-[#0c1428] to-[#091123]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Professional Achievements
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Delivering excellence in cybersecurity with proven results and industry recognition
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group"
            >
              <div className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 hover:border-white/20 transition-all duration-300 group-hover:shadow-2xl">
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300">
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} rounded-2xl blur-xl`}></div>
                </div>
                
                <div className="relative">
                  <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <stat.icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <motion.div
                    initial={{ scale: 1 }}
                    whileInView={{ scale: [1, 1.1, 1] }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.5, duration: 0.6 }}
                    className="text-4xl sm:text-5xl font-bold text-white mb-2 font-poppins"
                  >
                    {stat.number}
                  </motion.div>
                  
                  <h3 className="text-lg font-semibold text-white mb-1">
                    {stat.label}
                  </h3>
                  
                  <p className="text-gray-400 text-sm">
                    {stat.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};