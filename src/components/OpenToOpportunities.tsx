import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef } from "react";

const focus = ["SOC Analyst", "Blue Team", "Red Team", "Penetration Tester"];

export const OpenToOpportunities = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <section ref={sectionRef} className="py-24 sm:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="border-t border-foreground/10 pt-14 sm:pt-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
            {/* Left: editorial statement */}
            <div className="lg:col-span-8">
              <h2 className="font-display font-semibold lowercase tracking-[-0.035em] leading-[0.92] text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] text-foreground">
                want me on
                <br />
                your <span className="font-serif italic font-normal">team</span>
                <span className="text-accent">?</span>
              </h2>

              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2">
                {focus.map((tag) => (
                  <span
                    key={tag}
                    className="text-[0.7rem] font-mono uppercase tracking-[0.2em] text-muted-foreground/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: single primary CTA — unified label */}
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                to="/contact"
                className="group inline-flex items-center justify-between gap-6 h-14 pl-7 pr-3 rounded-full bg-accent text-accent-foreground text-[0.72rem] font-medium uppercase tracking-[0.24em] transition-all duration-500 hover:pl-8"
              >
                <span>Get in touch</span>
                <span className="flex items-center justify-center h-11 w-11 rounded-full bg-white/15 transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OpenToOpportunities;
