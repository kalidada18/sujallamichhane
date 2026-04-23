import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";

export const OpenToOpportunities = () => {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <section ref={sectionRef} className="py-24 sm:py-32 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="relative glass-section p-8 sm:p-12 md:p-16 overflow-hidden"
        >
          {/* Decorative accent gradient */}
          <div 
            className="absolute top-0 right-0 w-64 h-64 pointer-events-none opacity-20"
            style={{ background: 'radial-gradient(circle at 100% 0%, hsl(var(--accent) / 0.3) 0%, transparent 70%)' }}
          />
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 relative z-10">
            <div>
              <div className="inline-flex items-center gap-2.5 mb-8">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: 'hsl(var(--success))' }} />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5" style={{ backgroundColor: 'hsl(var(--success))' }} />
                </span>
                <span className="text-xs font-medium uppercase tracking-[0.2em]" style={{ color: 'hsl(var(--success))' }}>Available for Hire</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-foreground tracking-tight lowercase leading-[0.92] font-display">
                want me in
                <br />
                your team<span className="text-accent">?</span>
              </h2>
              
              <div className="flex flex-wrap gap-2 mt-8">
                {["SOC Analyst", "Blue Team", "Red Team", "Penetration Tester"].map((tag) => (
                  <span
                    key={tag}
                    className="glass-tag"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            
            <motion.button
              onClick={() => navigate('/contact')}
              className="group glass-button-primary self-start md:self-auto"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Let's Connect
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OpenToOpportunities;
