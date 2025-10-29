
import { motion } from "framer-motion";
import { GraduationCap, Calendar, Clock, MapPin, Award, ExternalLink } from "lucide-react";

const education = [
  {
    school: "Forbes College",
    schoolUrl: "https://forbescollege.edu.np/",
    degree: "Bachelor's in Computer Science",
    period: "2022 - 2026",
    type: "Bachelors",
    location: "Bharatpur, Nepal",
    affiliation: "Affiliated with Asia Pacific University (APU)",
    affiliationUrl: "https://www.apu.edu.my/",
    status: "In Progress",
    highlights: ["Cybersecurity Focus", "Digital Forensics", "Network Security"]
  },
  {
    school: "Orchid Science College of Science and Management",
    degree: "Computer Science",
    period: "2020 - 2022",
    type: "College",
    location: "Bharatpur, Nepal",
    status: "Completed",
    highlights: ["Programming Fundamentals", "Database Management", "Web Development"]
  },
  {
    school: "Lyceum International Model School",
    degree: "High School",
    period: "2007 - 2020",
    type: "School",
    location: "Ratnanagar, Nepal",
    status: "Completed",
    highlights: ["Science Stream", "Mathematics", "Computer Studies"]
  }
];

export const Education = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#0c1428] to-[#0A1020] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 rounded-full px-6 py-2 mb-6"
          >
            <GraduationCap className="h-5 w-5 text-cyan-400" />
            <span className="text-cyan-400 font-medium">Academic Journey</span>
          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Education
            </span>
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Academic qualifications and formal training that form the foundation of my cybersecurity expertise
          </p>
          <motion.div 
            className="w-32 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-blue-500 mx-auto mt-8 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 128 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
          ></motion.div>
        </motion.div>

        <div className="max-w-5xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-500 via-purple-500 to-blue-500 transform md:translate-x-[-0.5px] rounded-full"></div>
          
          {education.map((edu, index) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`mb-16 relative md:flex ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              <div className="md:w-1/2"></div>
              
              {/* Timeline dot */}
              <motion.div 
                className="absolute left-0 md:left-1/2 top-6 h-6 w-6 rounded-full border-4 border-white bg-gradient-to-r from-cyan-500 to-purple-500 transform translate-x-[-11px] md:translate-x-[-12px] z-10"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.2 + 0.3 }}
                whileHover={{ scale: 1.2 }}
              ></motion.div>
              
              <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'} pl-8`}>
                <motion.div 
                  className="group relative bg-gradient-to-br from-white/10 via-white/5 to-white/10 backdrop-blur-xl border border-white/20 p-6 sm:p-8 rounded-2xl shadow-2xl hover:shadow-cyan-500/10 transition-all duration-500"
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative z-10">
                    <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-4">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="bg-gradient-to-r from-cyan-500 to-purple-500 p-2.5 sm:p-3 rounded-xl flex-shrink-0">
                          <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          {edu.schoolUrl ? (
                            <a 
                              href={edu.schoolUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-lg sm:text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors break-words inline-flex items-center gap-2 hover:underline"
                            >
                              {edu.school}
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          ) : (
                            <h3 className="text-lg sm:text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors break-words">
                              {edu.school}
                            </h3>
                          )}
                          <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-1 bg-cyan-500/20 text-cyan-400 rounded-full">
                            {edu.type}
                          </span>
                        </div>
                      </div>
                      
                      {edu.status === "Completed" ? (
                        <div className="flex items-center gap-1 text-green-400 bg-green-500/20 px-3 py-1 rounded-full flex-shrink-0">
                          <Award className="h-4 w-4" />
                          <span className="text-xs sm:text-sm font-medium">Completed</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-amber-400 bg-amber-500/20 px-3 py-1 rounded-full flex-shrink-0">
                          <motion.div
                            animate={{ rotateZ: [0, 360] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          >
                            <Clock className="h-4 w-4" />
                          </motion.div>
                          <span className="text-xs sm:text-sm font-medium">In Progress</span>
                        </div>
                      )}
                    </div>

                    <p className="text-gray-200 text-base sm:text-lg font-semibold mb-3 break-words">{edu.degree}</p>
                    
                    {edu.affiliation && (
                      <div className="flex items-start gap-2 text-cyan-400 text-xs sm:text-sm mb-4 p-2.5 sm:p-3 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
                        <ExternalLink className="h-4 w-4 flex-shrink-0 mt-0.5" />
                        {edu.affiliationUrl ? (
                          <a 
                            href={edu.affiliationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="break-words hover:text-cyan-300 hover:underline transition-colors"
                          >
                            {edu.affiliation}
                          </a>
                        ) : (
                          <span className="break-words">{edu.affiliation}</span>
                        )}
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-4 text-gray-300 text-xs sm:text-sm mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-purple-400 flex-shrink-0" />
                        <span>{edu.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-purple-400 flex-shrink-0" />
                        <span className="break-words">{edu.location}</span>
                      </div>
                    </div>

                    {edu.highlights && (
                      <div className="mt-4">
                        <p className="text-gray-400 text-sm mb-2 font-medium">Key Highlights:</p>
                        <div className="flex flex-wrap gap-2">
                          {edu.highlights.map((highlight, idx) => (
                            <span 
                              key={idx}
                              className="text-xs bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full border border-purple-500/30"
                            >
                              {highlight}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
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
