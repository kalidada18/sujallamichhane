
import { Instagram, Facebook, Github } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Magnetic } from "./ui/magnetic";

export const Footer = () => {
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, amount: 0.3 });

  // Custom X icon component for better visual
  const XIcon = () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
  
  // Custom LinkedIn icon component for better visual
  const LinkedInIcon = () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );

  const socialLinks = [
    {
      icon: Instagram,
      url: "https://www.instagram.com/sujallamichhane_?igsh=N3BmcXF4MzBva3Az",
      label: "Follow Sujal Lamichhane on Instagram"
    },
    {
      icon: Facebook,
      url: "https://www.facebook.com/share/191jnCtAt5/",
      label: "Follow Sujal Lamichhane on Facebook"
    },
    {
      icon: XIcon,
      url: "https://x.com/sujalsixnine?t=t69Ej7IpxLdprMIg4_scNw&s=09",
      label: "Follow Sujal Lamichhane on X (Twitter)",
      isCustom: true
    },
    {
      icon: LinkedInIcon,
      url: "https://www.linkedin.com/in/sujal-lamichhane/",
      label: "Connect with Sujal Lamichhane on LinkedIn",
      isCustom: true
    },
    {
      icon: Github,
      url: "https://github.com/sujallamichhane18",
      label: "View Sujal Lamichhane's GitHub profile"
    }
  ];

  return (
    <footer ref={footerRef} className="relative overflow-hidden border-t border-border" role="contentinfo">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-muted/50 to-background" />
      
      <div className="responsive-container py-12 sm:py-16 relative z-10">
        <div className="flex flex-col items-center space-y-8">
          {/* Logo/Name */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h3 className="text-xl font-bold text-foreground mb-2">Sujal Lamichhane</h3>
            <p className="text-sm text-muted-foreground">Cybersecurity Professional</p>
          </motion.div>

          {/* Social Links */}
          <motion.nav
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex justify-center flex-wrap gap-3 sm:gap-4"
            aria-label="Social media links"
          >
            {socialLinks.map((link, index) => (
              <Magnetic key={link.label} strength={0.35}>
                <motion.a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative w-11 h-11 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  aria-label={link.label}
                >
                  {/* Hover glow */}
                  <motion.div
                    className="absolute inset-0 rounded-full bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                  {'isCustom' in link && link.isCustom ? (
                    <link.icon />
                  ) : (
                    <link.icon className="h-5 w-5 relative z-10" aria-hidden="true" />
                  )}
                </motion.a>
              </Magnetic>
            ))}
          </motion.nav>

          {/* Decorative line */}
          <motion.div 
            className="w-full max-w-xs sm:max-w-md h-px"
            style={{
              background: 'linear-gradient(90deg, transparent, hsl(var(--border)), transparent)'
            }}
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
        </div>
        
        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center pt-8 text-muted-foreground"
        >
          <p className="text-sm">&copy; {new Date().getFullYear()} Sujal Lamichhane. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
};
