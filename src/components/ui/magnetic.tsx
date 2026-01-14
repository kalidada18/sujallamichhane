import { useRef, useState, ReactNode } from "react";
import { motion } from "framer-motion";

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  radius?: number;
  as?: "button" | "div" | "a";
  onClick?: () => void;
  disabled?: boolean;
}

export function Magnetic({
  children,
  className = "",
  strength = 0.3,
  radius = 100,
  as = "div",
  onClick,
  disabled = false,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (disabled) return;
    
    const element = ref.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);

    if (distance < radius) {
      const factor = 1 - distance / radius;
      setPosition({
        x: distanceX * strength * factor,
        y: distanceY * strength * factor,
      });
    }
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const MotionComponent = motion.div;

  return (
    <MotionComponent
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      animate={{
        x: position.x,
        y: position.y,
      }}
      transition={{
        type: "spring",
        stiffness: 350,
        damping: 15,
        mass: 0.5,
      }}
      style={{ display: "inline-block" }}
    >
      {children}
    </MotionComponent>
  );
}

// Wrapper specifically for buttons with inner content animation
interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  strength?: number;
  innerStrength?: number;
}

export function MagneticButton({
  children,
  className = "",
  onClick,
  disabled = false,
  strength = 0.4,
  innerStrength = 0.15,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [innerPosition, setInnerPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (disabled) return;
    
    const element = ref.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    // Outer button movement
    setPosition({
      x: distanceX * strength,
      y: distanceY * strength,
    });

    // Inner content movement (slightly more than outer for parallax effect)
    setInnerPosition({
      x: distanceX * innerStrength,
      y: distanceY * innerStrength,
    });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
    setInnerPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      disabled={disabled}
      animate={{
        x: position.x,
        y: position.y,
      }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 17,
        mass: 0.5,
      }}
    >
      <motion.span
        className="flex items-center justify-center gap-2"
        animate={{
          x: innerPosition.x,
          y: innerPosition.y,
        }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 17,
          mass: 0.3,
        }}
      >
        {children}
      </motion.span>
    </motion.button>
  );
}

// Link version of magnetic button
interface MagneticLinkProps {
  children: ReactNode;
  className?: string;
  href?: string;
  to?: string;
  strength?: number;
  innerStrength?: number;
  onClick?: () => void;
}

export function MagneticLink({
  children,
  className = "",
  strength = 0.35,
  innerStrength = 0.12,
  onClick,
}: MagneticLinkProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [innerPosition, setInnerPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const element = ref.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    setPosition({
      x: distanceX * strength,
      y: distanceY * strength,
    });

    setInnerPosition({
      x: distanceX * innerStrength,
      y: distanceY * innerStrength,
    });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
    setInnerPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      animate={{
        x: position.x,
        y: position.y,
      }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 17,
        mass: 0.5,
      }}
      style={{ display: "inline-block" }}
    >
      <motion.div
        className="flex items-center justify-center gap-2"
        animate={{
          x: innerPosition.x,
          y: innerPosition.y,
        }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 17,
          mass: 0.3,
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default Magnetic;
