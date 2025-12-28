
import { motion } from "framer-motion";
import { ArrowRight, Sparkle, ChevronDown, Shield, Lock, Terminal } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";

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

  // Floating icons data
  const floatingIcons = [
    { Icon: Shield, delay: 0, x: "10%", y: "20%" },
    { Icon: Lock, delay: 0.2, x: "85%", y: "25%" },
    { Icon: Terminal, delay: 0.4, x: "15%", y: "70%" },
    { Icon: Sparkle, delay: 0.6, x: "80%", y: "65%" },
  ];

  return (
    <section 
      className="min-h-screen relative overflow-hidden dotted-grid-bg flex items-center justify-center px-4 sm:px-6"
      aria-label="Hero section - Sujal Lamichhane, Cybersecurity Expert"
    >
      {/* Gradient orbs for visual interest */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl" />
      </div>

      {/* Floating security icons */}
      {floatingIcons.map(({ Icon, delay, x, y }, index) => (
        <motion.div
          key={index}
          className="absolute hidden lg:block text-muted-foreground/20"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            y: [0, -10, 0],
          }}
          transition={{ 
            delay: delay + 1,
            duration: 0.5,
            y: {
              duration: 3 + index * 0.5,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
        >
          <Icon className="h-8 w-8 xl:h-10 xl:w-10" />
        </motion.div>
      ))}

      {/* Left floating text */}
      <motion.div
        className="hidden lg:flex absolute left-6 xl:left-8 top-1/2 -translate-y-1/2 items-center gap-2 text-muted-foreground"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
      >
        <Sparkle className="h-4 w-4 rotate-90" aria-hidden="true" />
        <span className="text-sm tracking-wider font-medium">Securing through Skills & Passion</span>
      </motion.div>

      {/* Right floating clock */}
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
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex justify-center mb-6 sm:mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-500/30 bg-green-500/10 backdrop-blur-sm shadow-lg shadow-green-500/5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-full w-full bg-green-500"></span>
            </span>
            <span className="text-xs sm:text-sm text-green-600 dark:text-green-400 font-medium">Open to Opportunities</span>
          </div>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 sm:mb-6 leading-tight"
        >
          Hi, I'm{" "}
          <span className="relative">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 dark:from-blue-400 dark:via-purple-400 dark:to-blue-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-[gradient_3s_linear_infinite]">
              Sujal Lamichhane
            </span>
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4 sm:mb-6 px-2 sm:px-4 leading-relaxed"
        >
          Cybersecurity Enthusiast |{" "}
          <a 
            href="https://aspen.eccouncil.org/VerifyBadge?type=certification&a=nEI28zcR8yxjDlK2RqEz5EIz5r8U3WnN37dtOUzwguU=" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-red-500 dark:text-red-400 font-semibold hover:underline underline-offset-2 transition-all"
          >
            Certified Ethical Hacker
          </a>{" "}
          | Penetration Testing & Security Operations
        </motion.p>

        {/* Personal Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-sm sm:text-base text-muted-foreground mb-8 sm:mb-10 italic max-w-xl mx-auto px-6 py-4 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50"
        >
          <span className="text-purple-500 dark:text-purple-400 text-xl font-serif">"</span>
          <span className="mx-1">I speak once, I stand by it always—my word is my identity.</span>
          <span className="text-purple-500 dark:text-purple-400 text-xl font-serif">"</span>
        </motion.blockquote>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/contact"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-foreground text-background font-semibold text-base sm:text-lg shadow-xl shadow-foreground/10 hover:shadow-2xl hover:shadow-foreground/20 hover:scale-105 transition-all duration-300"
          >
            Let's Connect
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          
          <Link
            to="/projects"
            className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border-2 border-border text-foreground font-medium hover:bg-muted hover:border-foreground/20 transition-all duration-300"
          >
            View Projects
            <Shield className="h-4 w-4" aria-hidden="true" />
          </Link>
        </motion.div>

        {/* Explore My Work */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 sm:mt-20 flex flex-col items-center gap-3"
        >
          <span className="text-muted-foreground text-sm sm:text-base font-medium">Explore my work</span>
          <motion.button
            onClick={scrollToWork}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-12 h-12 rounded-full bg-card border-2 border-border flex items-center justify-center hover:bg-muted hover:border-foreground/30 transition-all duration-300 shadow-lg"
            aria-label="Scroll to view my work"
          >
            <ChevronDown className="h-5 w-5 text-foreground" aria-hidden="true" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
