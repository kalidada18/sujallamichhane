import { Instagram, Facebook, Github } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export const Footer = () => {
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, amount: 0.3 });

  const XIcon = () => (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
  
  const LinkedInIcon = () => (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );

  const socialLinks = [
    { icon: Instagram, url: "https://www.instagram.com/sujallamichhane_?igsh=N3BmcXF4MzBva3Az", label: "instagram" },
    { icon: Facebook, url: "https://www.facebook.com/share/191jnCtAt5/", label: "facebook" },
    { icon: XIcon, url: "https://x.com/sujalsixnine", label: "x", isCustom: true },
    { icon: LinkedInIcon, url: "https://www.linkedin.com/in/sujal-lamichhane/", label: "linkedin", isCustom: true },
    { icon: Github, url: "https://github.com/sujallamichhane18", label: "github" },
  ];

  return (
    <footer ref={footerRef} className="relative border-t border-border" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Social Links */}
          <motion.nav
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="flex gap-4"
            aria-label="Social media links"
          >
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-all duration-200"
                aria-label={link.label}
              >
                {'isCustom' in link && link.isCustom ? (
                  <link.icon />
                ) : (
                  <link.icon className="h-4 w-4" aria-hidden="true" />
                )}
              </a>
            ))}
          </motion.nav>

          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xs font-mono text-muted-foreground"
          >
            &copy; {new Date().getFullYear()} sujal lamichhane. all rights reserved.
          </motion.p>
        </div>
      </div>
    </footer>
  );
};
