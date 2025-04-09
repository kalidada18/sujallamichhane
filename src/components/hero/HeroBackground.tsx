
import { motion } from "framer-motion";

export const HeroBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a1021]" />
      <div className="absolute top-0 left-0 w-full h-full">
        {/* Subtle gradient overlay */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(24,28,65,0.8) 0%, rgba(10,16,33,0.9) 100%)'
          }}
        />
        
        {/* Subtle grid overlay */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="h-full w-full" style={{
            backgroundImage: `linear-gradient(rgba(142, 123, 239, 0.1) 1px, transparent 1px), 
                            linear-gradient(90deg, rgba(142, 123, 239, 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
      </div>
    </div>
  );
};
