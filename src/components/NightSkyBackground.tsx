import { useEffect, useRef, useState } from 'react';
import { useTheme } from './ThemeProvider';

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  twinklePhase: number;
}

interface Meteor {
  x: number;
  y: number;
  speed: number;
  size: number;
  tailLength: number;
  opacity: number;
  active: boolean;
}

const NightSkyBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const starsRef = useRef<Star[]>([]);
  const meteorsRef = useRef<Meteor[]>([]);
  const lastMeteorTime = useRef<number>(0);
  const { resolvedTheme } = useTheme();
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (resolvedTheme !== 'dark') return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    };

    const getStarCount = () => {
      const width = window.innerWidth;
      if (width < 640) return 25; // Mobile - fewer stars
      if (width < 1024) return 40; // Tablet
      return 60; // Desktop
    };

    const getMeteorSpawnInterval = () => {
      const width = window.innerWidth;
      if (width < 640) return { min: 8000, max: 15000 }; // Mobile - much slower spawning
      return { min: 5000, max: 10000 }; // Desktop/Tablet - slower spawning
    };

    const initStars = () => {
      const starCount = getStarCount();
      starsRef.current = [];
      
      for (let i = 0; i < starCount; i++) {
        starsRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.2 + 0.3,
          opacity: Math.random() * 0.4 + 0.2,
          twinkleSpeed: Math.random() * 0.003 + 0.001, // Much slower twinkling
          twinklePhase: Math.random() * Math.PI * 2
        });
      }
    };

    const createMeteor = (): Meteor => {
      const startFromTop = Math.random() > 0.5;
      return {
        x: startFromTop ? Math.random() * canvas.width : canvas.width + 50,
        y: startFromTop ? -50 : Math.random() * canvas.height * 0.4,
        speed: Math.random() * 1.5 + 1, // Much slower speed (1-2.5 instead of 8-15)
        size: Math.random() * 2 + 1.5,
        tailLength: Math.random() * 50 + 60,
        opacity: 1,
        active: true
      };
    };

    const drawMoonGlow = () => {
      const moonX = canvas.width - 80;
      const moonY = 60;
      const gradient = ctx.createRadialGradient(moonX, moonY, 0, moonX, moonY, 120);
      gradient.addColorStop(0, 'hsla(210, 20%, 90%, 0.12)');
      gradient.addColorStop(0.5, 'hsla(210, 20%, 80%, 0.04)');
      gradient.addColorStop(1, 'hsla(210, 20%, 70%, 0)');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 120, 0, Math.PI * 2);
      ctx.fill();

      // Inner moon - subtle
      const innerGradient = ctx.createRadialGradient(moonX, moonY, 0, moonX, moonY, 20);
      innerGradient.addColorStop(0, 'hsla(210, 20%, 95%, 0.2)');
      innerGradient.addColorStop(1, 'hsla(210, 20%, 90%, 0.05)');
      
      ctx.fillStyle = innerGradient;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 20, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawStars = (time: number) => {
      starsRef.current.forEach(star => {
        const twinkle = prefersReducedMotion 
          ? star.opacity 
          : Math.sin(time * star.twinkleSpeed + star.twinklePhase) * 0.25 + 0.75; // Slower, subtler twinkle
        
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(210, 30%, 95%, ${star.opacity * twinkle})`;
        ctx.fill();
      });
    };

    const drawMeteor = (meteor: Meteor) => {
      if (!meteor.active) return;

      const angle = Math.PI / 4; // 45 degrees
      const tailEndX = meteor.x + Math.cos(angle) * meteor.tailLength;
      const tailEndY = meteor.y - Math.sin(angle) * meteor.tailLength;

      // Glowing tail - more subtle
      const gradient = ctx.createLinearGradient(meteor.x, meteor.y, tailEndX, tailEndY);
      gradient.addColorStop(0, `hsla(200, 100%, 90%, ${meteor.opacity * 0.9})`);
      gradient.addColorStop(0.4, `hsla(200, 80%, 80%, ${meteor.opacity * 0.4})`);
      gradient.addColorStop(1, 'hsla(200, 60%, 70%, 0)');

      ctx.beginPath();
      ctx.moveTo(meteor.x, meteor.y);
      ctx.lineTo(tailEndX, tailEndY);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = meteor.size * 0.6;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Glowing head - smaller glow
      const headGlow = ctx.createRadialGradient(
        meteor.x, meteor.y, 0,
        meteor.x, meteor.y, meteor.size * 2.5
      );
      headGlow.addColorStop(0, `hsla(200, 100%, 100%, ${meteor.opacity})`);
      headGlow.addColorStop(0.5, `hsla(200, 100%, 90%, ${meteor.opacity * 0.4})`);
      headGlow.addColorStop(1, 'hsla(200, 100%, 80%, 0)');

      ctx.beginPath();
      ctx.arc(meteor.x, meteor.y, meteor.size * 2.5, 0, Math.PI * 2);
      ctx.fillStyle = headGlow;
      ctx.fill();

      // Bright core
      ctx.beginPath();
      ctx.arc(meteor.x, meteor.y, meteor.size * 0.8, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(0, 0%, 100%, ${meteor.opacity})`;
      ctx.fill();
    };

    const updateMeteors = () => {
      meteorsRef.current.forEach(meteor => {
        if (!meteor.active) return;

        // Move diagonally down-left - slower movement
        meteor.x -= meteor.speed * 0.7;
        meteor.y += meteor.speed * 0.7;

        // Fade out near edges
        if (meteor.x < -100 || meteor.y > canvas.height + 100) {
          meteor.active = false;
        }
      });

      // Remove inactive meteors
      meteorsRef.current = meteorsRef.current.filter(m => m.active);
    };

    const spawnMeteor = (time: number) => {
      if (prefersReducedMotion) return;
      
      const interval = getMeteorSpawnInterval();
      const spawnInterval = Math.random() * (interval.max - interval.min) + interval.min;
      
      if (time - lastMeteorTime.current > spawnInterval && meteorsRef.current.length < 3) {
        meteorsRef.current.push(createMeteor());
        lastMeteorTime.current = time;
      }
    };

    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      drawMoonGlow();
      drawStars(time);
      
      if (!prefersReducedMotion) {
        spawnMeteor(time);
        updateMeteors();
        meteorsRef.current.forEach(drawMeteor);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [resolvedTheme, prefersReducedMotion]);

  if (resolvedTheme !== 'dark') return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
      style={{ willChange: 'transform' }}
    />
  );
};

export default NightSkyBackground;
