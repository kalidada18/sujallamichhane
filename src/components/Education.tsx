
import { motion } from "framer-motion";
import { GraduationCap, Calendar, Clock } from "lucide-react";

const education = [
  {
    school: "Forbes College",
    degree: "Bachelor's in Computer Science",
    period: "2022 - 2026",
    type: "Bachelors",
    affiliation: "Affiliated with University of Computer Science and Skills (WSIU), Lodz, Poland",
    status: "In Progress"
  },
  {
    school: "Orchid Science College of Science and Management",
    degree: "Computer Science",
    period: "2020 - 2022",
    type: "College",
    status: "Completed"
  },
  {
    school: "Lyceum International Model School",
    degree: "High School",
    period: "2007 - 2020",
    type: "School",
    status: "Completed"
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
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Education</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">Academic qualifications and formal training that form my knowledge foundation</p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-6"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-500 to-blue-500 transform md:translate-x-[-0.5px]"></div>
          
          {education.map((edu, index) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`mb-16 relative md:flex ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              <div className="md:w-1/2"></div>
              <div className={`absolute left-0 md:left-1/2 top-0 h-5 w-5 rounded-full border-4 border-white bg-cyber-accent transform translate-x-[-9px] md:translate-x-[-10px] z-10`}></div>
              <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pl-8' : 'md:pr-8'}`}>
                <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 border border-gray-700/50 p-6 rounded-lg shadow-xl">
                  <div className="flex items-start gap-4">
                    <div className="bg-cyber-accent/20 p-3 rounded-full">
                      <GraduationCap className="h-6 w-6 text-cyan-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2">{edu.school}</h3>
                      <p className="text-gray-300 mb-2">{edu.degree}</p>
                      {edu.affiliation && (
                        <p className="text-cyan-400 text-sm mb-4">{edu.affiliation}</p>
                      )}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-gray-400">
                          <Calendar className="h-4 w-4 mr-2" />
                          <span className="text-sm">{edu.period}</span>
                        </div>
                        {edu.status === "Completed" ? (
                          <div className="flex items-center text-green-400">
                            <motion.div
                              initial={{ scale: 0.8 }}
                              animate={{ scale: 1 }}
                              className="h-4 w-4 mr-1"
                            >
                              ✓
                            </motion.div>
                            <span className="text-sm">Completed</span>
                          </div>
                        ) : (
                          <div className="flex items-center text-amber-400">
                            <motion.div
                              animate={{
                                rotateZ: [0, 360]
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "linear"
                              }}
                              className="mr-2"
                            >
                              <Clock className="h-4 w-4" />
                            </motion.div>
                            <span className="text-sm">In Progress</span>
                          </div>
                        )}
                      </div>
                    </div>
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
