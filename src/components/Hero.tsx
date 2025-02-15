
import { motion } from "framer-motion";
import { ArrowRight, Mail, Linkedin } from "lucide-react";
import { Button } from "./ui/button";

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center matrix-bg relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/90" />
      
      <div className="container mx-auto px-4 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white">
            Sujal Lamichhane
          </h1>
          <p className="text-xl md:text-2xl text-cyber-light/80">
            Securing the Digital Future | Ethical Hacker | Cybersecurity Expert
          </p>
          <p className="text-lg md:text-xl text-cyber-light/60 max-w-2xl mx-auto">
            Building Kaal Bhairav Security: a cybersecurity and digital forensics company 
            that aims to secure Nepal's digital future.
          </p>
          
          <div className="flex items-center justify-center gap-4 mt-8">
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
          </div>
        </motion.div>
      </div>
    </section>
  );
};
