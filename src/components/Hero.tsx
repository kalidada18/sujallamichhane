
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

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

  return (
    <section className="min-h-screen relative overflow-hidden dotted-grid-bg flex items-center justify-center px-4 sm:px-6">
      {/* Left floating text */}
      <motion.div
        className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 items-center gap-2 text-muted-foreground"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
      >
        <Sparkles className="h-4 w-4 rotate-90" />
        <span className="text-sm tracking-wider">Securing through Skills & Passion</span>
      </motion.div>

      {/* Right floating clock */}
      <motion.div
        className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 text-muted-foreground"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
      >
        <span className="text-sm font-mono tracking-wider">{formatTime(currentTime)}</span>
      </motion.div>

      <div className="container mx-auto relative z-10 text-center pt-20 sm:pt-24 md:pt-28">
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card/50 backdrop-blur-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            <span className="text-sm text-muted-foreground">Open to Opportunities</span>
          </div>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="heading-xl text-foreground mb-6"
        >
          Hi, I'm <span className="text-foreground">Sujal</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="paragraph-large text-muted-foreground max-w-2xl mx-auto mb-10 px-4"
        >
          Cybersecurity Enthusiast | <span className="text-red-500 font-semibold">Certified Ethical Hacker</span> | Penetration Testing & Security Operations
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-foreground text-background font-medium text-lg hover:bg-foreground/90 transition-all duration-300 hover:gap-4 group"
          >
            Let's Connect
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Explore My Work - Below Let's Connect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 flex flex-col items-center gap-3"
        >
          <span className="text-muted-foreground text-base">Explore my work</span>
          <motion.button
            onClick={() => {
              document.getElementById('my-work')?.scrollIntoView({ behavior: 'smooth' });
            }}
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-12 h-12 rounded-full bg-primary flex items-center justify-center hover:bg-primary/90 transition-colors"
          >
            <ChevronDown className="h-6 w-6 text-primary-foreground" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
