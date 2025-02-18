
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
                <AvatarImage src="/lovable-uploads/8dd6fa0c-f1d4-4d35-a47d-f28e92d4b9c0.png" alt="Sujal Lamichhane" />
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
            className="text-lg md:text-xl text-cyber-light/60 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            I am a passionate cybersecurity student with a strong foundation in networking, penetration testing, and digital forensics. 
            My expertise lies in ethical hacking, threat analysis, and security operations, with hands-on experience in setting up secure 
            network infrastructures, conducting vulnerability assessments, and analyzing cyber threats. I actively work on cyber security 
            research, testing real-world attack scenarios in isolated environments, and leveraging advanced forensic techniques for malware 
            analysis, traffic inspection, and incident response. My aim is to build a cybersecurity and forensics company that strengthens 
            digital safety, enhances cybercrime investigations, and contributes to Nepal's cybersecurity landscape. I am dedicated to 
            innovating in cyber defense and ensuring a more secure digital future.
          </motion.p>
          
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
              <a href="#contact">
                Work with Me <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            
            <Button
              variant="outline"
              className="border-cyber-accent text-cyber-accent hover:bg-cyber-accent/10 hover:scale-105 transform transition-all duration-300 px-6 py-4 w-full sm:w-auto"
              asChild
            >
              <a href="#connect">
                Connect with Me <Linkedin className="ml-2 h-4 w-4" />
              </a>
            </Button>
            
            <div className="flex gap-4">
              <Button
                variant="outline"
                size="icon"
                className="border-cyber-accent text-cyber-accent hover:bg-cyber-accent hover:text-black hover:scale-110 transform transition-all duration-300"
                asChild
              >
                <a href="mailto:lamichhanesujal18@gmail.com" target="_blank" rel="noopener noreferrer">
                  <Mail className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
