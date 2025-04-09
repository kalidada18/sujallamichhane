
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

export const HeroAvatar = () => {
  return (
    <div className="flex justify-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      >
        <Avatar className="w-32 h-32 sm:w-40 sm:h-40 border-4 border-cyber-accent/20">
          <AvatarImage src="/lovable-uploads/79c2853c-f2db-47f3-9c44-742f4994a626.png" alt="Sujal Lamichhane" />
          <AvatarFallback>SL</AvatarFallback>
        </Avatar>
      </motion.div>
    </div>
  );
};
