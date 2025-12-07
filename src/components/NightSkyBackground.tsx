import { useEffect, useRef, useState } from 'react';
import { useTheme } from './ThemeProvider';

interface Star {
  x: number;
  y: number;
  z: number; // Depth for 3D effect
  baseSize: number;
  opacity: number;
  twinkleSpeed: number;
  twinklePhase: number;
  twinkleIntensity: number;
  color: { h: number; s: number; l: number };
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

interface MoonCrater {
  x: number;
  y: number;
  radius: number;
  depth: number;
}

const NightSkyBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const starsRef = useRef<Star[]>([]);
  const meteorsRef = useRef<Meteor[]>([]);
  const moonCratersRef = useRef<MoonCrater[]>([]);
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

    // Initialize moon craters once
    const initMoonCraters = () => {
      moonCratersRef.current = [];
      for (let i = 0; i < 8; i++) {
        moonCratersRef.current.push({
          x: (Math.random() - 0.5) * 24,
          y: (Math.random() - 0.5) * 24,
          radius: Math.random() * 4 + 2,
          depth: Math.random() * 0.3 + 0.1
        });
      }
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
      if (moonCratersRef.current.length === 0) {
        initMoonCraters();
      }
    };

    const getStarCount = () => {
      const width = window.innerWidth;
      if (width < 640) return 60; // Mobile - more stars
      if (width < 1024) return 100; // Tablet
      return 150; // Desktop - many stars
    };

    const getMeteorSpawnInterval = () => {
      const width = window.innerWidth;
      if (width < 640) return { min: 8000, max: 15000 };
      return { min: 5000, max: 10000 };
    };

