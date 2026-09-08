import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Shared dossier primitives — every page exhibit imports these.
 * Square, hairline-ruled, stamped. No glass, no rounding, no gradients.
 */

export function ExhibitHeading({
  tab,
  evidenceId,
  title,
  italicWord,
  note,
}: {
  tab: string;
  evidenceId: string;
  title: string;
  italicWord?: string;
  note?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();

  // Split the title around the italic accent word and pin the trailing period.
  const period = title.endsWith(".") ? "." : "";
  const body = period ? title.slice(0, -1) : title;
  let before = body;
  let italic: string | null = null;
  let after = "";
  if (italicWord) {
    const i = body.indexOf(italicWord);
    if (i !== -1) {
      before = body.slice(0, i);
      italic = italicWord;
      after = body.slice(i + italicWord.length);
    }
  }

  const heading = (
    <h2
      ref={ref}
      className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold lowercase tracking-tight text-foreground"
    >
      {before}
      {italic && (
        <>
          <span className="font-serif italic font-normal">{italic}</span>
          {after}
        </>
      )}
      {period && <span className="text-accent">.</span>}
    </h2>
  );

  return (
    <header className="mb-10 sm:mb-14">
      <div className="exhibit-tab px-4 py-1.5 text-[0.68rem] mb-4" aria-hidden="true">
        {tab}
      </div>
      {reduce ? (
        heading
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 1.35, rotate: -6, filter: "blur(3px)" }}
          animate={
            inView
              ? { opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }
              : undefined
          }
          transition={{ duration: 0.45, ease: [0.2, 0.9, 0.3, 1.1] }}
          style={{ transformOrigin: "left center" }}
        >
          {heading}
        </motion.div>
      )}
      <div className="evidence-id mt-4">{evidenceId}</div>
      {note && (
        <p className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted-foreground">
          {note}
        </p>
      )}
      <div className="file-rule mt-6" aria-hidden="true" />
    </header>
  );
}

const stampTones = {
  accent: "text-accent",
  evidence: "text-evidence",
  manila: "text-manila",
  muted: "text-muted-foreground",
} as const;

export function Stamp({
  children,
  tone = "accent",
  tilt = -3,
}: {
  children: ReactNode;
  tone?: keyof typeof stampTones;
  tilt?: number;
}) {
  return (
    <span
      className={cn("stamp", stampTones[tone])}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      {children}
    </span>
  );
}

export function CaseSheet({
  children,
  className,
  hover,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div className={cn("case-sheet", hover && "case-sheet-hover", className)}>
      {children}
    </div>
  );
}

export function EvidenceTag({ id, children }: { id: string; children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 border border-border bg-card px-2.5 py-1">
      <span className="evidence-id">{id}</span>
      {children && (
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-foreground">
          {children}
        </span>
      )}
    </span>
  );
}
