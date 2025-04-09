
import { motion } from "framer-motion";

export const HeroBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-950 to-blue-900/90" />
      <div className="absolute top-0 left-0 w-full h-full">
        {/* Simplified background elements for better performance */}
        <motion.div 
          className="absolute top-1/4 left-1/3 w-64 h-64 
                   bg-blue-400/10 rounded-full blur-[100px]" 
          animate={{
            opacity: [0.2, 0.3, 0.2]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div 
          className="absolute bottom-1/4 right-1/3 w-64 h-64 
                   bg-blue-300/10 rounded-full blur-[100px]" 
          animate={{
            opacity: [0.2, 0.3, 0.2]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Simplified grid lines with reduced opacity */}
        <div className="absolute inset-0 opacity-5">
          <div className="h-full w-full" style={{
            backgroundImage: `linear-gradient(rgba(147, 197, 253, 0.1) 1px, transparent 1px), 
                              linear-gradient(90deg, rgba(147, 197, 253, 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
      </div>
    </div>
  );
};
