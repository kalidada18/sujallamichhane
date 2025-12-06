
import { Instagram, Facebook, Twitter, Linkedin, Github } from "lucide-react";
import { motion } from "framer-motion";

export const Footer = () => {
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
      icon: Twitter,
      url: "https://x.com/sujalsixnine?t=t69Ej7IpxLdprMIg4_scNw&s=09",
      label: "Follow Sujal Lamichhane on X (Twitter)"
    },
    {
      icon: Linkedin,
      url: "https://www.linkedin.com/in/sujal-lamichhane/",
      label: "Connect with Sujal Lamichhane on LinkedIn"
    },
    {
      icon: Github,
      url: "https://github.com/sujallamichhane18",
      label: "View Sujal Lamichhane's GitHub profile"
    }
  ];

  return (
    <footer className="bg-card border-t border-border" role="contentinfo">
      <div className="responsive-container py-8 sm:py-12">
        <div className="flex flex-col items-center space-y-6 sm:space-y-8">
          {/* Social Links */}
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center flex-wrap gap-3 sm:gap-4"
            aria-label="Social media links"
          >
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="touch-target rounded-full border border-border text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                aria-label={link.label}
              >
                <link.icon className="h-5 w-5" aria-hidden="true" />
              </motion.a>
            ))}
          </motion.nav>

          {/* Divider */}
          <div className="w-full max-w-xs sm:max-w-md h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
        </div>
        
        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center pt-6 sm:pt-8 text-muted-foreground"
        >
          <p className="text-sm sm:text-base">&copy; {new Date().getFullYear()} Sujal Lamichhane. All rights reserved.</p>
          <p className="text-xs sm:text-sm mt-2">Cybersecurity Professional | Certified Ethical Hacker (CEH)</p>
        </motion.div>
      </div>
    </footer>
  );
};
