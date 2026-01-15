import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  tiltMaxX?: number;
  tiltMaxY?: number;
  perspective?: number;
  scale?: number;
  transitionDuration?: number;
  glareEnable?: boolean;
  glareMaxOpacity?: number;
}

export function TiltCard({
  children,
  className = "",
  tiltMaxX = 15,
  tiltMaxY = 15,
  perspective = 1000,
  scale = 1.02,
  transitionDuration = 0.3,
  glareEnable = true,
  glareMaxOpacity = 0.15,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  // Motion values for smooth animations
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  // Spring configs for smooth movement
  const springConfig = { stiffness: 300, damping: 30 };
  const rotateXSpring = useSpring(rotateX, springConfig);
  const rotateYSpring = useSpring(rotateY, springConfig);
  const glareXSpring = useSpring(glareX, springConfig);
  const glareYSpring = useSpring(glareY, springConfig);

  // Transform for scale on hover
  const scaleValue = useTransform(
    rotateXSpring,
    [-tiltMaxX, 0, tiltMaxX],
    [scale, 1, scale]
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Calculate rotation based on mouse position
    const rotateXValue = ((mouseY - height / 2) / height) * -tiltMaxX * 2;
    const rotateYValue = ((mouseX - width / 2) / width) * tiltMaxY * 2;

    rotateX.set(rotateXValue);
    rotateY.set(rotateYValue);

    // Update glare position
    glareX.set((mouseX / width) * 100);
    glareY.set((mouseY / height) * 100);
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    rotateX.set(0);
    rotateY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  return (
    <motion.div
      ref={cardRef}
      className={`relative ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective,
        transformStyle: "preserve-3d",
      }}
    >
      <motion.div
        className="relative w-full h-full"
        style={{
          rotateX: rotateXSpring,
          rotateY: rotateYSpring,
          scale: isHovering ? scale : 1,
          transformStyle: "preserve-3d",
        }}
        transition={{ duration: transitionDuration }}
      >
        {children}

        {/* Glare effect */}
        {glareEnable && (
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden"
            style={{
              opacity: isHovering ? 1 : 0,
              transition: `opacity ${transitionDuration}s ease`,
            }}
          >
            <motion.div
              className="absolute inset-0"
              style={{
                background: useTransform(
                  [glareXSpring, glareYSpring],
                  ([x, y]) =>
                    `radial-gradient(circle at ${x}% ${y}%, hsl(var(--accent) / ${glareMaxOpacity}), transparent 50%)`
                ),
              }}
            />
          </motion.div>
        )}

        {/* Shine line effect */}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden"
          style={{
            opacity: isHovering ? 1 : 0,
            transition: `opacity ${transitionDuration}s ease`,
          }}
        >
          <motion.div
            className="absolute w-[200%] h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"
            style={{
              top: useTransform(glareYSpring, (y) => `${y}%`),
              left: "-50%",
              transform: "translateY(-50%)",
            }}
          />
        </motion.div>
      </motion.div>

      {/* Shadow that moves with tilt */}
      <motion.div
        className="absolute inset-0 -z-10 rounded-[inherit]"
        style={{
          background: "hsl(var(--foreground) / 0.1)",
          filter: "blur(20px)",
          transform: useTransform(
            [rotateXSpring, rotateYSpring],
            ([rx, ry]) => `translateX(${Number(ry) * 0.5}px) translateY(${Number(rx) * -0.5 + 10}px)`
          ),
          opacity: isHovering ? 0.5 : 0,
          transition: `opacity ${transitionDuration}s ease`,
        }}
      />
    </motion.div>
  );
}

export default TiltCard;
