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
  speedX: number;
  speedY: number;
  size: number;
  tailLength: number;
  opacity: number;
  active: boolean;
  angle: number;
  life: number;
  maxLife: number;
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
      // Random angle between 30-60 degrees for varied falling directions
      const angle = (Math.random() * 30 + 30) * (Math.PI / 180);
      const baseSpeed = Math.random() * 0.8 + 0.4; // Very slow (0.4-1.2 px/frame)
      const maxLife = Math.random() * 200 + 150; // Longer lifespan for slow travel
      
      return {
        x: Math.random() * canvas.width * 0.8 + canvas.width * 0.1,
        y: -20,
        speedX: Math.cos(angle) * baseSpeed,
        speedY: Math.sin(angle) * baseSpeed,
        size: Math.random() * 1.5 + 1,
        tailLength: Math.random() * 80 + 60,
        opacity: 0,
        active: true,
        angle: angle,
        life: 0,
        maxLife: maxLife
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
      if (!meteor.active || meteor.opacity <= 0) return;

      // Calculate tail direction based on movement
      const tailEndX = meteor.x - Math.cos(meteor.angle) * meteor.tailLength;
      const tailEndY = meteor.y - Math.sin(meteor.angle) * meteor.tailLength;

      // Glowing tail with fade
      const gradient = ctx.createLinearGradient(meteor.x, meteor.y, tailEndX, tailEndY);
      gradient.addColorStop(0, `hsla(200, 100%, 95%, ${meteor.opacity * 0.95})`);
      gradient.addColorStop(0.2, `hsla(200, 90%, 85%, ${meteor.opacity * 0.6})`);
      gradient.addColorStop(0.5, `hsla(210, 80%, 75%, ${meteor.opacity * 0.25})`);
      gradient.addColorStop(1, 'hsla(220, 60%, 60%, 0)');

      ctx.beginPath();
      ctx.moveTo(meteor.x, meteor.y);
      ctx.lineTo(tailEndX, tailEndY);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = meteor.size * 0.8;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Subtle outer glow
      const outerGlow = ctx.createRadialGradient(
        meteor.x, meteor.y, 0,
        meteor.x, meteor.y, meteor.size * 4
      );
      outerGlow.addColorStop(0, `hsla(200, 100%, 100%, ${meteor.opacity * 0.6})`);
      outerGlow.addColorStop(0.3, `hsla(200, 100%, 90%, ${meteor.opacity * 0.2})`);
      outerGlow.addColorStop(1, 'hsla(200, 100%, 80%, 0)');

      ctx.beginPath();
      ctx.arc(meteor.x, meteor.y, meteor.size * 4, 0, Math.PI * 2);
      ctx.fillStyle = outerGlow;
      ctx.fill();

      // Bright core
      ctx.beginPath();
      ctx.arc(meteor.x, meteor.y, meteor.size * 0.6, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(0, 0%, 100%, ${meteor.opacity})`;
      ctx.fill();
    };

    const updateMeteors = () => {
      meteorsRef.current.forEach(meteor => {
        if (!meteor.active) return;

        meteor.life++;
        
        // Smooth fade in/out based on life cycle
        const fadeInDuration = 30;
        const fadeOutStart = meteor.maxLife - 60;
        
        if (meteor.life < fadeInDuration) {
          meteor.opacity = meteor.life / fadeInDuration;
        } else if (meteor.life > fadeOutStart) {
          meteor.opacity = Math.max(0, (meteor.maxLife - meteor.life) / 60);
        } else {
          meteor.opacity = 1;
        }

        // Move diagonally - realistic slow fall
        meteor.x += meteor.speedX;
        meteor.y += meteor.speedY;

        // Deactivate when off screen or life ended
        if (meteor.x > canvas.width + 50 || meteor.y > canvas.height + 50 || meteor.life >= meteor.maxLife) {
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
