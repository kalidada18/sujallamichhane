import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkle, ChevronDown, Shield, Lock, Terminal } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect, useCallback, useRef } from "react";
import { MagneticLink, Magnetic } from "./ui/magnetic";

export const Hero = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const sectionRef = useRef<HTMLElement>(null);

  // Parallax scroll setup
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  // Parallax transforms for different layers
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const orbY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const orbScale = useTransform(scrollYProgress, [0, 1], [1, 1.3]);
  const orbOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.2, 0.15, 0]);
  const floatingIconsY = useTransform(scrollYProgress, [0, 1], ["0%", "80%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.4, 0.8], [1, 0.8, 0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  const scrollToWork = useCallback(() => {
    document.getElementById('my-work')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // Floating icons for visual interest
  const floatingElements = [
    { Icon: Shield, x: -200, y: -100, delay: 0, parallaxSpeed: 0.8 },
    { Icon: Lock, x: 220, y: -80, delay: 0.5, parallaxSpeed: 1.2 },
    { Icon: Terminal, x: -180, y: 80, delay: 1, parallaxSpeed: 0.6 },
  ];

  return (
    <section 
      ref={sectionRef}
      className="min-h-[100svh] relative overflow-hidden flex items-center justify-center px-4 sm:px-6 py-16 sm:py-20"
      aria-label="Hero section - Sujal Lamichhane, Cybersecurity Expert"
    >
      {/* Parallax background layer */}
      <motion.div 
        className="absolute inset-0 dotted-grid-bg"
        style={{ y: backgroundY }}
      />
      
      {/* Parallax gradient orb */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl will-change-transform"
        style={{
          background: 'radial-gradient(circle, hsl(var(--accent)) 0%, transparent 70%)',
          y: orbY,
          scale: orbScale,
          opacity: orbOpacity
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Secondary parallax orbs for depth */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full blur-[100px] will-change-transform"
        style={{
          background: 'radial-gradient(circle, hsl(var(--primary) / 0.15) 0%, transparent 70%)',
          y: useTransform(scrollYProgress, [0, 1], ["0%", "40%"]),
          opacity: useTransform(scrollYProgress, [0, 0.6, 1], [0.15, 0.1, 0])
        }}
      />
      <motion.div
        className="absolute bottom-1/3 right-1/4 w-[350px] h-[350px] rounded-full blur-[80px] will-change-transform"
        style={{
          background: 'radial-gradient(circle, hsl(var(--accent) / 0.1) 0%, transparent 70%)',
          y: useTransform(scrollYProgress, [0, 1], ["0%", "60%"]),
          opacity: useTransform(scrollYProgress, [0, 0.6, 1], [0.12, 0.08, 0])
        }}
      />

      {/* Floating security icons with parallax */}
      <motion.div 
        className="absolute inset-0 pointer-events-none hidden lg:block"
        style={{ y: floatingIconsY }}
      >
        {floatingElements.map(({ Icon, x, y, delay, parallaxSpeed }, index) => (
          <motion.div
            key={index}
            className="absolute top-1/2 left-1/2 text-primary/10"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.05, 0.15, 0.05],
              x: [x * 0.9, x, x * 0.9],
              y: [y * 0.9, y, y * 0.9],
            }}
            transition={{
              duration: 8,
              delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{
              y: useTransform(scrollYProgress, [0, 1], [0, 100 * parallaxSpeed])
            }}
          >
            <Icon className="h-12 w-12" />
          </motion.div>
        ))}
      </motion.div>

      {/* Left floating text - Hidden on mobile for performance */}
      <motion.div
        className="hidden lg:flex absolute left-6 xl:left-8 top-1/2 -translate-y-1/2 items-center gap-2 text-muted-foreground"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
      >
        <Sparkle className="h-4 w-4 rotate-90" aria-hidden="true" />
        <span className="text-sm tracking-wider">Securing through Skills & Passion</span>
      </motion.div>

      {/* Right floating clock - Hidden on mobile for performance */}
      <motion.div
        className="hidden lg:block absolute right-6 xl:right-8 top-1/2 -translate-y-1/2 text-muted-foreground"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
      >
        <time className="text-sm font-mono tracking-wider" dateTime={currentTime.toISOString()}>
          {formatTime(currentTime)}
        </time>
      </motion.div>

      <motion.div 
        className="container mx-auto relative z-10 text-center pt-16 sm:pt-20 md:pt-24 max-w-4xl px-2"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        {/* Status Badge with enhanced styling */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center mb-8 sm:mb-10"
        >
          <div className="relative inline-flex items-center gap-2.5 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full border border-border bg-card/80 backdrop-blur-md shadow-lg shadow-black/[0.03]">
            {/* Pulsing ring */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ border: '1px solid hsl(var(--success) / 0.4)' }}
              animate={{
                scale: [1, 1.08, 1],
                opacity: [0.6, 0, 0.6]
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeOut"
              }}
            />
            <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: 'hsl(var(--success))' }}></span>
              <span className="relative inline-flex rounded-full h-full w-full" style={{ backgroundColor: 'hsl(var(--success))' }}></span>
            </span>
            <span className="text-sm sm:text-base text-foreground font-medium">Open to Opportunities</span>
          </div>
        </motion.div>

        {/* Main Heading with enhanced gradient effect */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="heading-xl mb-5 sm:mb-7"
        >
          <span className="text-foreground">Hi, I'm </span>
          <span className="relative inline-block">
            <span className="text-foreground">Sujal Lamichhane</span>
            <motion.span
              className="absolute -bottom-1.5 sm:-bottom-2 left-0 right-0 h-1 sm:h-1.5 rounded-full"
              style={{ background: 'linear-gradient(90deg, hsl(var(--accent)), hsl(var(--gradient-mid)), hsl(var(--gradient-end)))' }}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
            />
          </span>
        </motion.h1>

        {/* Subtitle with SEO keywords - Enhanced */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto mb-6 sm:mb-8 px-1 sm:px-4 leading-relaxed"
        >
          <a 
            href="https://aspen.eccouncil.org/VerifyBadge?type=certification&a=nEI28zcR8yxjDlK2RqEz5EIz5r8U3WnN37dtOUzwguU=" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="font-semibold transition-all duration-300 hover:opacity-80"
            style={{ color: 'hsl(var(--destructive))' }}
          >
            Certified Ethical Hacker
          </a>
          <span className="hidden sm:inline mx-2 text-border">|</span>
          <span className="block sm:inline mt-2 sm:mt-0">Offensive Security • Defensive Security • Network Security</span>
        </motion.p>


        {/* CTA Button with glow effect and magnetic */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="relative inline-block"
        >
          <motion.div
            className="absolute inset-0 rounded-full blur-xl opacity-30"
            style={{ background: 'hsl(var(--accent))' }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <MagneticLink strength={0.4} innerStrength={0.15}>
            <Link
              to="/contact"
              className="btn-primary hover:gap-4 group relative"
            >
              Let's Connect
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </MagneticLink>
        </motion.div>

        {/* Explore My Work with magnetic */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-12 sm:mt-16 flex flex-col items-center gap-3"
        >
          <span className="text-muted-foreground text-sm sm:text-base">Explore my work</span>
          <Magnetic strength={0.5}>
            <motion.button
              onClick={scrollToWork}
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="touch-target rounded-full bg-primary flex items-center justify-center hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
              aria-label="Scroll to view my work"
            >
              <ChevronDown className="h-5 w-5 sm:h-6 sm:w-6 text-primary-foreground" aria-hidden="true" />
            </motion.button>
          </Magnetic>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
