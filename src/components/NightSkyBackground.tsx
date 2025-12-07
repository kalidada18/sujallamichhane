import { useEffect, useRef, useState } from 'react';
import { useTheme } from './ThemeProvider';

interface Star {
  x: number;
  y: number;
  z: number;
  baseSize: number;
  opacity: number;
  twinkleSpeed: number;
  twinklePhase: number;
  twinkleIntensity: number;
  color: { h: number; s: number; l: number };
}

interface Meteor {
  id: number;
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

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: { h: number; s: number; l: number };
  decay: number;
}

interface Explosion {
  x: number;
  y: number;
  particles: Particle[];
  life: number;
  maxLife: number;
  phase: number;
  flashRadius: number;
  active: boolean;
}

interface Nebula {
  x: number;
  y: number;
  radius: number;
  color1: { h: number; s: number; l: number };
  color2: { h: number; s: number; l: number };
  rotation: number;
  opacity: number;
}

let meteorIdCounter = 0;

const NightSkyBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const starsRef = useRef<Star[]>([]);
  const meteorsRef = useRef<Meteor[]>([]);
  const explosionsRef = useRef<Explosion[]>([]);
  const nebulaeRef = useRef<Nebula[]>([]);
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
      initNebulae();
    };

    const initNebulae = () => {
      nebulaeRef.current = [];
      const nebulaCount = window.innerWidth < 640 ? 2 : 4;
      
      for (let i = 0; i < nebulaCount; i++) {
        const colorType = Math.random();
        let color1: { h: number; s: number; l: number };
        let color2: { h: number; s: number; l: number };
        
        if (colorType < 0.5) {
          // Purple-blue nebula
          color1 = { h: 260, s: 70, l: 30 };
          color2 = { h: 220, s: 60, l: 25 };
        } else {
          // Cyan-purple nebula
          color1 = { h: 195, s: 80, l: 25 };
          color2 = { h: 280, s: 60, l: 20 };
        }
        
        nebulaeRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height * 0.7,
          radius: Math.random() * 200 + 150,
          color1,
          color2,
          rotation: Math.random() * Math.PI * 2,
          opacity: Math.random() * 0.08 + 0.04
        });
      }
    };

    const getStarCount = () => {
      const width = window.innerWidth;
      if (width < 640) return 80;
      if (width < 1024) return 120;
      return 180;
    };

    const getMeteorSpawnInterval = () => {
      const width = window.innerWidth;
      if (width < 640) return { min: 4000, max: 8000 };
      return { min: 2000, max: 5000 };
    };

    const initStars = () => {
      const starCount = getStarCount();
      starsRef.current = [];
      
      for (let i = 0; i < starCount; i++) {
        const colorType = Math.random();
        let color: { h: number; s: number; l: number };
        if (colorType < 0.6) {
          color = { h: 210, s: 20, l: 95 };
        } else if (colorType < 0.85) {
          color = { h: 220, s: 60, l: 90 };
        } else {
          color = { h: 45, s: 40, l: 92 };
        }

        const z = Math.random();
        
        starsRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          z: z,
          baseSize: Math.random() * 1.2 + 0.3,
          opacity: 0.3 + z * 0.5,
          twinkleSpeed: Math.random() * 0.006 + 0.002, // Faster twinkling
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleIntensity: Math.random() * 0.5 + 0.3, // More intense twinkling
          color
        });
      }
      
      starsRef.current.sort((a, b) => a.z - b.z);
    };

    const createMeteor = (): Meteor => {
      const edge = Math.floor(Math.random() * 4); // 0: top, 1: right, 2: bottom, 3: left
      let x: number, y: number, targetX: number, targetY: number;
      
      // Spawn from random edge
      switch (edge) {
        case 0: // Top
          x = Math.random() * canvas.width;
          y = -20;
          targetX = canvas.width * 0.2 + Math.random() * canvas.width * 0.6;
          targetY = canvas.height * 0.3 + Math.random() * canvas.height * 0.5;
          break;
        case 1: // Right
          x = canvas.width + 20;
          y = Math.random() * canvas.height * 0.5;
          targetX = Math.random() * canvas.width * 0.6;
          targetY = canvas.height * 0.3 + Math.random() * canvas.height * 0.5;
          break;
        case 2: // Bottom
          x = Math.random() * canvas.width;
          y = canvas.height + 20;
          targetX = canvas.width * 0.2 + Math.random() * canvas.width * 0.6;
          targetY = Math.random() * canvas.height * 0.5;
          break;
        default: // Left
          x = -20;
          y = Math.random() * canvas.height * 0.5;
          targetX = canvas.width * 0.4 + Math.random() * canvas.width * 0.6;
          targetY = canvas.height * 0.3 + Math.random() * canvas.height * 0.5;
          break;
      }
      
      const dx = targetX - x;
      const dy = targetY - y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const angle = Math.atan2(dy, dx);
      
      const baseSpeed = Math.random() * 1.5 + 1;
      const maxLife = Math.min(distance / baseSpeed, 300);
      
      return {
        id: meteorIdCounter++,
        x,
        y,
        speedX: Math.cos(angle) * baseSpeed,
        speedY: Math.sin(angle) * baseSpeed,
        size: Math.random() * 2 + 1.5,
        tailLength: Math.random() * 100 + 80,
        opacity: 0,
        active: true,
        angle: angle,
        life: 0,
        maxLife: maxLife
      };
    };

    const createExplosion = (x: number, y: number): Explosion => {
      const particles: Particle[] = [];
      const particleCount = 40;
      
      for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 / particleCount) * i + Math.random() * 0.5;
        const speed = Math.random() * 3 + 1;
        const colorPhase = Math.random();
        
        let color: { h: number; s: number; l: number };
        if (colorPhase < 0.3) {
          color = { h: 0, s: 0, l: 100 }; // White
        } else if (colorPhase < 0.6) {
          color = { h: 35, s: 100, l: 60 }; // Orange
        } else {
          color = { h: 10, s: 100, l: 50 }; // Red
        }
        
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 3 + 1,
          life: 0,
          maxLife: Math.random() * 150 + 100,
          color,
          decay: Math.random() * 0.02 + 0.01
        });
      }
      
      return {
        x,
        y,
        particles,
        life: 0,
        maxLife: 280, // ~4.7 seconds at 60fps
        phase: 0,
        flashRadius: 0,
        active: true
      };
    };

    const checkCollisions = () => {
      const activeMeteors = meteorsRef.current.filter(m => m.active && m.opacity > 0.5);
      
      for (let i = 0; i < activeMeteors.length; i++) {
        for (let j = i + 1; j < activeMeteors.length; j++) {
          const m1 = activeMeteors[i];
          const m2 = activeMeteors[j];
          
          const dx = m1.x - m2.x;
          const dy = m1.y - m2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const minDistance = (m1.size + m2.size) * 8;
          
          if (distance < minDistance) {
            // Collision detected!
            const collisionX = (m1.x + m2.x) / 2;
            const collisionY = (m1.y + m2.y) / 2;
            
            m1.active = false;
            m2.active = false;
            
            if (explosionsRef.current.length < 2) {
              explosionsRef.current.push(createExplosion(collisionX, collisionY));
            }
          }
        }
      }
    };

    const drawExplosion = (explosion: Explosion) => {
      if (!explosion.active) return;
      
      const progress = explosion.life / explosion.maxLife;
      
      // Phase 1: Bright flash (0-20%)
      if (progress < 0.2) {
        const flashProgress = progress / 0.2;
        const flashRadius = flashProgress * 60;
        const flashOpacity = 1 - flashProgress * 0.5;
        
        const flashGradient = ctx.createRadialGradient(
          explosion.x, explosion.y, 0,
          explosion.x, explosion.y, flashRadius
        );
        flashGradient.addColorStop(0, `hsla(0, 0%, 100%, ${flashOpacity})`);
        flashGradient.addColorStop(0.3, `hsla(45, 100%, 80%, ${flashOpacity * 0.8})`);
        flashGradient.addColorStop(0.6, `hsla(30, 100%, 60%, ${flashOpacity * 0.4})`);
        flashGradient.addColorStop(1, 'hsla(10, 100%, 50%, 0)');
        
        ctx.fillStyle = flashGradient;
        ctx.beginPath();
        ctx.arc(explosion.x, explosion.y, flashRadius, 0, Math.PI * 2);
        ctx.fill();
      }
      
      // Phase 2 & 3: Particles
      explosion.particles.forEach(particle => {
        if (particle.life >= particle.maxLife) return;
        
        const particleProgress = particle.life / particle.maxLife;
        const opacity = 1 - particleProgress;
        const size = particle.size * (1 - particleProgress * 0.5);
        
        // Particle glow
        const glowGradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, size * 3
        );
        glowGradient.addColorStop(0, `hsla(${particle.color.h}, ${particle.color.s}%, ${particle.color.l}%, ${opacity})`);
        glowGradient.addColorStop(0.5, `hsla(${particle.color.h}, ${particle.color.s}%, ${particle.color.l}%, ${opacity * 0.3})`);
        glowGradient.addColorStop(1, `hsla(${particle.color.h}, ${particle.color.s}%, ${particle.color.l}%, 0)`);
        
        ctx.fillStyle = glowGradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, size * 3, 0, Math.PI * 2);
        ctx.fill();
        
        // Particle core
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${particle.color.h}, ${particle.color.s}%, ${particle.color.l}%, ${opacity})`;
        ctx.fill();
      });
      
      // Central ember glow (fades over time)
      if (progress > 0.1 && progress < 0.8) {
        const emberProgress = (progress - 0.1) / 0.7;
        const emberRadius = 20 + emberProgress * 30;
        const emberOpacity = (1 - emberProgress) * 0.4;
        
        const emberGradient = ctx.createRadialGradient(
          explosion.x, explosion.y, 0,
          explosion.x, explosion.y, emberRadius
        );
        emberGradient.addColorStop(0, `hsla(25, 100%, 60%, ${emberOpacity})`);
        emberGradient.addColorStop(0.5, `hsla(15, 100%, 40%, ${emberOpacity * 0.5})`);
        emberGradient.addColorStop(1, 'hsla(10, 100%, 30%, 0)');
        
        ctx.fillStyle = emberGradient;
        ctx.beginPath();
        ctx.arc(explosion.x, explosion.y, emberRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const updateExplosions = () => {
      explosionsRef.current.forEach(explosion => {
        if (!explosion.active) return;
        
        explosion.life++;
        
        // Update particles
        explosion.particles.forEach(particle => {
          particle.life++;
          particle.x += particle.vx;
          particle.y += particle.vy;
          
          // Slow down and add gravity
          particle.vx *= 0.98;
          particle.vy *= 0.98;
          particle.vy += 0.02; // Slight gravity
        });
        
        if (explosion.life >= explosion.maxLife) {
          explosion.active = false;
        }
      });
      
      explosionsRef.current = explosionsRef.current.filter(e => e.active);
    };

    const drawStars = (time: number) => {
      starsRef.current.forEach(star => {
        const depthScale = 0.5 + star.z * 0.8;
        const size = star.baseSize * depthScale;
        
        let twinkle = 1;
        if (!prefersReducedMotion) {
          const primaryTwinkle = Math.sin(time * star.twinkleSpeed + star.twinklePhase);
          const secondaryTwinkle = Math.sin(time * star.twinkleSpeed * 2.3 + star.twinklePhase * 0.7);
          const tertiaryTwinkle = Math.sin(time * star.twinkleSpeed * 0.5 + star.twinklePhase * 1.3);
          twinkle = 1 - star.twinkleIntensity * (primaryTwinkle * 0.5 + secondaryTwinkle * 0.3 + tertiaryTwinkle * 0.2);
          
          // Occasional bright flash
          if (Math.sin(time * 0.0003 + star.twinklePhase * 10) > 0.98) {
            twinkle = 1.5;
          }
        }
        
        const currentOpacity = Math.min(1, star.opacity * twinkle);
        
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
        
        ctx.beginPath();
        ctx.arc(star.x, star.y, size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${star.color.h}, ${star.color.s}%, ${star.color.l}%, ${currentOpacity})`;
        ctx.fill();
        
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

        if (
          meteor.x < -100 || meteor.x > canvas.width + 100 ||
          meteor.y < -100 || meteor.y > canvas.height + 100 ||
          meteor.life >= meteor.maxLife
        ) {
          meteor.active = false;
        }
      });

      meteorsRef.current = meteorsRef.current.filter(m => m.active);
    };

    const spawnMeteor = (time: number) => {
      if (prefersReducedMotion) return;
      
      const interval = getMeteorSpawnInterval();
      const spawnInterval = Math.random() * (interval.max - interval.min) + interval.min;
      
      // Allow more meteors for collisions
      if (time - lastMeteorTime.current > spawnInterval && meteorsRef.current.length < 5) {
        meteorsRef.current.push(createMeteor());
        lastMeteorTime.current = time;
      }
    };

    const drawNebulae = (time: number) => {
      nebulaeRef.current.forEach(nebula => {
        const pulseOpacity = nebula.opacity * (0.85 + 0.15 * Math.sin(time * 0.0002 + nebula.rotation));
        
        // Create multiple layers for depth
        for (let layer = 0; layer < 3; layer++) {
          const layerRadius = nebula.radius * (1 - layer * 0.25);
          const layerOpacity = pulseOpacity * (1 - layer * 0.3);
          
          const gradient = ctx.createRadialGradient(
            nebula.x, nebula.y, 0,
            nebula.x, nebula.y, layerRadius
          );
          
          gradient.addColorStop(0, `hsla(${nebula.color1.h}, ${nebula.color1.s}%, ${nebula.color1.l}%, ${layerOpacity * 0.8})`);
          gradient.addColorStop(0.4, `hsla(${nebula.color2.h}, ${nebula.color2.s}%, ${nebula.color2.l}%, ${layerOpacity * 0.5})`);
          gradient.addColorStop(0.7, `hsla(${nebula.color1.h + 20}, ${nebula.color1.s - 10}%, ${nebula.color1.l - 5}%, ${layerOpacity * 0.2})`);
          gradient.addColorStop(1, 'hsla(260, 50%, 20%, 0)');
          
          ctx.save();
          ctx.translate(nebula.x, nebula.y);
          ctx.rotate(nebula.rotation + time * 0.00001 * (layer + 1));
          ctx.scale(1.3, 0.8);
          ctx.translate(-nebula.x, -nebula.y);
          
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(nebula.x, nebula.y, layerRadius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });
    };

    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw nebulae first (behind everything)
      drawNebulae(time);
      
      drawStars(time);
      
      if (!prefersReducedMotion) {
        spawnMeteor(time);
        updateMeteors();
        checkCollisions();
        updateExplosions();
        
        meteorsRef.current.forEach(drawMeteor);
        explosionsRef.current.forEach(drawExplosion);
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
