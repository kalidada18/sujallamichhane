import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";

export const OpenToOpportunities = () => {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <section ref={sectionRef} className="py-20 sm:py-28 md:py-36 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="border-t border-border pt-16 sm:pt-20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-2 mb-6">
                <span className="flex h-2.5 w-2.5">
                  <span className="relative inline-flex rounded-full h-full w-full" style={{ backgroundColor: 'hsl(var(--success))' }}></span>
                </span>
                <span className="text-sm font-medium" style={{ color: 'hsl(var(--success))' }}>Available for Hire</span>
              </div>
              
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tight lowercase leading-[0.95]">
                want me in
                <br />
                your team<span className="text-accent">?</span>
              </h2>
              
              <div className="flex flex-wrap gap-2 mt-6">
                {["SOC Analyst", "Blue Team", "Red Team", "Penetration Tester"].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 text-sm font-medium rounded-full bg-muted text-foreground border border-border"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            
            <motion.button
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-foreground text-background font-medium text-base transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5 self-start md:self-auto"
              whileTap={{ scale: 0.98 }}
            >
              Let's Connect
              <ArrowUpRight className="h-4 w-4" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OpenToOpportunities;
