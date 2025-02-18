
import { Instagram, Facebook, Twitter } from "lucide-react";
import { motion } from "framer-motion";

export const Footer = () => {
  const socialLinks = [
    {
      icon: <Instagram className="h-5 w-5" />,
      url: "https://www.instagram.com/sujallamichhane_?igsh=N3BmcXF4MzBva3Az",
      label: "Instagram"
    },
    {
      icon: <Facebook className="h-5 w-5" />,
      url: "https://www.facebook.com/share/191jnCtAt5/",
      label: "Facebook"
    },
    {
      icon: <Twitter className="h-5 w-5" />,
      url: "https://x.com/sujalsixnine?t=t69Ej7IpxLdprMIg4_scNw&s=09",
      label: "X (Twitter)"
    }
  ];

  return (
    <footer className="bg-[#060810] text-white py-8 mt-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-semibold mb-4 text-cyber-accent">Contact</h3>
            <p className="text-cyber-light/60">contact@sujallamichhane.com</p>
          </div>
          
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4 text-cyber-accent">Connect</h3>
            <div className="flex justify-center space-x-6">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2 }}
                  className="text-cyber-light/60 hover:text-cyber-accent transition-colors duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </div>
          
          <div className="text-center md:text-right">
            <h3 className="text-xl font-semibold mb-4 text-cyber-accent">Location</h3>
            <p className="text-cyber-light/60">Kathmandu, Nepal</p>
          </div>
        </div>
        
        <div className="border-t border-cyber-accent/20 mt-8 pt-8 text-center text-cyber-light/40">
          <p>&copy; {new Date().getFullYear()} Sujal Lamichhane. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
