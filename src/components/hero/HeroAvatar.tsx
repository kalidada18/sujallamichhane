
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

export const HeroAvatar = () => {
  return (
    <div className="flex justify-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
        className="p-4 rounded-full bg-[#0A1F44]/10 border border-[#0A1F44]/20"
      >
        <BookOpen 
          className="h-12 w-12 sm:h-16 sm:w-16 text-[#0A1F44]" 
          strokeWidth={1.5} 
        />
      </motion.div>
    </div>
  );
};
