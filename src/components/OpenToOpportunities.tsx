import { motion, useInView } from "framer-motion";
import { MessageCircle, Shield, Lock, Eye, Wifi, Terminal, Code, Server } from "lucide-react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import { Magnetic } from "./ui/magnetic";

const floatingIcons = [
  { Icon: Shield, delay: 0, x: -120, y: -60 },
  { Icon: Lock, delay: 0.5, x: 130, y: -80 },
  { Icon: Eye, delay: 1, x: -150, y: 40 },
  { Icon: Wifi, delay: 1.5, x: 160, y: 60 },
  { Icon: Terminal, delay: 2, x: -80, y: 100 },
  { Icon: Code, delay: 2.5, x: 100, y: 90 },
  { Icon: Server, delay: 3, x: 0, y: -100 },
];

export const OpenToOpportunities = () => {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  const handleDM = () => {
    navigate('/contact');
  };

  return (
    <section ref={sectionRef} className="py-12 sm:py-20 md:py-28 relative overflow-hidden">
      {/* Animated grid background */}
      <motion.div 
        className="absolute inset-0 opacity-10"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(hsl(var(--primary) / 0.3) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--primary) / 0.3) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </motion.div>

      {/* Glowing orb */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)'
        }}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={isInView ? {
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15]
        } : {}}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Floating security icons */}
      <div className="absolute inset-0 pointer-events-none">
        {floatingIcons.map(({ Icon, delay, x, y }, index) => (
          <motion.div
            key={index}
            className="absolute top-1/2 left-1/2 text-primary/20"
            initial={{ opacity: 0, x: 0, y: 0 }}
            animate={isInView ? {
              opacity: [0.1, 0.3, 0.1],
              x: [x * 0.8, x, x * 0.8],
              y: [y * 0.8, y, y * 0.8],
            } : {}}
            transition={{
              duration: 6,
              delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Icon className="h-6 w-6 sm:h-8 sm:w-8" />
          </motion.div>
        ))}
      </div>

      <div className="responsive-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Animated status badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border bg-card/80 backdrop-blur-md mb-10 relative shadow-lg shadow-black/[0.03]"
            style={{ borderColor: 'hsl(var(--success) / 0.3)' }}
          >
            {/* Pulsing ring effect */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ border: '1px solid hsl(var(--success) / 0.4)' }}
              animate={isInView ? {
                scale: [1, 1.12, 1],
                opacity: [0.5, 0, 0.5]
              } : {}}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeOut"
              }}
            />
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: 'hsl(var(--success))' }}></span>
              <span className="relative inline-flex rounded-full h-3 w-3" style={{ backgroundColor: 'hsl(var(--success))' }}></span>
            </span>
            <span className="text-sm font-semibold" style={{ color: 'hsl(var(--success))' }}>Available for Hire</span>
          </motion.div>

          {/* Main heading with gradient */}
          <motion.h2 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-5 sm:mb-7"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-foreground">Want me in </span>
            <span className="text-gradient-animated">
              your team?
            </span>
          </motion.h2>

          {/* Terminal-style subtext - Enhanced */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mb-12"
          >
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2.5 bg-card/80 rounded-xl border border-border/60 font-mono text-xs sm:text-sm text-muted-foreground flex-wrap justify-center shadow-lg shadow-black/[0.02]">
              <span className="text-accent font-bold">$</span>
              <span>seeking_opportunities</span>
              <span style={{ color: 'hsl(var(--success))' }}>--status</span>
              <span className="text-accent font-medium">"active"</span>
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-2 h-4 bg-accent ml-1 rounded-sm"
              />
            </div>
          </motion.div>

          {/* Quick highlights - Enhanced */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 sm:mb-12 px-2"
          >
            {["SOC Analyst", "Blue Team", "Red Team", "Penetration Tester"].map((tag, i) => (
              <motion.span
                key={tag}
                className="px-5 py-2 text-sm font-medium rounded-full bg-card/80 text-foreground border border-border/60 shadow-sm hover:shadow-md transition-all duration-300"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 + i * 0.1 }}
                whileHover={{ scale: 1.05, borderColor: 'hsl(var(--accent) / 0.5)' }}
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>

          {/* CTA Button with enhanced glow effect and magnetic */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="relative inline-block"
          >
            {/* Button glow */}
            <motion.div
              className="absolute inset-0 rounded-full blur-2xl"
              style={{ background: 'hsl(var(--accent))' }}
              animate={isInView ? {
                scale: [1, 1.15, 1],
                opacity: [0.25, 0.4, 0.25]
              } : {}}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <Magnetic strength={0.4}>
              <Button
                onClick={handleDM}
                size="lg"
                className="relative text-accent-foreground hover:opacity-90 px-10 py-7 text-lg font-semibold rounded-full shadow-2xl transition-all duration-300 hover:scale-105"
                style={{ 
                  background: 'linear-gradient(135deg, hsl(var(--accent)), hsl(var(--gradient-mid)))',
                  boxShadow: '0 8px 32px hsl(var(--accent) / 0.35)'
                }}
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Let's Connect
              </Button>
            </Magnetic>
          </motion.div>

          {/* Decorative bottom line */}
          <motion.div
            className="mt-14 h-px w-full max-w-md mx-auto"
            style={{
              background: 'linear-gradient(90deg, transparent, hsl(var(--accent) / 0.4), transparent)'
            }}
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.9, duration: 1 }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default OpenToOpportunities;
