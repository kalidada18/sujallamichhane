
import { motion } from 'framer-motion';
import { Bot } from 'lucide-react';

export const TypingIndicator = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex items-start gap-3"
    >
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-cyber-purple to-cyber-blue flex items-center justify-center">
        <Bot className="w-4 h-4 text-cyber-light" />
      </div>
      
      <div className="bg-cyber-light/5 border border-cyber-light/10 p-4 rounded-2xl rounded-bl-md">
        <div className="flex space-x-2">
          <motion.div
            className="w-2.5 h-2.5 bg-gradient-to-r from-cyber-purple to-cyber-blue rounded-full"
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ duration: 1.2, repeat: Infinity, delay: 0 }}
          />
          <motion.div
            className="w-2.5 h-2.5 bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-full"
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ duration: 1.2, repeat: Infinity, delay: 0.3 }}
          />
          <motion.div
            className="w-2.5 h-2.5 bg-gradient-to-r from-cyber-purple to-cyber-blue rounded-full"
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ duration: 1.2, repeat: Infinity, delay: 0.6 }}
          />
        </div>
      </div>
    </motion.div>
  );
};
