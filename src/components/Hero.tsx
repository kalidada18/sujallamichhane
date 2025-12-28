
import { motion } from "framer-motion";
import { ArrowRight, Sparkle, ChevronDown } from "lucide-react";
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

  return (
    <section 
      className="min-h-screen relative overflow-hidden dotted-grid-bg flex items-center justify-center px-4 sm:px-6"
      aria-label="Hero section - Sujal Lamichhane, Cybersecurity Expert"
    >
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
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6 sm:mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-border bg-card/50 backdrop-blur-sm">
            <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-full w-full bg-green-500"></span>
            </span>
            <span className="text-xs sm:text-sm text-muted-foreground">Open to Opportunities</span>
          </div>
        </motion.div>

        {/* Main Heading - H1 for SEO */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="heading-xl text-foreground mb-4 sm:mb-6"
        >
          Hi, I'm <span className="text-foreground">Sujal Lamichhane</span>
        </motion.h1>

        {/* Subtitle with SEO keywords */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="paragraph-large text-muted-foreground max-w-2xl mx-auto mb-4 sm:mb-6 px-2 sm:px-4"
        >
          Cybersecurity Enthusiast | <a href="https://aspen.eccouncil.org/VerifyBadge?type=certification&a=nEI28zcR8yxjDlK2RqEz5EIz5r8U3WnN37dtOUzwguU=" target="_blank" rel="noopener noreferrer" className="text-red-500 font-semibold hover:underline transition-all">Certified Ethical Hacker</a> | Penetration Testing & Security Operations
        </motion.p>

        {/* Personal Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-sm sm:text-base text-muted-foreground mb-8 sm:mb-10 italic max-w-xl mx-auto"
        >
          <span className="text-primary text-lg">"</span>
          I speak once, I stand by it always—my word is my identity.
          <span className="text-primary text-lg">"</span>
        </motion.blockquote>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <Link
            to="/contact"
            className="btn-primary hover:gap-4 group"
          >
            Let's Connect
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </motion.div>

        {/* Explore My Work */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-12 sm:mt-16 flex flex-col items-center gap-3"
        >
          <span className="text-muted-foreground text-sm sm:text-base">Explore my work</span>
          <motion.button
            onClick={scrollToWork}
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="touch-target rounded-full bg-primary flex items-center justify-center hover:bg-primary/90 transition-colors"
            aria-label="Scroll to view my work"
          >
            <ChevronDown className="h-5 w-5 sm:h-6 sm:w-6 text-primary-foreground" aria-hidden="true" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
