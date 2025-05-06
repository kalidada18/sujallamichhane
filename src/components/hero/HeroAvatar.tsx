
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const HeroAvatar = () => {
  return (
    <div className="flex justify-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
      >
        <Avatar className="w-32 h-32 sm:w-40 sm:h-40 border-4 border-[#4F46E5]/20 shadow-lg">
          <AvatarFallback className="bg-[#4F46E5]/20 text-[#4F46E5]">SL</AvatarFallback>
          <AvatarImage 
            src="/lovable-uploads/7aea702d-3f2b-469a-bb3e-6253e18d01d7.png" 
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
