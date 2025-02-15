
import { motion } from "framer-motion";
import { ArrowRight, Mail, Linkedin } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#0A0F1C]">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90" />
      <div className="absolute inset-0 bg-[url('/lovable-uploads/d58b6543-a86a-40c4-984e-99146b23ce9c.png')] bg-cover bg-center opacity-10" />
      
      <div className="container mx-auto px-4 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-8"
        >
          <div className="flex justify-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Avatar className="w-32 h-32 border-4 border-cyber-accent/20">
                <AvatarImage src="/lovable-uploads/19ddbe24-f3ac-4a03-82fb-a98388814a97.png" alt="Sujal Lamichhane" />
                <AvatarFallback>SL</AvatarFallback>
              </Avatar>
            </motion.div>
          </div>

          <div className="flex justify-center mb-8">
            <img 
              src="/lovable-uploads/9ee531a3-f266-424d-b0aa-580b916ed43c.png" 
              alt="Kaal Bhairav Security" 
              className="h-16 object-contain"
            />
          </div>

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
