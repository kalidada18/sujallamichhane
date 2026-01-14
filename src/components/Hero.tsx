
import { motion } from "framer-motion";
import { ArrowRight, Sparkle, ChevronDown, Shield, Lock, Terminal } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";
import { MagneticLink, Magnetic } from "./ui/magnetic";

export const Hero = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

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
    { Icon: Shield, x: -200, y: -100, delay: 0 },
    { Icon: Lock, x: 220, y: -80, delay: 0.5 },
    { Icon: Terminal, x: -180, y: 80, delay: 1 },
  ];

  return (
    <section 
      className="min-h-screen relative overflow-hidden flex items-center justify-center px-4 sm:px-6"
      aria-label="Hero section - Sujal Lamichhane, Cybersecurity Expert"
    >
      {/* Enhanced background with animated gradient orb */}
      <div className="absolute inset-0 dotted-grid-bg" />
      
      {/* Animated gradient orb */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, hsl(var(--accent)) 0%, transparent 70%)'
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Floating security icons */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block">
        {floatingElements.map(({ Icon, x, y, delay }, index) => (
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
          >
            <Icon className="h-12 w-12" />
          </motion.div>
        ))}
      </div>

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

      <div className="container mx-auto relative z-10 text-center pt-20 sm:pt-24 md:pt-28 max-w-4xl">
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

        {/* Subtitle with SEO keywords */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="paragraph-large text-muted-foreground max-w-2xl mx-auto mb-4 sm:mb-6 px-2 sm:px-4"
        >
          <a href="https://aspen.eccouncil.org/VerifyBadge?type=certification&a=nEI28zcR8yxjDlK2RqEz5EIz5r8U3WnN37dtOUzwguU=" target="_blank" rel="noopener noreferrer" className="text-red-500 font-semibold hover:underline transition-all">Certified Ethical Hacker</a> | Offensive Security | Defensive Security | Network Security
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
      </div>
    </section>
  );
};

export default Hero;
