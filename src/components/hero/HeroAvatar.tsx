
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

export const HeroAvatar = () => {
  return (
    <div className="flex justify-center">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
      >
        <Avatar className="w-28 h-28 sm:w-32 sm:h-32 border-2 border-cyber-accent/20 shadow-md">
          <AvatarImage 
            src="/lovable-uploads/79c2853c-f2db-47f3-9c44-742f4994a626.png" 
            alt="Sujal Lamichhane"
            loading="eager"
            fetchpriority="high"
          />
          <AvatarFallback className="bg-[#1a1a2e] text-xl">SL</AvatarFallback>
        </Avatar>
      </motion.div>
    </div>
  );
};
