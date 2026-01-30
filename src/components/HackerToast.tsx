import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, X, Terminal } from "lucide-react";
import { useEffect, useState } from "react";

interface HackerToastProps {
  show: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
}

// Matrix rain character component
const MatrixChar = ({ delay, x }: { delay: number; x: number }) => {
  const chars = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン01{}[]<>/\\";
  const [char, setChar] = useState(chars[Math.floor(Math.random() * chars.length)]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setChar(chars[Math.floor(Math.random() * chars.length)]);
    }, 100 + Math.random() * 200);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.span
      className="absolute text-xs font-mono"
      style={{ 
        left: `${x}%`,
        color: 'hsl(142, 76%, 36%)',
        textShadow: '0 0 8px hsl(142, 76%, 36%)'
      }}
      initial={{ y: -20, opacity: 0 }}
      animate={{ 
        y: [0, 80],
        opacity: [0, 1, 1, 0]
      }}
      transition={{
        duration: 1.5,
        delay,
        repeat: Infinity,
        ease: "linear"
      }}
    >
      {char}
    </motion.span>
  );
};

export const HackerToast = ({ show, onClose, title = "Message sent successfully!", description = "I'll get back to you within 24 hours." }: HackerToastProps) => {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onClose, 4000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, x: 50, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="fixed bottom-6 right-6 z-[100] max-w-sm"
        >
          <div 
            className="relative overflow-hidden rounded-xl border shadow-2xl"
            style={{
              backgroundColor: 'hsl(160, 30%, 8%)',
              borderColor: 'hsl(142, 76%, 26%)',
              boxShadow: '0 0 30px hsl(142, 76%, 20% / 0.3)'
            }}
          >
            {/* Matrix rain background */}
            <div className="absolute inset-0 overflow-hidden opacity-40">
              {[...Array(12)].map((_, i) => (
                <MatrixChar key={i} delay={i * 0.15} x={5 + i * 8} />
              ))}
            </div>
            
            {/* Scan line effect */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(transparent 50%, rgba(0, 255, 0, 0.03) 50%)',
                backgroundSize: '100% 4px'
              }}
            />
            
            {/* Glowing border animation */}
            <motion.div
              className="absolute inset-0 rounded-xl pointer-events-none"
              style={{ border: '1px solid hsl(142, 76%, 36%)' }}
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />

            {/* Content */}
            <div className="relative z-10 p-4">
              <div className="flex items-start gap-3">
                {/* Terminal icon with pulse */}
                <motion.div
                  className="flex-shrink-0 p-2 rounded-lg"
                  style={{ backgroundColor: 'hsl(142, 76%, 20% / 0.3)' }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Terminal 
                    className="h-5 w-5" 
                    style={{ color: 'hsl(142, 76%, 50%)' }}
                  />
                </motion.div>
                
                <div className="flex-1 min-w-0">
                  {/* Title with typing effect style */}
                  <div className="flex items-center gap-2">
                    <CheckCircle2 
                      className="h-4 w-4 flex-shrink-0" 
                      style={{ color: 'hsl(142, 76%, 50%)' }}
                    />
                    <h3 
                      className="font-mono font-semibold text-sm"
                      style={{ color: 'hsl(142, 76%, 60%)' }}
                    >
                      {title}
                    </h3>
                  </div>
                  
                  {/* Description with terminal prompt */}
                  <p 
                    className="mt-1 text-sm font-mono flex items-center gap-1"
                    style={{ color: 'hsl(142, 50%, 45%)' }}
                  >
                    <span style={{ color: 'hsl(142, 76%, 50%)' }}>$</span>
                    {description}
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                      className="inline-block w-2 h-4 ml-1"
                      style={{ backgroundColor: 'hsl(142, 76%, 50%)' }}
                    />
                  </p>
                </div>

                {/* Close button */}
                <button
                  onClick={onClose}
                  className="flex-shrink-0 p-1 rounded-md transition-colors hover:bg-white/10"
                  style={{ color: 'hsl(142, 50%, 40%)' }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              
              {/* Progress bar */}
              <motion.div
                className="mt-3 h-0.5 rounded-full overflow-hidden"
                style={{ backgroundColor: 'hsl(142, 76%, 20% / 0.3)' }}
              >
                <motion.div
                  className="h-full"
                  style={{ backgroundColor: 'hsl(142, 76%, 50%)' }}
                  initial={{ width: '100%' }}
                  animate={{ width: '0%' }}
                  transition={{ duration: 4, ease: 'linear' }}
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
