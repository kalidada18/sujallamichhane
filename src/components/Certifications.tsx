
import { motion } from "framer-motion";
import { Award, Timer, Download } from "lucide-react";
import { Button } from "./ui/button";

const certifications = [
  {
    title: "CEH (Certified Ethical Hacker)",
    issuer: "EC-Council",
    date: "In Progress",
    link: "#",
    status: "progress"
  }
];

export const Certifications = () => {
  const handleDownloadResume = () => {
    // Replace with your actual resume file path
    const resumeUrl = "/resume.pdf";
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = "Sujal_Lamichhane_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-[#0A1020] to-[#0c1428]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Certification Journey</h2>
          <p className="text-cyber-light/60">Currently pursuing advanced certifications in cybersecurity</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-6 max-w-2xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              className="glass-card p-6 rounded-lg group cursor-pointer relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyber-purple via-cyber-accent to-cyber-blue" />
              <div className="flex items-center gap-4 mb-4">
                <Award className="h-8 w-8 text-cyber-accent group-hover:text-cyber-gold transition-colors duration-300" />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white group-hover:text-cyber-accent transition-colors duration-300">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-cyber-light/60">{cert.issuer}</p>
                </div>
                {cert.status === "progress" && (
                  <div className="flex items-center gap-2 text-cyber-gold">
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
                    >
                      <Timer className="h-5 w-5" />
                    </motion.div>
                    <span className="text-sm">In Progress</span>
                  </div>
                )}
              </div>
              <p className="text-cyber-light/60 text-right text-sm">{cert.date}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Button
            onClick={handleDownloadResume}
            className="bg-cyber-accent hover:bg-cyber-accent/90 text-white px-6 py-3 rounded-lg font-medium 
                     transition-all duration-300 hover:scale-105 hover:shadow-neon group"
          >
            <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
            Download Resume
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
