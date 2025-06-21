
import { Instagram, Facebook, Twitter, Linkedin, Shield } from "lucide-react";
import { motion } from "framer-motion";

export const Footer = () => {
  const socialLinks = [
    {
      icon: <Instagram className="h-5 w-5" />,
      url: "https://www.instagram.com/sujallamichhane_?igsh=N3BmcXF4MzBva3Az",
      label: "Instagram",
      color: "hover:text-pink-400"
    },
    {
      icon: <Facebook className="h-5 w-5" />,
      url: "https://www.facebook.com/share/191jnCtAt5/",
      label: "Facebook",
      color: "hover:text-blue-400"
    },
    {
      icon: <Twitter className="h-5 w-5" />,
      url: "https://x.com/sujalsixnine?t=t69Ej7IpxLdprMIg4_scNw&s=09",
      label: "X (Twitter)",
      color: "hover:text-cyan-400"
    },
    {
      icon: <Linkedin className="h-5 w-5" />,
      url: "https://www.linkedin.com/in/sujal-lamichhane/",
      label: "LinkedIn",
      color: "hover:text-blue-300"
    }
  ];

  return (
    <footer className="bg-gradient-to-t from-[#040810] to-[#080e1b] border-t border-white/5">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col items-center space-y-8">
          {/* Mission Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30">
                <Shield className="h-6 w-6 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                On a Mission to Secure Nepal's Digital Future
              </h3>
            </div>
            <div className="mt-4 text-sm text-gray-400 max-w-md mx-auto">
              Protecting digital infrastructure and empowering cybersecurity awareness across Nepal
            </div>
          </motion.div>
          
          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center space-x-6"
          >
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ 
                  scale: 1.2,
                  y: -2
                }}
                whileTap={{ scale: 0.95 }}
                className={`p-3 rounded-full bg-white/5 border border-white/10 text-gray-400 ${link.color} transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:shadow-lg`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {link.icon}
              </motion.a>
            ))}
          </motion.div>

          {/* Divider */}
          <div className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        </div>
        
        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center pt-8 text-gray-500"
        >
          <p>&copy; {new Date().getFullYear()} Sujal Lamichhane. All rights reserved.</p>
          <p className="text-sm mt-2">Cybersecurity Professional | Ethical Hacker</p>
        </motion.div>
      </div>
    </footer>
  );
};
