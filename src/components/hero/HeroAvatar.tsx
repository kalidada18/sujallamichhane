
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useEffect, useState } from "react";

export const HeroAvatar = () => {
  const [imageLoaded, setImageLoaded] = useState(false);
  
  // Handle image preloading for faster display
  useEffect(() => {
    // Create a new image and set high priority
    const img = new Image();
    img.src = "/lovable-uploads/825bd8db-f219-487d-945f-2e51366486f1.png";
    img.fetchPriority = "high";
    img.loading = "eager";
    
    // Signal when image is loaded
    img.onload = () => setImageLoaded(true);
    
    // Add preconnect for faster resource loading
    const preconnectLink = document.createElement("link");
    preconnectLink.rel = "preconnect";
    preconnectLink.href = "/";
    document.head.appendChild(preconnectLink);
    
    // Add preload link with high priority
    const preloadLink = document.createElement("link");
    preloadLink.rel = "preload";
    preloadLink.as = "image";
    preloadLink.href = "/lovable-uploads/825bd8db-f219-487d-945f-2e51366486f1.png";
    preloadLink.fetchPriority = "high";
    document.head.appendChild(preloadLink);
    
    return () => {
      document.head.removeChild(preloadLink);
      if (document.head.contains(preconnectLink)) {
        document.head.removeChild(preconnectLink);
      }
    };
  }, []);

  return (
    <div className="flex justify-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
      >
        <Avatar className="w-32 h-32 sm:w-40 sm:h-40 border-4 border-cyber-accent/20">
          {/* Show "SL" immediately while image loads */}
          <AvatarFallback className="bg-cyber-accent/20 text-cyber-accent">SL</AvatarFallback>
          
          {/* Optimized image loading */}
          <AvatarImage 
            src="/lovable-uploads/825bd8db-f219-487d-945f-2e51366486f1.png" 
            alt="Sujal Lamichhane"
            loading="eager"
            fetchPriority="high" 
            style={{ 
              opacity: imageLoaded ? 1 : 0,
              transition: "opacity 0.3s ease-in-out" 
            }}
            onLoad={() => setImageLoaded(true)}
          />
        </Avatar>
      </motion.div>
    </div>
  );
};
