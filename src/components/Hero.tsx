import { motion } from "framer-motion";
import { ArrowRight, Linkedin } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Link } from "react-router-dom";

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#0A1020]">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90" />
      
      <div className="container mx-auto px-4 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center space-y-8"
        >
          <div className="flex justify-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
            >
              <Avatar className="w-32 h-32 border-4 border-cyber-accent/20">
                <AvatarImage src="/lovable-uploads/100dea00-2a24-40d2-b9ef-a3afe770222d.png" alt="Sujal Lamichhane" />
                <AvatarFallback>SL</AvatarFallback>
              </Avatar>
            </motion.div>
          </div>

          <motion.h1 
            className="text-4xl md:text-6xl font-bold relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <motion.div
              className="inline-block"
              animate={{
                background: [
                  "linear-gradient(45deg, #9b87f5, #7E69AB)",
                  "linear-gradient(45deg, #8B5CF6, #D946EF)",
                  "linear-gradient(45deg, #6E59A5, #9b87f5)"
                ],
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                color: "transparent"
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut"
              }}
            >
              Sujal Lamichhane
            </motion.div>
          </motion.h1>
          
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h2 className="text-2xl md:text-5xl font-bold text-cyber-accent">
              Ethical Hacker & Cybersecurity Expert
            </h2>
          </motion.div>

          <motion.div 
            className="mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold text-cyber-accent mb-4">About Me</h3>
            <div className="space-y-6 text-lg md:text-xl text-cyber-light/60 max-w-3xl mx-auto">
              <p>
                I am a passionate cybersecurity student with a strong foundation in networking, penetration testing, and digital forensics. 
                My expertise lies in ethical hacking, threat analysis, and security operations.
              </p>
              <p>
                Proficient in Kali Linux with extensive experience in setting up secure network infrastructures and conducting 
                vulnerability assessments.
              </p>
            </div>
          </motion.div>
          
          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <Button
              className="bg-cyber-accent text-black hover:bg-cyber-accent/90 hover:scale-105 transform transition-all duration-300 px-6 py-4 w-full sm:w-auto"
              asChild
            >
              <a href="https://www.linkedin.com/in/sujal-lamichhane/" target="_blank" rel="noopener noreferrer">
                Work with Me <Linkedin className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