    const initStars = () => {
      const starCount = getStarCount();
      starsRef.current = [];
      
      for (let i = 0; i < starCount; i++) {
        // Varied star colors (white, blue-white, yellow-white)
        const colorType = Math.random();
        let color: { h: number; s: number; l: number };
        if (colorType < 0.6) {
          // White stars
          color = { h: 210, s: 20, l: 95 };
        } else if (colorType < 0.85) {
          // Blue-white stars
          color = { h: 220, s: 60, l: 90 };
        } else {
          // Warm yellow-white stars
          color = { h: 45, s: 40, l: 92 };
        }

        // Depth creates 3D parallax effect (0 = far, 1 = close)
        const z = Math.random();
        
        starsRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          z: z,
          baseSize: Math.random() * 1.2 + 0.3,
          opacity: 0.3 + z * 0.5, // Closer stars are brighter
          twinkleSpeed: Math.random() * 0.002 + 0.0005, // Very slow twinkling
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleIntensity: Math.random() * 0.4 + 0.1, // How much they twinkle
          color
        });
      }
      
      // Sort by depth so far stars render first
      starsRef.current.sort((a, b) => a.z - b.z);
    };

    const createMeteor = (): Meteor => {
      const angle = (Math.random() * 30 + 30) * (Math.PI / 180);
      const baseSpeed = Math.random() * 0.8 + 0.4;
      const maxLife = Math.random() * 200 + 150;
      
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

    const drawCrescentMoon = (time: number) => {
      const moonX = canvas.width - 100;
      const moonY = 100;
      const moonRadius = 35;
      
      // Outer glow layers (atmosphere effect)
      for (let i = 4; i >= 0; i--) {
        const glowRadius = moonRadius + 30 + i * 25;
        const gradient = ctx.createRadialGradient(moonX, moonY, moonRadius, moonX, moonY, glowRadius);
        gradient.addColorStop(0, `hsla(45, 30%, 95%, ${0.08 - i * 0.015})`);
        gradient.addColorStop(0.5, `hsla(45, 25%, 85%, ${0.04 - i * 0.008})`);
        gradient.addColorStop(1, 'hsla(45, 20%, 80%, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(moonX, moonY, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Create crescent shape using clipping
      ctx.save();
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonRadius, 0, Math.PI * 2);
      ctx.clip();

      // Moon base with subtle gradient
      const moonGradient = ctx.createRadialGradient(
        moonX - moonRadius * 0.3, moonY - moonRadius * 0.3, 0,
        moonX, moonY, moonRadius
      );
      moonGradient.addColorStop(0, 'hsla(45, 20%, 98%, 0.95)');
      moonGradient.addColorStop(0.5, 'hsla(45, 15%, 92%, 0.9)');
      moonGradient.addColorStop(1, 'hsla(220, 10%, 85%, 0.85)');
      
      ctx.fillStyle = moonGradient;
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonRadius, 0, Math.PI * 2);
      ctx.fill();

      // Draw craters for texture
      moonCratersRef.current.forEach(crater => {
        const craterGradient = ctx.createRadialGradient(
          moonX + crater.x - 1, moonY + crater.y - 1, 0,
          moonX + crater.x, moonY + crater.y, crater.radius
        );
        craterGradient.addColorStop(0, `hsla(220, 10%, 75%, ${crater.depth * 0.6})`);
        craterGradient.addColorStop(0.6, `hsla(220, 10%, 80%, ${crater.depth * 0.3})`);
        craterGradient.addColorStop(1, 'hsla(220, 10%, 85%, 0)');
        
        ctx.fillStyle = craterGradient;
        ctx.beginPath();
        ctx.arc(moonX + crater.x, moonY + crater.y, crater.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Add subtle surface texture with noise-like pattern
      const texturePoints = 15;
      for (let i = 0; i < texturePoints; i++) {
        const tx = moonX + (Math.sin(i * 2.5 + time * 0.00001) * moonRadius * 0.6);
        const ty = moonY + (Math.cos(i * 3.1 + time * 0.00001) * moonRadius * 0.6);
        const tRadius = Math.random() * 2 + 1;
        
        ctx.fillStyle = `hsla(45, 10%, 88%, ${0.15 + Math.sin(i) * 0.05})`;
        ctx.beginPath();
        ctx.arc(tx, ty, tRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Dark shadow for crescent effect
      const shadowOffset = moonRadius * 0.6;
      const shadowGradient = ctx.createRadialGradient(
        moonX + shadowOffset, moonY, 0,
        moonX + shadowOffset, moonY, moonRadius * 1.2
      );
      shadowGradient.addColorStop(0, 'hsla(222, 47%, 6%, 1)');
      shadowGradient.addColorStop(0.7, 'hsla(222, 47%, 6%, 0.98)');
      shadowGradient.addColorStop(1, 'hsla(222, 47%, 6%, 0.3)');
      
      ctx.fillStyle = shadowGradient;
      ctx.beginPath();
      ctx.arc(moonX + shadowOffset, moonY, moonRadius * 1.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Edge glow on the lit crescent
      ctx.save();
      const edgeGlow = ctx.createRadialGradient(
        moonX - moonRadius * 0.4, moonY, moonRadius * 0.8,
        moonX - moonRadius * 0.2, moonY, moonRadius + 8
      );
      edgeGlow.addColorStop(0, 'hsla(45, 30%, 100%, 0)');
      edgeGlow.addColorStop(0.7, 'hsla(45, 40%, 98%, 0.15)');
      edgeGlow.addColorStop(1, 'hsla(45, 30%, 95%, 0)');
      
      ctx.fillStyle = edgeGlow;
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonRadius + 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawStars = (time: number) => {
      starsRef.current.forEach(star => {
        // 3D depth-based size scaling
        const depthScale = 0.5 + star.z * 0.8;
        const size = star.baseSize * depthScale;
        
        // Realistic twinkling with multiple frequencies
        let twinkle = 1;
        if (!prefersReducedMotion) {
          const primaryTwinkle = Math.sin(time * star.twinkleSpeed + star.twinklePhase);
          const secondaryTwinkle = Math.sin(time * star.twinkleSpeed * 1.7 + star.twinklePhase * 0.5);
          twinkle = 1 - star.twinkleIntensity * (primaryTwinkle * 0.6 + secondaryTwinkle * 0.4);
        }
        
        const currentOpacity = star.opacity * twinkle;
        
        // Outer glow for closer/brighter stars
        if (star.z > 0.6 && size > 1) {
          const glowGradient = ctx.createRadialGradient(
            star.x, star.y, 0,
            star.x, star.y, size * 4
          );
          glowGradient.addColorStop(0, `hsla(${star.color.h}, ${star.color.s}%, ${star.color.l}%, ${currentOpacity * 0.4})`);
          glowGradient.addColorStop(0.5, `hsla(${star.color.h}, ${star.color.s}%, ${star.color.l}%, ${currentOpacity * 0.1})`);
          glowGradient.addColorStop(1, `hsla(${star.color.h}, ${star.color.s}%, ${star.color.l}%, 0)`);
          
          ctx.fillStyle = glowGradient;
          ctx.beginPath();
          ctx.arc(star.x, star.y, size * 4, 0, Math.PI * 2);
          ctx.fill();
        }
        
        // Star core with color
        ctx.beginPath();
        ctx.arc(star.x, star.y, size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${star.color.h}, ${star.color.s}%, ${star.color.l}%, ${currentOpacity})`;
        ctx.fill();
        
        // Bright center for larger stars
        if (size > 0.8) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, size * 0.4, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(0, 0%, 100%, ${currentOpacity * 0.8})`;
          ctx.fill();
        }
      });
    };

    const drawMeteor = (meteor: Meteor) => {
      if (!meteor.active || meteor.opacity <= 0) return;

      const tailEndX = meteor.x - Math.cos(meteor.angle) * meteor.tailLength;
      const tailEndY = meteor.y - Math.sin(meteor.angle) * meteor.tailLength;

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

      ctx.beginPath();
      ctx.arc(meteor.x, meteor.y, meteor.size * 0.6, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(0, 0%, 100%, ${meteor.opacity})`;
      ctx.fill();
    };

    const updateMeteors = () => {
      meteorsRef.current.forEach(meteor => {
        if (!meteor.active) return;

        meteor.life++;
        
        const fadeInDuration = 30;
        const fadeOutStart = meteor.maxLife - 60;
        
        if (meteor.life < fadeInDuration) {
          meteor.opacity = meteor.life / fadeInDuration;
        } else if (meteor.life > fadeOutStart) {
          meteor.opacity = Math.max(0, (meteor.maxLife - meteor.life) / 60);
        } else {
          meteor.opacity = 1;
        }

        meteor.x += meteor.speedX;
        meteor.y += meteor.speedY;

        if (meteor.x > canvas.width + 50 || meteor.y > canvas.height + 50 || meteor.life >= meteor.maxLife) {
          meteor.active = false;
        }
      });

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

      drawStars(time);
      drawCrescentMoon(time);
      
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