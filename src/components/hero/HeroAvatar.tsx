
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useState, useEffect } from "react";

export const HeroAvatar = () => {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    // Preload the image
    const img = new Image();
    img.src = "/lovable-uploads/02d4400f-a72e-48f0-8855-4a3b534e0e54.png";
    img.onload = () => setImageLoaded(true);
  }, []);

  return (
    <div className="flex justify-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      >
        <Avatar className="w-32 h-32 sm:w-40 sm:h-40 border-4 border-cyber-accent/20">
          {imageLoaded ? (
            <AvatarImage 
              src="/lovable-uploads/02d4400f-a72e-48f0-8855-4a3b534e0e54.png" 
              alt="Sujal Lamichhane" 
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#0A1020]">
              <div className="h-8 w-8 border-t-2 border-cyber-accent rounded-full animate-spin"></div>
            </div>
          )}
          <AvatarFallback>SL</AvatarFallback>
        </Avatar>
      </motion.div>
    </div>
  );
};
