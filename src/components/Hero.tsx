import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkle, ChevronDown, Shield, Lock, Terminal, Bug, Wifi, Server } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect, useCallback, useRef } from "react";
import { MagneticLink, Magnetic } from "./ui/magnetic";

const roles = [
  "Certified Ethical Hacker",
  "SOC Analyst",
  "Penetration Tester",
  "Security Researcher"
];

export const Hero = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [roleIndex, setRoleIndex] = useState(0);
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

  // Role rotation effect
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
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

  // Floating icons for visual interest - expanded
  const floatingElements = [
    { Icon: Shield, x: -220, y: -120, delay: 0, parallaxSpeed: 0.8 },
    { Icon: Lock, x: 240, y: -100, delay: 0.5, parallaxSpeed: 1.2 },
    { Icon: Terminal, x: -200, y: 100, delay: 1, parallaxSpeed: 0.6 },
    { Icon: Bug, x: 200, y: 120, delay: 1.5, parallaxSpeed: 0.9 },
    { Icon: Wifi, x: -100, y: -150, delay: 2, parallaxSpeed: 1.0 },
    { Icon: Server, x: 120, y: 160, delay: 2.5, parallaxSpeed: 0.7 },
  ];

  return (
    <section 
      ref={sectionRef}
      className="min-h-screen relative overflow-hidden flex items-center justify-center px-4 sm:px-6"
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
        className="container mx-auto relative z-10 text-center pt-20 sm:pt-24 md:pt-28 max-w-4xl"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        {/* Status Badge with enhanced styling */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6 sm:mb-8"
        >
          <div className="relative inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border border-border bg-card/50 backdrop-blur-sm">
            {/* Pulsing ring */}
            <motion.div
              className="absolute inset-0 rounded-full border border-green-500/30"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.5, 0, 0.5]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut"
              }}
            />
            <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-full w-full bg-green-500"></span>
            </span>
            <span className="text-xs sm:text-sm text-muted-foreground font-medium">Open to Opportunities</span>
          </div>
        </motion.div>

        {/* Main Heading with gradient effect */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="heading-xl mb-4 sm:mb-6"
        >
          <span className="text-foreground">Hi, I'm </span>
          <span className="relative">
            <span className="text-foreground">Sujal Lamichhane</span>
            <motion.span
              className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-accent via-primary to-accent rounded-full"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
            />
          </span>
        </motion.h1>

        {/* Animated Role Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mb-6 sm:mb-8 h-10 sm:h-12 overflow-hidden"
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={roleIndex}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="paragraph-large text-center"
            >
              <span className="text-accent font-semibold">{roles[roleIndex]}</span>
              <span className="text-muted-foreground"> · Offensive & Defensive Security</span>
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Quick Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 sm:gap-8 mb-8 sm:mb-10"
        >
          {[
            { value: "8+", label: "Certifications" },
            { value: "3+", label: "Years Experience" },
            { value: "10+", label: "Projects" }
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + i * 0.1 }}
            >
              <div className="text-2xl sm:text-3xl font-bold text-foreground">{stat.value}</div>
              <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>


        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          {/* Primary CTA */}
          <div className="relative">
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
          </div>

          {/* Secondary CTA */}
          <MagneticLink strength={0.3} innerStrength={0.1}>
            <Link
              to="/projects"
              className="btn-secondary group"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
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
