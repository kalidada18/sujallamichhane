import { motion } from "framer-motion";
import { ArrowRight, Linkedin, Twitter, Facebook, Instagram } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useState } from "react";

export const Hero = () => {
  const [showSocials, setShowSocials] = useState(false);

  const socials = [
    {
      name: "LinkedIn",
      icon: <Linkedin className="h-5 w-5" />,
      url: "https://www.linkedin.com/in/sujal-lamichhane/",
      color: "hover:bg-[#0077b5]"
    },
    {
      name: "X (Twitter)",
      icon: <Twitter className="h-5 w-5" />,
      url: "https://twitter.com/your-twitter",
      color: "hover:bg-black"
    },
    {
      name: "Facebook",
      icon: <Facebook className="h-5 w-5" />,
      url: "https://facebook.com/your-facebook",
      color: "hover:bg-[#1877f2]"
    },
    {
      name: "Instagram",
      icon: <Instagram className="h-5 w-5" />,
      url: "https://instagram.com/your-instagram",
      color: "hover:bg-[#e4405f]"
    }
  ];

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
                I am a passionate cybersecurity student with a deep-rooted commitment to protecting digital assets and securing information systems. 
                With a strong foundation in networking, penetration testing, and digital forensics, I bring a comprehensive approach to cybersecurity challenges.
              </p>
              <p>
                My expertise lies in ethical hacking, threat analysis, and security operations. I excel at identifying vulnerabilities and implementing robust security measures 
                to protect against evolving cyber threats. Throughout my journey, I've developed a keen eye for detail and a methodical approach to problem-solving.
              </p>
              <p>
                Proficient in Kali Linux with extensive experience in setting up secure network infrastructures and conducting vulnerability assessments. My hands-on experience 
                with various security tools and frameworks enables me to adapt quickly to new security challenges and stay ahead of emerging threats.
              </p>
            </div>
          </motion.div>
          
          <motion.div className="flex flex-col items-center justify-center gap-4 mt-8">
            <Button
              onClick={() => setShowSocials(!showSocials)}
              className="bg-cyber-accent text-black hover:bg-cyber-accent/90 hover:scale-105 transform transition-all duration-300 px-6 py-4"
            >
              Work with Me <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ 
                height: showSocials ? "auto" : 0,
                opacity: showSocials ? 1 : 0
              }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                {socials.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg bg-cyber-accent/10 ${social.color} transition-colors duration-300`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {social.icon}
                    <span className="text-white">{social.name}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
