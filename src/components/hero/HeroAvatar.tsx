
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useEffect, useState } from "react";

export const HeroAvatar = () => {
  const [imageLoaded, setImageLoaded] = useState(false);

  // Preload image for faster display
  useEffect(() => {
    const img = new Image();
    img.src = "/lovable-uploads/825bd8db-f219-487d-945f-2e51366486f1.png";
    if ('importance' in img) {
      // Using type assertion to handle the TS error
      (img as any).importance = "high";
    } else {
      // Fallback for browsers that don't support the importance attribute
      img.setAttribute('importance', 'high');
    }
    img.onload = () => setImageLoaded(true);
    
    // Add preload link to head
    const preloadLink = document.createElement("link");
    preloadLink.rel = "preload";
    preloadLink.as = "image";
    preloadLink.href = "/lovable-uploads/825bd8db-f219-487d-945f-2e51366486f1.png";
    document.head.appendChild(preloadLink);
    
    return () => {
      document.head.removeChild(preloadLink);
    };
  }, []);

  return (
    <div className="flex justify-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      >
        <Avatar className="w-32 h-32 sm:w-40 sm:h-40 border-4 border-cyber-accent/20">
          <AvatarImage 
            src="/lovable-uploads/825bd8db-f219-487d-945f-2e51366486f1.png" 
            alt="Sujal Lamichhane"
            loading="eager"
            fetchPriority="high" 
            style={{ opacity: imageLoaded ? 1 : 0 }}
            onLoad={() => setImageLoaded(true)}
          />
          <AvatarFallback>SL</AvatarFallback>
        </Avatar>
      </motion.div>
    </div>
  );
};
