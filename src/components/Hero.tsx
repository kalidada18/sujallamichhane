
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export const Hero = () => {
  const navigate = useNavigate();
  const [showEmoji, setShowEmoji] = useState(false);
  const [emojiPosition, setEmojiPosition] = useState({ x: 0, y: 0 });

  const handleWorkWithMe = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setEmojiPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
    setShowEmoji(true);
    setTimeout(() => {
      navigate('/contact', { 
        state: { 
          animation: 'fade-slide' 
        } 
      });
    }, 500);
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#0A1020]">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90" />
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyber-accent/20 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyber-purple/20 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyber-blue/10 rounded-full blur-[120px] animate-pulse" />
        </div>
      </div>
      
      <div className="container mx-auto px-4 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center space-y-16"
        >
          <div className="flex justify-center mt-20">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
            >
              <Avatar className="w-40 h-40 border-4 border-cyber-accent/20">
                <AvatarImage src="/lovable-uploads/100dea00-2a24-40d2-b9ef-a3afe770222d.png" alt="Sujal Lamichhane" />
                <AvatarFallback>SL</AvatarFallback>
              </Avatar>
            </motion.div>
          </div>

          <motion.h1 
            className="text-4xl md:text-6xl font-bold relative mt-8"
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
            className="space-y-4 mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h2 className="text-2xl md:text-5xl font-bold text-cyber-accent">
              Ethical Hacker & Cybersecurity Expert
            </h2>
          </motion.div>

          <motion.div className="flex flex-col items-center justify-center gap-4">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyber-purple via-cyber-accent to-cyber-blue rounded-lg blur opacity-0 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <Button
                onClick={handleWorkWithMe}
                className="relative bg-cyber-accent text-black hover:bg-cyber-accent/90 hover:scale-105 transform transition-all duration-500 px-12 py-6 text-lg"
              >
                Work with Me <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              {showEmoji && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [1, 1.5, 0] }}
                  transition={{ duration: 0.5 }}
                  className="absolute"
                  style={{ 
                    left: emojiPosition.x, 
                    top: emojiPosition.y,
                    pointerEvents: 'none'
                  }}
                >
                  🎉
                </motion.div>
              )}
            </div>
          </motion.div>

          <motion.div 
            className="mt-24 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <motion.h3 
              className="text-3xl md:text-4xl font-bold text-white mb-12"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                duration: 0.5,
                type: "spring",
                stiffness: 100
              }}
            >
              About Me
            </motion.h3>
            <motion.div 
              className="space-y-8 text-base md:text-lg font-sans text-cyber-light/70 max-w-4xl mx-auto px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <p className="leading-relaxed">
                Welcome to my digital domain. I am a dedicated cybersecurity professional with a passion for protecting digital assets and securing information systems. My journey in the field of cybersecurity has been driven by a deep fascination with understanding and defending against evolving cyber threats.
              </p>
              
              <p className="leading-relaxed">
                In the realm of ethical hacking, I specialize in conducting thorough penetration testing and vulnerability assessments. My expertise extends to implementing robust security measures across various platforms and networks. Through hands-on experience with cutting-edge security tools and methodologies, I've developed a comprehensive approach to identifying and mitigating potential security risks.
              </p>
              
              <p className="leading-relaxed">
                My proficiency in Kali Linux and various security frameworks allows me to adapt quickly to new challenges and stay ahead of emerging threats. I take pride in my ability to translate complex technical concepts into actionable security solutions, ensuring that systems remain protected against sophisticated cyber attacks.
              </p>
              
              <p className="leading-relaxed">
                Beyond technical skills, I bring a methodical and detail-oriented approach to every project. Whether it's conducting security audits, implementing defense strategies, or responding to incidents, I maintain a strong focus on delivering comprehensive solutions that address both immediate and long-term security needs.
              </p>
              
              <p className="leading-relaxed">
                I am constantly expanding my knowledge through continuous learning and staying updated with the latest developments in cybersecurity. My goal is to contribute to creating a more secure digital environment while helping organizations strengthen their security posture against evolving cyber threats.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
