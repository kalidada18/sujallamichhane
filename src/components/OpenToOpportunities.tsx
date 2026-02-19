import { motion, useInView } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import { Magnetic } from "./ui/magnetic";
import { ScrollReveal } from "./ui/scroll-reveal";

export const OpenToOpportunities = () => {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  const handleDM = () => {
    navigate('/contact');
  };

  return (
    <section ref={sectionRef} className="py-12 sm:py-20 md:py-28 relative overflow-hidden">
      {/* Subtle grid background */}
      <div 
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="responsive-container relative z-10">
        <ScrollReveal direction="up" duration={0.7}>
          <div className="text-center max-w-4xl mx-auto">
            {/* Status badge - simple, no pulsing ring */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border bg-card/80 backdrop-blur-md mb-10"
              style={{ borderColor: 'hsl(var(--success) / 0.3)' }}
            >
              <span className="flex h-2.5 w-2.5">
                <span className="relative inline-flex rounded-full h-full w-full" style={{ backgroundColor: 'hsl(var(--success))' }}></span>
              </span>
              <span className="text-sm font-semibold" style={{ color: 'hsl(var(--success))' }}>Available for Hire</span>
            </motion.div>

            {/* Main heading */}
            <motion.h2 
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-5 sm:mb-7"
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <span className="text-foreground">Want me in </span>
              <span className="text-gradient">your team?</span>
            </motion.h2>

            {/* Terminal-style subtext */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mb-12"
            >
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2.5 bg-card/80 rounded-xl border border-border/60 font-mono text-xs sm:text-sm text-muted-foreground flex-wrap justify-center">
                <span className="text-accent font-bold">$</span>
                <span>seeking_opportunities</span>
                <span style={{ color: 'hsl(var(--success))' }}>--status</span>
                <span className="text-accent font-medium">"active"</span>
                <span className="w-2 h-4 bg-accent/70 ml-1 rounded-sm" />
              </div>
            </motion.div>

            {/* Role tags */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 sm:mb-12 px-2"
            >
              {["SOC Analyst", "Blue Team", "Red Team", "Penetration Tester"].map((tag) => (
                <span
                  key={tag}
                  className="px-5 py-2 text-sm font-medium rounded-full bg-card/80 text-foreground border border-border/60 hover:border-accent/30 transition-colors duration-200"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* CTA Button - clean */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <Magnetic strength={0.3}>
                <Button
                  onClick={handleDM}
                  size="lg"
                  className="text-accent-foreground hover:opacity-90 px-10 py-7 text-lg font-semibold rounded-full transition-all duration-200 hover:-translate-y-0.5"
                  style={{ 
                    background: 'linear-gradient(135deg, hsl(var(--accent)), hsl(var(--gradient-mid)))',
                    boxShadow: '0 4px 20px hsl(var(--accent) / 0.25)'
                  }}
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Let's Connect
                </Button>
              </Magnetic>
            </motion.div>

            {/* Simple divider */}
            <motion.div
              className="mt-14 h-px w-full max-w-md mx-auto"
              style={{
                background: 'linear-gradient(90deg, transparent, hsl(var(--border)), transparent)'
              }}
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.8, duration: 0.8 }}
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default OpenToOpportunities;