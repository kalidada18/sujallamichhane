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
  angle: number; // Random angle for direction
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
      if (width < 640) return 60; // Mobile - more stars now
      if (width < 1024) return 90; // Tablet
      return 120; // Desktop - lots of stars
    };

    const getMeteorSpawnInterval = () => {
      const width = window.innerWidth;
      if (width < 640) return { min: 6000, max: 12000 }; // Mobile
      return { min: 4000, max: 8000 }; // Desktop/Tablet
    };

    const initStars = () => {
      const starCount = getStarCount();
      starsRef.current = [];
      
      for (let i = 0; i < starCount; i++) {
        starsRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.5 + 0.3,
          opacity: Math.random() * 0.6 + 0.3,
          twinkleSpeed: Math.random() * 0.008 + 0.002, // Faster twinkling for more visible blinking
          twinklePhase: Math.random() * Math.PI * 2
        });
      }
    };

    const createMeteor = (): Meteor => {
      // Random starting position from edges
      const startSide = Math.random();
      let x, y;
      
      if (startSide < 0.4) {
        // Start from top
        x = Math.random() * canvas.width;
        y = -20;
      } else if (startSide < 0.8) {
        // Start from right
        x = canvas.width + 20;
        y = Math.random() * canvas.height * 0.5;
      } else {
        // Start from top-right corner area
        x = canvas.width * 0.5 + Math.random() * canvas.width * 0.5;
        y = -20;
      }

      // Random angle between 200-250 degrees (falling down-left with variation)
      const angleVariation = Math.random() * 50 + 200;
      const angleRad = (angleVariation * Math.PI) / 180;

      return {
        x,
        y,
        speed: Math.random() * 2 + 1.5, // Slow realistic speed
        size: Math.random() * 2.5 + 1.5,
        tailLength: Math.random() * 60 + 50,
        opacity: 1,
        angle: angleRad,
        active: true
      };
    };

    const drawHalfMoon = () => {
      const moonX = canvas.width - 60;
      const moonY = 50;
      const moonRadius = 25;

      // Outer glow
      const outerGlow = ctx.createRadialGradient(moonX, moonY, 0, moonX, moonY, moonRadius * 4);
      outerGlow.addColorStop(0, 'hsla(45, 30%, 90%, 0.15)');
      outerGlow.addColorStop(0.3, 'hsla(45, 25%, 85%, 0.08)');
      outerGlow.addColorStop(1, 'hsla(45, 20%, 80%, 0)');
      
      ctx.fillStyle = outerGlow;
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonRadius * 4, 0, Math.PI * 2);
      ctx.fill();

      // Crescent moon shape
      ctx.save();
      ctx.beginPath();
      
      // Main moon circle
      ctx.arc(moonX, moonY, moonRadius, 0, Math.PI * 2);
      
      // Cut out the shadow part to create crescent
      ctx.arc(moonX - moonRadius * 0.6, moonY, moonRadius * 0.9, 0, Math.PI * 2, true);
      
      // Moon gradient
      const moonGradient = ctx.createRadialGradient(
        moonX - moonRadius * 0.3, moonY - moonRadius * 0.3, 0,
        moonX, moonY, moonRadius
      );
      moonGradient.addColorStop(0, 'hsla(45, 20%, 95%, 0.95)');
      moonGradient.addColorStop(0.5, 'hsla(45, 15%, 90%, 0.85)');
      moonGradient.addColorStop(1, 'hsla(45, 10%, 80%, 0.7)');
      
      ctx.fillStyle = moonGradient;
      ctx.fill();
      ctx.restore();

      // Subtle moon surface texture
      ctx.globalAlpha = 0.1;
      for (let i = 0; i < 3; i++) {
        const craterX = moonX - moonRadius * 0.2 + Math.random() * moonRadius * 0.5;
        const craterY = moonY - moonRadius * 0.3 + Math.random() * moonRadius * 0.6;
        const craterSize = Math.random() * 3 + 1;
        
        ctx.beginPath();
        ctx.arc(craterX, craterY, craterSize, 0, Math.PI * 2);
        ctx.fillStyle = 'hsla(45, 10%, 70%, 0.5)';
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const drawStars = (time: number) => {
      starsRef.current.forEach(star => {
        // More pronounced twinkling effect
        const twinkle = prefersReducedMotion 
          ? star.opacity 
          : Math.sin(time * star.twinkleSpeed + star.twinklePhase) * 0.4 + 0.6;
        
        const currentOpacity = star.opacity * twinkle;
        
        // Add subtle glow to brighter stars
        if (star.size > 1 && currentOpacity > 0.5) {
          const glowGradient = ctx.createRadialGradient(
            star.x, star.y, 0,
            star.x, star.y, star.size * 3
          );
          glowGradient.addColorStop(0, `hsla(210, 50%, 95%, ${currentOpacity * 0.3})`);
          glowGradient.addColorStop(1, 'hsla(210, 50%, 95%, 0)');
          
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size * 3, 0, Math.PI * 2);
          ctx.fillStyle = glowGradient;
          ctx.fill();
        }
        
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(210, 30%, 95%, ${currentOpacity})`;
        ctx.fill();
      });
    };

    const drawMeteor = (meteor: Meteor) => {
      if (!meteor.active) return;

      // Calculate tail end based on angle
      const tailEndX = meteor.x - Math.cos(meteor.angle) * meteor.tailLength;
      const tailEndY = meteor.y - Math.sin(meteor.angle) * meteor.tailLength;

      // Glowing tail
      const gradient = ctx.createLinearGradient(meteor.x, meteor.y, tailEndX, tailEndY);
      gradient.addColorStop(0, `hsla(200, 100%, 95%, ${meteor.opacity * 0.95})`);
      gradient.addColorStop(0.3, `hsla(200, 90%, 85%, ${meteor.opacity * 0.5})`);
      gradient.addColorStop(0.7, `hsla(200, 70%, 75%, ${meteor.opacity * 0.2})`);
      gradient.addColorStop(1, 'hsla(200, 60%, 70%, 0)');

      ctx.beginPath();
      ctx.moveTo(meteor.x, meteor.y);
      ctx.lineTo(tailEndX, tailEndY);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = meteor.size * 0.7;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Glowing head
      const headGlow = ctx.createRadialGradient(
        meteor.x, meteor.y, 0,
        meteor.x, meteor.y, meteor.size * 3
      );
      headGlow.addColorStop(0, `hsla(180, 100%, 100%, ${meteor.opacity})`);
      headGlow.addColorStop(0.4, `hsla(200, 100%, 90%, ${meteor.opacity * 0.5})`);
      headGlow.addColorStop(1, 'hsla(200, 100%, 80%, 0)');

      ctx.beginPath();
      ctx.arc(meteor.x, meteor.y, meteor.size * 3, 0, Math.PI * 2);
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

        // Move based on random angle
        meteor.x += Math.cos(meteor.angle) * meteor.speed;
        meteor.y += Math.sin(meteor.angle) * meteor.speed;

        // Fade out near edges
        if (meteor.x < -100 || meteor.x > canvas.width + 100 || 
            meteor.y < -100 || meteor.y > canvas.height + 100) {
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
      
      if (time - lastMeteorTime.current > spawnInterval && meteorsRef.current.length < 4) {
        meteorsRef.current.push(createMeteor());
        lastMeteorTime.current = time;
      }
    };

    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      drawHalfMoon();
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
