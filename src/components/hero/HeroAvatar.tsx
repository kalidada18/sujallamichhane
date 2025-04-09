
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useState, useEffect } from "react";

export const HeroAvatar = () => {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    // Preload the image
    const img = new Image();
    img.src = "/lovable-uploads/2655478e-d8cc-48a0-9a70-168f7d5c4ba4.png";
    img.onload = () => setImageLoaded(true);
  }, []);

  return (
    <div className="flex justify-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      >
        <div className="relative rounded-full overflow-hidden shadow-lg p-1 bg-gradient-to-r from-cyber-accent/30 to-cyber-purple/30">
          <Avatar className="w-32 h-32 sm:w-40 sm:h-40 border-2 border-cyber-accent/30 rounded-full">
            {imageLoaded ? (
              <AvatarImage 
                src="/lovable-uploads/2655478e-d8cc-48a0-9a70-168f7d5c4ba4.png" 
                alt="Sujal Lamichhane"
                className="object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#0A1020]">
                <div className="h-8 w-8 border-t-2 border-cyber-accent rounded-full animate-spin"></div>
              </div>
            )}
            <AvatarFallback className="bg-[#0A1020] text-cyber-accent text-xl font-bold">SL</AvatarFallback>
          </Avatar>
        </div>
      </motion.div>
    </div>
  );
};
