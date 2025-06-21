
import { motion } from "framer-motion";
import { Shield, Target, Lightbulb } from "lucide-react";

export const AboutMe = () => {
  const highlights = [
    {
      icon: Shield,
      title: "Cybersecurity Expert",
      description: "Networking, penetration testing, and digital forensics"
    },
    {
      icon: Target,
      title: "Threat Analysis",
      description: "Security operations and vulnerability assessments"
    },
    {
      icon: Lightbulb,
      title: "Innovation Focus",
      description: "Building the future of Nepal's cybersecurity landscape"
    }
  ];

  return (
    <motion.div 
      className="mt-12 sm:mt-16 mb-16 sm:mb-24"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
    >
      <motion.div 
        className="text-center mb-12"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      >
        <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
          About Me
        </h3>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
          Passionate about cybersecurity with expertise in ethical hacking and digital defense
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-6"></div>
      </motion.div>

      {/* Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-6xl mx-auto">
        {highlights.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="group"
          >
            <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6 h-full hover:bg-white/15 hover:border-white/20 transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="h-6 w-6 text-white" />
                </div>
                <h4 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h4>
              </div>
              <p className="text-gray-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Description */}
      <motion.div 
        className="relative max-w-5xl mx-auto rounded-xl overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg rounded-xl" />
        <div className="absolute inset-0 rounded-xl border border-white/10" />
        
        <div className="relative z-10 p-8">
          <div className="space-y-6 text-base sm:text-lg text-gray-200 leading-relaxed">
            <p>
              I am a passionate cybersecurity student with a strong foundation in networking, penetration testing, and digital forensics. My expertise lies in ethical hacking, threat analysis, and security operations, with hands-on experience in setting up secure network infrastructures, conducting vulnerability assessments, and analyzing cyber threats.
            </p>
            
            <p>
              I actively work on cybersecurity research, testing real-world attack scenarios in isolated environments, and leveraging advanced forensic techniques for malware analysis, traffic inspection, and incident response.
            </p>
            
            <p>
              My aim is to build a cybersecurity and forensics company that strengthens digital safety, enhances cybercrime investigations, and contributes to Nepal's cybersecurity landscape. I am dedicated to innovating in cyber defense and ensuring a more secure digital future.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
