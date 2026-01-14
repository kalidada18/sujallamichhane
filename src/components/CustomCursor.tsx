import { useEffect, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorVariant = "default" | "link" | "button" | "text" | "image" | "hidden";

interface CursorState {
  variant: CursorVariant;
  text?: string;
}

export function CustomCursor() {
  const [cursorState, setCursorState] = useState<CursorState>({ variant: "default" });
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 400 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const moveCursor = useCallback((e: MouseEvent) => {
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
  }, [cursorX, cursorY]);

  useEffect(() => {
    // Check if touch device
    const checkTouchDevice = () => {
      setIsTouchDevice(
        'ontouchstart' in window || 
        navigator.maxTouchPoints > 0
      );
    };
    checkTouchDevice();

    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      moveCursor(e);
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Element detection for cursor variants
    const handleElementDetection = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Check for specific data attributes first
      if (target.closest('[data-cursor="hidden"]')) {
        setCursorState({ variant: "hidden" });
        return;
      }

      if (target.closest('[data-cursor-text]')) {
        const text = target.closest('[data-cursor-text]')?.getAttribute('data-cursor-text');
        setCursorState({ variant: "text", text: text || "" });
        return;
      }

      // Check for interactive elements
      if (target.closest('button, [role="button"]')) {
        setCursorState({ variant: "button" });
        return;
      }

      if (target.closest('a, [role="link"]')) {
        setCursorState({ variant: "link" });
        return;
      }

      if (target.closest('img, video, [data-cursor="image"]')) {
        setCursorState({ variant: "image" });
        return;
      }

      if (target.closest('p, h1, h2, h3, h4, h5, h6, span, li')) {
        setCursorState({ variant: "text" });
        return;
      }

      setCursorState({ variant: "default" });
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousemove", handleElementDetection);
    document.body.addEventListener("mouseleave", handleMouseLeave);
    document.body.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousemove", handleElementDetection);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
      document.body.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [moveCursor, isTouchDevice]);

  // Don't render on touch devices
  if (isTouchDevice) return null;

  const getCursorSize = () => {
    switch (cursorState.variant) {
      case "link":
        return { width: 60, height: 60 };
      case "button":
        return { width: 80, height: 80 };
      case "image":
        return { width: 100, height: 100 };
      case "text":
        return { width: 8, height: 8 };
      case "hidden":
        return { width: 0, height: 0 };
      default:
        return { width: 20, height: 20 };
    }
  };

  const size = getCursorSize();

  return (
    <>
      {/* Main cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      >
        <motion.div
          className="relative flex items-center justify-center rounded-full bg-white"
          animate={{
            width: size.width,
            height: size.height,
            opacity: isVisible ? 1 : 0,
            x: -size.width / 2,
            y: -size.height / 2,
          }}
          transition={{
            type: "spring",
            damping: 20,
            stiffness: 300,
            opacity: { duration: 0.2 },
          }}
        >
          {/* Inner dot for default state */}
          {cursorState.variant === "default" && (
            <motion.div
              className="absolute w-1 h-1 rounded-full bg-black"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            />
          )}

          {/* Link indicator */}
          {cursorState.variant === "link" && (
            <motion.div
              className="text-black text-xs font-medium"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              →
            </motion.div>
          )}

          {/* Button indicator */}
          {cursorState.variant === "button" && (
            <motion.div
              className="text-black text-xs font-medium"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              Click
            </motion.div>
          )}

          {/* Image indicator */}
          {cursorState.variant === "image" && (
            <motion.div
              className="text-black text-xs font-medium"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              View
            </motion.div>
          )}

          {/* Custom text */}
          {cursorState.text && (
            <motion.div
              className="text-black text-xs font-medium whitespace-nowrap"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              {cursorState.text}
            </motion.div>
          )}
        </motion.div>
      </motion.div>

      {/* Trailing cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      >
        <motion.div
          className="rounded-full border border-primary/50"
          animate={{
            width: cursorState.variant === "hidden" ? 0 : 40,
            height: cursorState.variant === "hidden" ? 0 : 40,
            opacity: isVisible && cursorState.variant !== "text" ? 0.5 : 0,
            x: -20,
            y: -20,
          }}
          transition={{
            type: "spring",
            damping: 30,
            stiffness: 200,
            opacity: { duration: 0.2 },
          }}
        />
      </motion.div>

      {/* Hide default cursor globally */}
      <style>{`
        * {
          cursor: none !important;
        }
        
        @media (hover: none) and (pointer: coarse) {
          * {
            cursor: auto !important;
          }
        }
      `}</style>
    </>
  );
}

export default CustomCursor;
