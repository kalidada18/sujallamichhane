
import { motion } from "framer-motion";
import { ArrowRight, Mail, Linkedin } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#0A1020]">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-cyan-900/20" />
      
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
                <AvatarImage src="/lovable-uploads/19ddbe24-f3ac-4a03-82fb-a98388814a97.png" alt="Sujal Lamichhane" />
                <AvatarFallback>SL</AvatarFallback>
              </Avatar>
            </motion.div>
          </div>

          <motion.h1 
            className="text-4xl md:text-6xl font-bold text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Sujal Lamichhane
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-cyber-light/80"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Securing the Digital Future | Ethical Hacker | Cybersecurity Expert
          </motion.p>
          <motion.p 
            className="text-lg md:text-xl text-cyber-light/60 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Building Kaal Bhairav Security: a cybersecurity and digital forensics company 
            that aims to secure Nepal's digital future.
          </motion.p>
          
          <motion.div 
            className="flex items-center justify-center gap-4 mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <Button
              className="bg-cyber-accent text-black hover:bg-cyber-accent/90 px-6 py-4"
              asChild
            >
              <a href="#contact">
                Hire Me <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            
            <div className="flex gap-4">
              <Button
                variant="outline"
                size="icon"
                className="border-cyber-accent text-cyber-accent hover:bg-cyber-accent hover:text-black"
                asChild
              >
                <a href="mailto:lamichhanesujal18@gmail.com" target="_blank" rel="noopener noreferrer">
                  <Mail className="h-4 w-4" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="border-cyber-accent text-cyber-accent hover:bg-cyber-accent hover:text-black"
                asChild
              >
                <a href="https://linkedin.com/in/sujal-lamichhane" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
