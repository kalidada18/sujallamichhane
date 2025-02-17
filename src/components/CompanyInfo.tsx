
import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";
import { Button } from "./ui/button";

export const CompanyInfo = () => {
  return (
    <section className="py-20 bg-[#0A1020]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-8">
            <div className="relative">
              {/* Outer Circle */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-cyber-accent"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  duration: 1.2,
                  delay: 0,
                  ease: [0.34, 1.56, 0.64, 1]
                }}
              />
              {/* Middle Circle */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-cyber-accent/50"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  duration: 1.2,
                  delay: 0.2,
                  ease: [0.34, 1.56, 0.64, 1]
                }}
              />
              {/* Inner Logo Container */}
              <motion.div 
                className="relative p-4 rounded-full bg-[#0A1020] border border-cyber-accent/20 overflow-hidden"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  duration: 1,
                  delay: 0.4,
                  ease: [0.34, 1.56, 0.64, 1]
                }}
              >
                <motion.div 
                  className="w-32 h-32 rounded-full overflow-hidden flex items-center justify-center bg-[#0A1020]"
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.6,
                    ease: "easeOut"
                  }}
                >
                  <img 
                    src="/lovable-uploads/9ee531a3-f266-424d-b0aa-580b916ed43c.png"
                    alt="Kaal Bhairav Security"
                    className="w-[85%] h-[85%] object-contain"
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>

          <motion.h2 
            className="text-3xl font-bold text-white mb-6 font-sans"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            About Kaal Bhairav Security
          </motion.h2>

          <motion.div 
            className="max-w-3xl mx-auto space-y-6 text-cyber-light/80 font-sans"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            >
              Kaal Bhairav Security is Nepal's emerging cybersecurity and digital forensics company, 
              dedicated to protecting organizations and individuals from evolving digital threats.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.4 }}
            >
              Our mission is to strengthen Nepal's digital infrastructure and cultivate 
              the next generation of cybersecurity professionals through innovative solutions 
              and comprehensive security services.
            </motion.p>
          </motion.div>

          <motion.div 
            className="mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.6 }}
          >
            <Button
              variant="outline"
              size="lg"
              className="border-cyber-accent text-cyber-accent hover:bg-cyber-accent/10 hover:shadow-neon-soft 
                         transform transition-all duration-300 hover:-translate-y-0.5"
              asChild
            >
              <a 
                href="https://linkedin.com/company/kaal-bhairav-security" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 font-sans"
              >
                <Linkedin className="h-5 w-5" />
                <span>Follow us on LinkedIn</span>
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
