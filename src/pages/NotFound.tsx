
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { toast } from "@/components/ui/use-toast";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    // Play error sound when component mounts
    const audio = new Audio('/error.mp3');
    audio.volume = 0.5; // Set volume to 50%
    audio.play().catch(error => {
      console.error("Error playing sound:", error);
    });

    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
    
    toast({
      title: "Page Not Found",
      description: "The page you're looking for doesn't exist in this portfolio.",
      variant: "destructive",
    });
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A1020]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center px-4"
      >
        <motion.h1 
          className="text-8xl font-bold mb-6 bg-gradient-to-r from-cyber-purple via-cyber-accent to-cyber-blue bg-clip-text text-transparent"
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          404
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="space-y-4"
        >
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-cyber-purple/5 via-cyber-accent/5 to-cyber-blue/5 backdrop-blur-sm rounded-lg" />
            <div className="relative z-10 space-y-4 p-6">
              <p className="text-2xl text-white">Oops! Looks like you've ventured into uncharted digital territory</p>
              <p className="text-xl text-cyber-light/70">This page seems to have disappeared into the cyber void</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotFound;
