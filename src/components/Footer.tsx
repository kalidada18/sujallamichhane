
import { Instagram, Facebook, Twitter, Linkedin } from "lucide-react";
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
    },
    {
      icon: <Linkedin className="h-5 w-5" />,
      url: "https://www.linkedin.com/in/sujal-lamichhane/",
      label: "LinkedIn"
    }
  ];

  return (
    <footer className="theme-transition bg-[#060810] dark:bg-[#060810] light:bg-gray-100 text-white light:text-gray-800 py-8 mt-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center space-y-6">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4 text-cyber-accent">Location</h3>
            <p className="dark:text-cyber-light/60 light:text-gray-600">Bharatpur, Nepal</p>
          </div>
          
          <div className="flex justify-center space-x-6">
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2 }}
                className="dark:text-cyber-light/60 light:text-gray-600 hover:text-cyber-accent transition-colors duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>
        </div>
        
        <div className="border-t dark:border-cyber-accent/20 light:border-gray-300 mt-8 pt-8 text-center dark:text-cyber-light/40 light:text-gray-500">
          <p>&copy; {new Date().getFullYear()} Sujal Lamichhane. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
