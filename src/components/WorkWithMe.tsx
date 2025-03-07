
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "@/components/ui/use-toast";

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
    
    toast({
      title: "Resume Downloaded",
      description: "Thank you for your interest in my work!",
    });
    
    setTimeout(() => setIsDownloading(false), 1000);
  };

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-cyber-dark to-[#080810]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 sm:mb-8">Work With Me</h2>
          <p className="text-base sm:text-lg text-cyber-light/70 mb-8 sm:mb-12 px-4">
            Let's collaborate on securing your digital assets and creating robust cybersecurity solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative group w-full sm:w-auto"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-cyber-purple via-cyber-accent to-cyber-blue rounded-lg blur opacity-0 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <Button
                onClick={handleWorkWithMe}
                className="relative w-full sm:w-auto bg-cyber-accent text-black hover:bg-cyber-accent/90 px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg rounded-lg"
              >
                Work with Me <ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5" />
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative group w-full sm:w-auto"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-cyber-purple via-cyber-accent to-cyber-blue rounded-lg blur opacity-0 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <Button
                onClick={handleDownloadResume}
                className="relative w-full sm:w-auto bg-cyber-accent text-black hover:bg-cyber-accent/90 px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg rounded-lg"
                disabled={isDownloading}
              >
                <div className="flex items-center justify-center">
                  <Download className="mr-2 h-4 sm:h-5 w-4 sm:w-5" />
                  Download Resume
                </div>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
