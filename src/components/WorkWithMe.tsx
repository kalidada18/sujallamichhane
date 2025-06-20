
import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";

export const WorkWithMe = () => {
  const navigate = useNavigate();

  const handleWorkWithMe = () => {
    navigate('/contact', { 
      state: { 
        animation: 'fade-slide' 
      } 
    });
  };

  const handleViewResume = () => {
    navigate('/resume');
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
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-lg blur opacity-0 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <Button
                onClick={handleViewResume}
                className="relative w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg rounded-lg border border-blue-500/30"
              >
                <div className="flex items-center justify-center">
                  <FileText className="mr-2 h-4 sm:h-5 w-4 sm:w-5" />
                  View Resume
                </div>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
