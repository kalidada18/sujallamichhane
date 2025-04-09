
import { Instagram, Facebook, Twitter, Github, Linkedin } from "lucide-react";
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
      icon: <Github className="h-5 w-5" />,
      url: "https://github.com/sujallamichhane",
      label: "GitHub"
    },
    {
      icon: <Linkedin className="h-5 w-5" />,
      url: "https://linkedin.com/in/sujal-lamichhane",
      label: "LinkedIn"
    }
  ];

  return (
    <footer className="bg-[#060810] text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center space-y-6">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4 text-[#8e7bef]">Location</h3>
            <p className="text-blue-200/60">Bharatpur, Nepal</p>
          </div>
          
          <div className="flex justify-center space-x-6">
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2 }}
                className="text-blue-200/60 hover:text-[#8e7bef] transition-colors duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>
        </div>
        
        <div className="border-t border-[#8e7bef]/20 mt-8 pt-8 text-center text-blue-200/40">
          <p>&copy; {new Date().getFullYear()} Sujal Lamichhane. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
