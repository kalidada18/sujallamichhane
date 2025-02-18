
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export const WorkWithMe = () => {
  const navigate = useNavigate();
  const [isDownloading, setIsDownloading] = useState(false);

  const handleWorkWithMe = () => {
    navigate('/contact', { 
      state: { 
        animation: 'fade-slide' 
      } 
    });
  };

  const handleDownloadResume = () => {
    setIsDownloading(true);
    // Add your resume download logic here
    const resumeUrl = "/resume.pdf"; // Replace with your actual resume URL
    
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = "Sujal_Lamichhane_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setTimeout(() => setIsDownloading(false), 1000);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-cyber-dark to-[#080810]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-4xl font-bold text-white mb-8">Work With Me</h2>
          <p className="text-cyber-light/70 mb-12 text-lg">
            Let's collaborate on securing your digital assets and creating robust cybersecurity solutions.
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-cyber-purple via-cyber-accent to-cyber-blue rounded-lg blur opacity-0 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <Button
                onClick={handleWorkWithMe}
                className="relative bg-cyber-accent text-black hover:bg-cyber-accent/90 px-8 py-6 text-lg rounded-lg"
              >
                Work with Me <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-accent rounded-lg blur opacity-0 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <Button
                onClick={handleDownloadResume}
                className="relative bg-cyber-dark border border-cyber-accent text-cyber-accent hover:bg-cyber-accent/10 px-8 py-6 text-lg rounded-lg"
                disabled={isDownloading}
              >
                <motion.div
                  className="flex items-center"
                  animate={isDownloading ? { rotate: 360 } : {}}
                  transition={{ duration: 1, repeat: isDownloading ? Infinity : 0 }}
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </motion.div>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
