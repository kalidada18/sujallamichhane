import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Shield, Lock, Eye, Terminal } from "lucide-react";

interface LoadingSplashProps {
  onComplete: () => void;
}

export const LoadingSplash = ({ onComplete }: LoadingSplashProps) => {
  const [progress, setProgress] = useState(0);
  const [currentPhase, setCurrentPhase] = useState(0);
  
  const phases = [
    { text: "Initializing security protocols...", icon: Shield },
    { text: "Establishing encrypted connection...", icon: Lock },
    { text: "Scanning threat vectors...", icon: Eye },
    { text: "Access granted", icon: Terminal },
  ];

  useEffect(() => {
    const duration = 2000; // 2 seconds total
    const interval = 20;
    const increment = 100 / (duration / interval);
    
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 300);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  useEffect(() => {
    if (progress < 25) setCurrentPhase(0);
    else if (progress < 50) setCurrentPhase(1);
    else if (progress < 75) setCurrentPhase(2);
    else setCurrentPhase(3);
  }, [progress]);

  const CurrentIcon = phases[currentPhase].icon;

  return (
    <motion.div
      className="fixed inset-0 z-[99999] bg-background flex items-center justify-center"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Matrix-style background grid */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, hsl(var(--foreground) / 0.03) 2px, hsl(var(--foreground) / 0.03) 4px)`,
          backgroundSize: '4px 4px'
        }} />
      </div>

      {/* Animated scan line */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
        initial={{ top: 0 }}
        animate={{ top: "100%" }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative z-10 text-center px-6">
        {/* Central icon */}
        <motion.div
          className="mb-8 flex justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.6 }}
        >
          <div className="relative">
            {/* Outer glow ring */}
            <motion.div
              className="absolute inset-0 rounded-full bg-accent/20 blur-xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            
            {/* Icon container */}
            <motion.div
              className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-accent/50 flex items-center justify-center bg-background"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
              <motion.div
                key={currentPhase}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <CurrentIcon className="w-8 h-8 sm:w-10 sm:h-10 text-accent" />
              </motion.div>
            </motion.div>

            {/* Orbiting dots */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full bg-accent"
                style={{ top: "50%", left: "50%" }}
                animate={{
                  x: [0, 50 * Math.cos((i * 120 * Math.PI) / 180), 0],
                  y: [0, 50 * Math.sin((i * 120 * Math.PI) / 180), 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Status text */}
        <motion.div
          className="mb-6 h-6"
          key={currentPhase}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-sm sm:text-base font-mono text-muted-foreground">
            {phases[currentPhase].text}
          </p>
        </motion.div>

        {/* Progress bar */}
        <div className="w-64 sm:w-80 mx-auto">
          <div className="h-1 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-accent to-accent/70 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
          <p className="text-xs font-mono text-muted-foreground mt-2">
            {Math.round(progress)}%
          </p>
        </div>

        {/* Name */}
        <motion.p
          className="mt-8 text-lg sm:text-xl font-bold text-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Sujal Lamichhane
        </motion.p>
        <motion.p
          className="text-xs sm:text-sm text-muted-foreground font-mono"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          Certified Ethical Hacker
        </motion.p>
      </div>
    </motion.div>
  );
};
