import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

type SectionHeaderProps = {
  kicker?: string;
  title: ReactNode;
  actionLabel?: string;
  actionTo?: string;
  className?: string;
};

export const SectionHeader = ({
  kicker,
  title,
  actionLabel,
  actionTo,
  className = "",
}: SectionHeaderProps) => {
  return (
    <div className={`mb-12 sm:mb-16 pb-6 ${className}`}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          {kicker ? (
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mb-3 text-[0.68rem] font-mono uppercase tracking-[0.28em] text-muted-foreground"
            >
              <span className="text-accent">/</span>
              {kicker}
            </motion.p>
          ) : null}
          <h2 className="font-display text-3xl font-semibold lowercase tracking-[-0.03em] text-foreground sm:text-4xl md:text-5xl">
            {/* Masked line reveal. pb/mb pair reserves descender room (j, p, g)
                inside overflow-hidden without shifting layout. */}
            <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
              <motion.span
                className="block"
                initial={{ y: "115%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                {title}
              </motion.span>
            </span>
          </h2>
        </div>

        {actionLabel && actionTo ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
          >
            <Link
              to={actionTo}
              className="group inline-flex items-center gap-2 text-[0.72rem] font-mono uppercase tracking-[0.24em] text-muted-foreground transition-colors hover:text-accent"
            >
              {actionLabel}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        ) : null}
      </div>

      <motion.div
        aria-hidden="true"
        className="mt-6 h-px w-full origin-left bg-foreground/10"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
      />
    </div>
  );
};
