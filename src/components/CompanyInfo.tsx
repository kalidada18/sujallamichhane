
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
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-cyber-accent"
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 180, 360],
                  borderWidth: ["2px", "1px", "2px"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-cyber-accent/50"
                animate={{
                  scale: [1.1, 1, 1.1],
                  rotate: [360, 180, 0],
                  borderWidth: ["1px", "2px", "1px"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
              <motion.div 
                className="relative p-4 rounded-full bg-[#0A1020] border border-cyber-accent/20 overflow-hidden"
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="w-32 h-32 rounded-full overflow-hidden flex items-center justify-center bg-[#0A1020]">
                  <img 
                    src="/lovable-uploads/9ee531a3-f266-424d-b0aa-580b916ed43c.png"
                    alt="Kaal Bhairav Security"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>

          <motion.h2 
            className="text-3xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            About Kaal Bhairav Security
          </motion.h2>

          <motion.div 
            className="max-w-3xl mx-auto space-y-6 text-cyber-light/80"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <p>
              Kaal Bhairav Security is Nepal's emerging cybersecurity and digital forensics company, 
              dedicated to protecting organizations and individuals from evolving digital threats.
            </p>
            <p>
              Our mission is to strengthen Nepal's digital infrastructure and cultivate 
              the next generation of cybersecurity professionals through innovative solutions 
              and comprehensive security services.
            </p>
          </motion.div>

          <motion.div 
            className="mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Button
              variant="outline"
              size="lg"
              className="border-cyber-accent text-cyber-accent hover:bg-cyber-accent hover:text-black"
              asChild
            >
              <a href="https://linkedin.com/company/kaal-bhairav-security" target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2 h-5 w-5" />
                Follow us on LinkedIn
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
