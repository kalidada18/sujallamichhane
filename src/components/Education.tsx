
import { motion } from "framer-motion";
import { GraduationCap, Calendar, Timer } from "lucide-react";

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
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Education</h2>
          <p className="text-cyber-light/60">Academic journey and qualifications</p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {education.map((edu, index) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="mb-8 relative"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyber-accent/20" />
              <div className="glass-card p-6 ml-6 rounded-lg hover:scale-102 transition-transform duration-300">
                <div className="flex items-start gap-4">
                  <div className="bg-cyber-accent/10 p-3 rounded-full">
                    <GraduationCap className="h-6 w-6 text-cyber-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-2">{edu.school}</h3>
                    <p className="text-cyber-light/80 mb-2">{edu.degree}</p>
                    {edu.affiliation && (
                      <p className="text-cyber-accent/80 text-sm mb-2">{edu.affiliation}</p>
                    )}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-cyber-light/60">
                        <Calendar className="h-4 w-4 mr-2" />
                        <span className="text-sm">{edu.period}</span>
                      </div>
                      {edu.status === "Completed" ? (
                        <div className="flex items-center text-cyber-accent">
                          <motion.div
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            className="h-4 w-4 mr-1 text-cyber-accent"
                          >
                            ✓
                          </motion.div>
                          <span className="text-sm">Completed</span>
                        </div>
                      ) : (
                        <div className="flex items-center text-cyber-gold">
                          <motion.div
                            animate={{
                              y: [0, -5, 0],
                              rotateY: [0, 180, 360]
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                            className="mr-2"
                          >
                            <Timer className="h-4 w-4" />
                          </motion.div>
                          <span className="text-sm">In Progress</span>
                        </div>
                      )}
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
