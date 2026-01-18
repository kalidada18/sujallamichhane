import { useEffect, useRef, useCallback } from "react";

interface Particle {
  x: number;
  y: number;
  char: string;
  opacity: number;
  velocity: number;
  size: number;
}

const HACKER_CHARS = "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン".split("");
const MAX_PARTICLES = 60;
const SPAWN_RATE = 3; // particles per frame when moving

export function HackerCursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0, moving: false });
  const animationRef = useRef<number>();
  const lastSpawnRef = useRef(0);

  const getRandomChar = () => HACKER_CHARS[Math.floor(Math.random() * HACKER_CHARS.length)];

  const spawnParticle = useCallback((x: number, y: number) => {
    if (particlesRef.current.length >= MAX_PARTICLES) {
      particlesRef.current.shift();
    }
    
    particlesRef.current.push({
      x: x + (Math.random() - 0.5) * 20,
      y: y + (Math.random() - 0.5) * 20,
      char: getRandomChar(),
      opacity: 1,
      velocity: 0.5 + Math.random() * 1.5,
      size: 10 + Math.random() * 8,
    });
  }, []);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Spawn new particles when mouse is moving
    if (mouseRef.current.moving) {
      const now = Date.now();
      if (now - lastSpawnRef.current > 16) { // ~60fps spawn rate
        for (let i = 0; i < SPAWN_RATE; i++) {
          spawnParticle(mouseRef.current.x, mouseRef.current.y);
        }
        lastSpawnRef.current = now;
      }
    }

    // Update and draw particles
    particlesRef.current = particlesRef.current.filter((particle) => {
      // Update position and opacity
      particle.y += particle.velocity;
      particle.opacity -= 0.015;

      if (particle.opacity <= 0) return false;

      // Draw particle
      ctx.save();
      ctx.font = `${particle.size}px monospace`;
      ctx.fillStyle = `rgba(0, 255, 65, ${particle.opacity})`;
      ctx.shadowColor = "#00ff41";
      ctx.shadowBlur = 8;
      ctx.fillText(particle.char, particle.x, particle.y);
      ctx.restore();

      return true;
    });

    animationRef.current = requestAnimationFrame(animate);
  }, [spawnParticle]);

  useEffect(() => {
    // Check for touch device
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set canvas size
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Mouse tracking
    let moveTimeout: number;
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.moving = true;

      clearTimeout(moveTimeout);
      moveTimeout = window.setTimeout(() => {
        mouseRef.current.moving = false;
      }, 100);
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Start animation
    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      clearTimeout(moveTimeout);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [animate]);

  // Don't render on touch devices
  if (typeof window !== "undefined" && ("ontouchstart" in window || navigator.maxTouchPoints > 0)) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999]"
      style={{ background: "transparent" }}
    />
  );
}

export default HackerCursorTrail;
