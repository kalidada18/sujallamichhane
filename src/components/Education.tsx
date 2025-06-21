
import { motion } from "framer-motion";
import { GraduationCap, Calendar, Clock, MapPin } from "lucide-react";

const education = [
  {
    school: "Forbes College",
    degree: "Bachelor's in Computer Science",
    period: "2022 - 2026",
    type: "Bachelors",
    affiliation: "Affiliated with University of Computer Science and Skills (WSIU), Lodz, Poland",
    location: "Kathmandu, Nepal",
    status: "In Progress",
    color: "from-blue-500 to-indigo-600"
  },
  {
    school: "Orchid Science College of Science and Management",
    degree: "Computer Science",
    period: "2020 - 2022",
    type: "College",
    location: "Kathmandu, Nepal",
    status: "Completed",
    color: "from-green-500 to-teal-600"
  },
  {
    school: "Lyceum International Model School",
    degree: "High School",
    period: "2007 - 2020",
    type: "School",
    location: "Kathmandu, Nepal",
    status: "Completed",
    color: "from-purple-500 to-pink-600"
  }
];

export const Education = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#0c1428] to-[#0A1020]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Education Journey</h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Academic qualifications and formal training that form the foundation of my cybersecurity expertise
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-6"></div>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {education.map((edu, index) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative mb-12 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}
            >
              {/* Timeline Line */}
              {index < education.length - 1 && (
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500 to-blue-500 transform -translate-x-0.5 hidden lg:block"></div>
              )}
              
              {/* Timeline Dot */}
              <div className="absolute left-1/2 top-8 w-4 h-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 transform -translate-x-2 z-10 hidden lg:block">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 animate-ping opacity-75"></div>
              </div>

              <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:mr-auto' : 'lg:ml-auto'}`}>
                <motion.div
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6 shadow-xl hover:shadow-2xl hover:border-white/20 transition-all duration-300"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`p-3 rounded-full bg-gradient-to-r ${edu.color}`}>
                      <GraduationCap className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${edu.color} text-white`}>
                          {edu.type}
                        </span>
                        {edu.status === "Completed" ? (
                          <div className="flex items-center text-green-400">
                            <motion.div
                              initial={{ scale: 0.8 }}
                              animate={{ scale: 1 }}
                              className="h-4 w-4 mr-1"
                            >
                              ✓
                            </motion.div>
                            <span className="text-sm font-medium">Completed</span>
                          </div>
                        ) : (
                          <div className="flex items-center text-amber-400">
                            <motion.div
                              animate={{ rotateZ: [0, 360] }}
                              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                              className="mr-1"
                            >
                              <Clock className="h-4 w-4" />
                            </motion.div>
                            <span className="text-sm font-medium">In Progress</span>
                          </div>
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">{edu.school}</h3>
                      <p className="text-cyan-300 font-medium mb-3">{edu.degree}</p>
                      {edu.affiliation && (
                        <p className="text-gray-300 text-sm mb-3 italic">{edu.affiliation}</p>
                      )}
                      <div className="space-y-2">
                        <div className="flex items-center text-gray-400">
                          <Calendar className="h-4 w-4 mr-2" />
                          <span className="text-sm">{edu.period}</span>
                        </div>
                        <div className="flex items-center text-gray-400">
                          <MapPin className="h-4 w-4 mr-2" />
                          <span className="text-sm">{edu.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
