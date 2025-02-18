
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();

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

  const handleGoBack = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A1020]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center px-4"
      >
        <motion.h1 
          className="text-6xl font-bold mb-4 text-cyber-accent"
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
          <p className="text-2xl text-white mb-2">Oops! Looks like you've ventured into uncharted digital territory</p>
          <p className="text-xl text-cyber-light/70 mb-8">This page seems to have disappeared into the cyber void</p>
          
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyber-purple via-cyber-accent to-cyber-blue rounded-lg blur opacity-0 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
            <Button
              onClick={handleGoBack}
              className="relative bg-cyber-accent hover:bg-cyber-accent/90 text-black px-12 py-8 text-2xl rounded-lg transform transition-all duration-500 hover:scale-105 flex items-center gap-3"
            >
              <ArrowLeft className="w-8 h-8" />
              Go Back Home
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotFound;
