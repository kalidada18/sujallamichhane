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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="border border-border bg-card p-8 sm:p-12"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-2 mb-6">
                <span className="flex h-2 w-2">
                  <span className="relative inline-flex h-full w-full" style={{ backgroundColor: 'hsl(var(--terminal-green))' }}></span>
                </span>
                <span className="text-xs font-mono uppercase tracking-widest" style={{ color: 'hsl(var(--terminal-green))' }}>
                  system status: open for connection
                </span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight lowercase font-mono leading-[0.95] mb-6">
                need a
                <br />
                security operator?
              </h2>
              
              <div className="flex flex-wrap gap-2">
                {["soc analyst", "blue team", "red team", "pen tester"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest border border-border text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            
            <motion.button
              onClick={() => navigate('/contact')}
              className="cmd-button self-start md:self-auto"
              whileTap={{ scale: 0.98 }}
            >
              ssh connect
              <ArrowUpRight className="h-4 w-4" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OpenToOpportunities;
