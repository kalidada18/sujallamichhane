
import { Instagram, Facebook, Twitter, Linkedin, Mail, MapPin, Shield } from "lucide-react";
import { motion } from "framer-motion";

export const Footer = () => {
  const socialLinks = [
    {
      icon: <Instagram className="h-5 w-5" />,
      url: "https://www.instagram.com/sujallamichhane_?igsh=N3BmcXF4MzBva3Az",
      label: "Instagram",
      color: "from-pink-500 to-purple-600"
    },
    {
      icon: <Facebook className="h-5 w-5" />,
      url: "https://www.facebook.com/share/191jnCtAt5/",
      label: "Facebook",
      color: "from-blue-600 to-blue-700"
    },
    {
      icon: <Twitter className="h-5 w-5" />,
      url: "https://x.com/sujalsixnine?t=t69Ej7IpxLdprMIg4_scNw&s=09",
      label: "X (Twitter)",
      color: "from-gray-700 to-black"
    },
    {
      icon: <Linkedin className="h-5 w-5" />,
      url: "https://www.linkedin.com/in/sujal-lamichhane/",
      label: "LinkedIn",
      color: "from-blue-500 to-blue-600"
    }
  ];

  return (
    <footer className="bg-gradient-to-b from-[#060810] to-[#040508] border-t border-blue-500/20 text-white py-16 mt-16 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-[120px]" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center md:text-left"
          >
            <div className="flex items-center gap-3 justify-center md:justify-start mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Sujal Lamichhane</h3>
                <p className="text-blue-400 text-sm">Cybersecurity Expert</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              Dedicated to securing Nepal's digital future through innovative cybersecurity solutions and ethical hacking practices.
            </p>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center"
          >
            <h3 className="text-lg font-semibold mb-6 text-white flex items-center justify-center gap-2">
              <MapPin className="h-5 w-5 text-blue-400" />
              Location & Contact
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-2 text-gray-300">
                <MapPin className="h-4 w-4 text-blue-400" />
                <span>Bharatpur, Nepal</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-gray-300">
                <Mail className="h-4 w-4 text-blue-400" />
                <span className="text-sm">Contact via social media</span>
              </div>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center md:text-right"
          >
            <h3 className="text-lg font-semibold mb-6 text-white">Connect With Me</h3>
            <div className="flex justify-center md:justify-end gap-4">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -3 }}
                  className={`w-12 h-12 bg-gradient-to-br ${link.color} rounded-xl flex items-center justify-center text-white hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 group`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="group-hover:scale-110 transition-transform duration-300">
                    {link.icon}
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="border-t border-blue-500/20 pt-8 text-center"
        >
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Sujal Lamichhane. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Shield className="h-4 w-4 text-blue-400" />
              <span>Securing Nepal's Digital Future</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
