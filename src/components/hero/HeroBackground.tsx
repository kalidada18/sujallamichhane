
import { motion } from "framer-motion";

export const HeroBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[#0c0e1c]" />
      <div className="absolute top-0 left-0 w-full h-full">
        {/* Subtle gradient overlay */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(30,32,70,0.6) 0%, rgba(13,14,33,0.8) 100%)'
          }}
        />
        
        {/* Subtle grid overlay */}
        <div className="absolute inset-0 opacity-[0.03]">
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
