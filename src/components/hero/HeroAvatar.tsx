
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { motion } from 'framer-motion';

export const HeroAvatar = () => {
  return (
    <motion.div
      className="mx-auto mb-8 relative z-10"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="size-28 sm:size-32 md:size-40 rounded-full p-1 bg-gradient-to-r from-cyber-accent to-cyber-purple glass-card hardware-accelerated">
        <Avatar className="h-full w-full border-2 border-white/5">
          <AvatarImage 
            src="/lovable-uploads/79c2853c-f2db-47f3-9c44-742f4994a626.png" 
            alt="Sujal Lamichhane"
            loading="eager"
            fetchPriority="high"
          />
          <AvatarFallback>SL</AvatarFallback>
        </Avatar>
      </div>
      <div className="absolute -bottom-2 -right-2 md:-bottom-3 md:-right-3 flex items-center justify-center bg-cyber-accent rounded-full size-8 md:size-10 shadow-neon-soft z-10">
        <span className="text-xs md:text-sm text-white font-bold animate-pulse">✓</span>
      </div>
    </motion.div>
  );
};
