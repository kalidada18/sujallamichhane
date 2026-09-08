import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef } from "react";
import { Stamp } from "@/components/dossier";

const focus = ["SOC Analyst", "Blue Team", "Red Team", "Penetration Tester"];

export const OpenToOpportunities = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const reduce = useReducedMotion();

  return (
    <section ref={sectionRef} className="py-24 sm:py-32 relative">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="case-sheet relative px-6 sm:px-10 lg:px-14 py-12 sm:py-16"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="exhibit-tab px-4 py-1.5 text-[0.68rem]">
              Request for Proposal
            </div>
            <span className="evidence-id">EX-03-RFP</span>
          </div>
          <div className="file-rule-double mt-6" aria-hidden="true" />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
            {/* Left: editorial statement */}
            <div className="lg:col-span-8">
              <h2 className="font-display font-semibold lowercase tracking-[-0.035em] leading-[0.92] text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] text-foreground">
                want me on
                <br />
                your <span className="font-serif italic font-normal">team</span>
                <span className="text-accent">?</span>
              </h2>

              <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2">
                {focus.map((tag) => (
                  <li
                    key={tag}
                    className="text-[0.7rem] font-mono uppercase tracking-[0.2em] text-muted-foreground"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: stamped CTA */}
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-8">
              <div className={reduce ? "" : "animate-stamp-slam"}>
                <Stamp tone="evidence" tilt={4}>
                  <span className="text-xl sm:text-2xl">Request Received</span>
                </Stamp>
              </div>
              <Link to="/contact" className="btn-stamp">
                Get in touch
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OpenToOpportunities;
