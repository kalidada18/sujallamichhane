import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import sujalProfile from "@/assets/sujal-profile.jpg";

export const HeroAvatar = () => {
  return (
    <div className="flex justify-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
        className="relative"
      >
        <div className="absolute inset-0 rounded-full bg-indigo-500/20 blur-xl animate-pulse"></div>
        <Avatar className="w-32 h-32 sm:w-40 sm:h-40 border-4 border-accent/20 shadow-lg archive-image">
          <AvatarFallback className="bg-indigo-500/20 text-indigo-500">SL</AvatarFallback>
          <AvatarImage 
            src={sujalProfile} 
            alt="Sujal Lamichhane" 
            className="object-cover"
            loading="eager"
            fetchPriority="high"
          />
        </Avatar>
      </motion.div>
    </div>
  );
};
