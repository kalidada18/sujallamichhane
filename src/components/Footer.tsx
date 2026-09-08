import { Instagram, Facebook, Github, ArrowUpRight } from "lucide-react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Stamp } from "@/components/dossier";

export const Footer = () => {
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, amount: 0.2 });
  const reduce = useReducedMotion();

  const XIcon = () => (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );

  const LinkedInIcon = () => (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );

  const socialLinks = [
    { icon: Instagram, url: "https://www.instagram.com/sujallamichhane_?igsh=N3BmcXF4MzBva3Az", label: "Follow Sujal Lamichhane on Instagram" },
    { icon: Facebook, url: "https://www.facebook.com/share/191jnCtAt5/", label: "Follow Sujal Lamichhane on Facebook" },
    { icon: XIcon, url: "https://x.com/sujalsixnine?t=t69Ej7IpxLdprMIg4_scNw&s=09", label: "Follow Sujal Lamichhane on X (Twitter)", isCustom: true },
    { icon: LinkedInIcon, url: "https://www.linkedin.com/in/sujal-lamichhane/", label: "Connect with Sujal Lamichhane on LinkedIn", isCustom: true },
    { icon: Github, url: "https://github.com/sujallamichhane18", label: "View Sujal Lamichhane's GitHub profile" },
  ];

  return (
    <footer ref={footerRef} className="relative" role="contentinfo" data-ctf-fragment-c="!!!" data-ctf-hint="combine a+b+c, wrap with flag{}">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-0 pb-16 sm:pb-20 relative z-10">
        <div className="file-rule-double" aria-hidden="true" />

        {/* End of dossier header row */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="pt-10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-8"
        >
          <div>
            <div className="flex items-end gap-5">
              <Stamp tone="accent" tilt={-4}>
                <span className="text-2xl sm:text-3xl">EOF</span>
              </Stamp>
              <p className="font-display text-2xl sm:text-3xl font-medium lowercase tracking-tight text-foreground">
                sujal <span className="font-serif italic font-normal">lamichhane</span>
                <span className="text-accent">.</span>
              </p>
            </div>
            <p className="text-[0.72rem] font-mono uppercase tracking-[0.24em] text-muted-foreground mt-4">
              soc analyst · certified ethical hacker · kathmandu, nepal
            </p>
          </div>

          {/* Social links as square evidence tiles */}
          <nav className="flex gap-2" aria-label="Social media links">
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="case-sheet case-sheet-hover flex h-10 w-10 items-center justify-center text-muted-foreground hover:text-accent"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.05 }}
                aria-label={link.label}
              >
                {"isCustom" in link && link.isCustom ? (
                  <link.icon />
                ) : (
                  <link.icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                )}
              </motion.a>
            ))}
          </nav>
        </motion.div>

        {/* Bottom hairline + meta */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 pt-6 file-rule flex flex-col sm:flex-row items-center justify-between gap-3"
        >
          <p className="text-[0.68rem] font-mono uppercase tracking-[0.22em] text-muted-foreground">
            &copy; {new Date().getFullYear()} Sujal Lamichhane · dossier closed
          </p>
          <a
            href="https://sujallamichhane3d.pages.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-[0.68rem] font-mono uppercase tracking-[0.22em] text-muted-foreground hover:text-accent transition-colors"
          >
            My 3D Portfolio
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
          </a>
        </motion.div>
      </div>
    </footer>
  );
};
