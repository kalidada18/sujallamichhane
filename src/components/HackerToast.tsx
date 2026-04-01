import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import { useEffect } from "react";

interface HackerToastProps {
  show: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
}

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
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="fixed bottom-6 right-6 z-[100] max-w-sm w-full"
        >
          <div 
            className="relative overflow-hidden rounded-2xl border border-foreground/[0.08] p-5"
            style={{
              background: 'hsl(var(--card) / 0.85)',
              backdropFilter: 'blur(24px) saturate(1.6)',
              WebkitBackdropFilter: 'blur(24px) saturate(1.6)',
              boxShadow: '0 20px 60px hsl(var(--foreground) / 0.12), 0 4px 20px hsl(var(--foreground) / 0.06)',
            }}
          >
            <div className="flex items-start gap-3.5">
              {/* Success icon */}
              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 500 }}
                >
                  <CheckCircle2 className="h-5 w-5 text-accent" />
                </motion.div>
              </div>
              
              <div className="flex-1 min-w-0 pt-0.5">
                <h3 className="text-sm font-semibold text-foreground">
                  {title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                  {description}
                </p>
              </div>

              {/* Close button */}
              <button
                onClick={onClose}
                className="flex-shrink-0 p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            
            {/* Progress bar */}
            <motion.div
              className="mt-4 h-[2px] rounded-full overflow-hidden bg-foreground/5"
            >
              <motion.div
                className="h-full rounded-full bg-accent"
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: 4, ease: 'linear' }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
