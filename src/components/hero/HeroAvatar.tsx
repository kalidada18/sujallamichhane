
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { motion } from 'framer-motion';

export const HeroAvatar = () => {
  return (
    <motion.div
      className="mx-auto mb-8 relative z-10 flex justify-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="size-28 sm:size-32 md:size-44 rounded-full overflow-hidden shadow-[0_0_25px_rgba(142,123,239,0.3)]">
        <Avatar className="h-full w-full border-none">
          <AvatarImage 
            src="/lovable-uploads/79c2853c-f2db-47f3-9c44-742f4994a626.png" 
            alt="Sujal Lamichhane"
            loading="eager"
            fetchPriority="high"
          />
          <AvatarFallback>SL</AvatarFallback>
        </Avatar>
      </div>
    </motion.div>
  );
};
