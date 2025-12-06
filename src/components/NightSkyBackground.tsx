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
      if (width < 640) return 30; // Mobile
      if (width < 1024) return 50; // Tablet
      return 80; // Desktop
    };

    const getMeteorSpawnInterval = () => {
      const width = window.innerWidth;
      if (width < 640) return { min: 4000, max: 6000 }; // Mobile - slower
      return { min: 2000, max: 4000 }; // Desktop/Tablet
    };

    const initStars = () => {
      const starCount = getStarCount();
      starsRef.current = [];
      
      for (let i = 0; i < starCount; i++) {
        starsRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.5 + 0.5,
          opacity: Math.random() * 0.5 + 0.3,
          twinkleSpeed: Math.random() * 0.02 + 0.01,
          twinklePhase: Math.random() * Math.PI * 2
        });
      }
    };

    const createMeteor = (): Meteor => {
      const startFromTop = Math.random() > 0.5;
      return {
        x: startFromTop ? Math.random() * canvas.width : canvas.width + 50,
        y: startFromTop ? -50 : Math.random() * canvas.height * 0.5,
        speed: Math.random() * 7 + 8,
        size: Math.random() * 3 + 2,
        tailLength: Math.random() * 70 + 80,
        opacity: 1,
        active: true
      };
    };

    const drawMoonGlow = () => {
      const moonX = canvas.width - 100;
      const moonY = 80;
      const gradient = ctx.createRadialGradient(moonX, moonY, 0, moonX, moonY, 150);
      gradient.addColorStop(0, 'hsla(210, 20%, 90%, 0.15)');
      gradient.addColorStop(0.5, 'hsla(210, 20%, 80%, 0.05)');
      gradient.addColorStop(1, 'hsla(210, 20%, 70%, 0)');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 150, 0, Math.PI * 2);
      ctx.fill();

      // Inner moon
      const innerGradient = ctx.createRadialGradient(moonX, moonY, 0, moonX, moonY, 30);
      innerGradient.addColorStop(0, 'hsla(210, 20%, 95%, 0.3)');
      innerGradient.addColorStop(1, 'hsla(210, 20%, 90%, 0.1)');
      
      ctx.fillStyle = innerGradient;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 30, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawStars = (time: number) => {
      starsRef.current.forEach(star => {
        const twinkle = prefersReducedMotion 
          ? star.opacity 
          : Math.sin(time * star.twinkleSpeed + star.twinklePhase) * 0.3 + 0.7;
        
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

      // Glowing tail
      const gradient = ctx.createLinearGradient(meteor.x, meteor.y, tailEndX, tailEndY);
      gradient.addColorStop(0, `hsla(200, 100%, 90%, ${meteor.opacity})`);
      gradient.addColorStop(0.3, `hsla(200, 80%, 80%, ${meteor.opacity * 0.6})`);
      gradient.addColorStop(1, 'hsla(200, 60%, 70%, 0)');

      ctx.beginPath();
      ctx.moveTo(meteor.x, meteor.y);
      ctx.lineTo(tailEndX, tailEndY);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = meteor.size * 0.8;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Glowing head
      const headGlow = ctx.createRadialGradient(
        meteor.x, meteor.y, 0,
        meteor.x, meteor.y, meteor.size * 3
      );
      headGlow.addColorStop(0, `hsla(200, 100%, 100%, ${meteor.opacity})`);
      headGlow.addColorStop(0.5, `hsla(200, 100%, 90%, ${meteor.opacity * 0.5})`);
      headGlow.addColorStop(1, 'hsla(200, 100%, 80%, 0)');

      ctx.beginPath();
      ctx.arc(meteor.x, meteor.y, meteor.size * 3, 0, Math.PI * 2);
      ctx.fillStyle = headGlow;
      ctx.fill();

      // Bright core
      ctx.beginPath();
      ctx.arc(meteor.x, meteor.y, meteor.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(0, 0%, 100%, ${meteor.opacity})`;
      ctx.fill();
    };

    const updateMeteors = () => {
      meteorsRef.current.forEach(meteor => {
        if (!meteor.active) return;

        // Move diagonally down-left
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
      
      if (time - lastMeteorTime.current > spawnInterval && meteorsRef.current.length < 5) {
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
