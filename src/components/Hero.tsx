import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef } from "react";
import { MagneticLink, Magnetic } from "./ui/magnetic";

export const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);

  // Parallax scroll setup
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  // Simplified parallax
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.4, 0.8], [1, 0.8, 0]);

  const scrollToWork = () => {
    document.getElementById('my-work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      ref={sectionRef}
      className="min-h-[100svh] relative overflow-hidden flex items-center justify-center px-4 sm:px-6 py-16 sm:py-20"
      aria-label="Hero section - Sujal Lamichhane, Cybersecurity Expert"
    >
      {/* Subtle dotted grid */}
      <motion.div 
        className="absolute inset-0 dotted-grid-bg"
        style={{ y: backgroundY }}
      />
      
      {/* Animated red gradient orbs */}
      <div
        className="absolute top-1/3 left-1/3 w-[400px] h-[400px] rounded-full blur-[120px] opacity-[0.10] dark:opacity-[0.14] animate-float-slow"
        style={{ background: 'radial-gradient(circle, hsl(var(--accent)) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full blur-[100px] opacity-[0.08] dark:opacity-[0.12] animate-drift"
        style={{ background: 'radial-gradient(circle, hsl(var(--gradient-mid)) 0%, transparent 70%)' }}
      />

      <motion.div 
        className="container mx-auto relative z-10 text-center pt-16 sm:pt-20 md:pt-24 max-w-4xl px-2"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        {/* Status Badge - clean, no pulsing ring */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center mb-8 sm:mb-10"
        >
          <div className="inline-flex items-center gap-2.5 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full border border-border bg-card/80 backdrop-blur-md">
            <span className="flex h-2.5 w-2.5 sm:h-3 sm:w-3">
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
          className="heading-xl mb-5 sm:mb-7 font-display"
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


        {/* CTA Button - clean, no glow pulse */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <MagneticLink strength={0.3} innerStrength={0.1}>
            <Link
              to="/contact"
              className="btn-primary hover:gap-4 group"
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
