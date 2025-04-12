
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter, Mail, ArrowLeft, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const Contact = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    document.title = "Contact | Sujal Lamichhane";
    window.scrollTo(0, 0);
  }, []);
  
  const socialLinks = [
    {
      icon: <Instagram className="h-6 w-6" />,
      url: "https://www.instagram.com/sujallamichhane_?igsh=N3BmcXF4MzBva3Az",
      label: "Instagram",
      username: "@sujallamichhane_",
      color: "hover:text-pink-500"
    },
    {
      icon: <Facebook className="h-6 w-6" />,
      url: "https://www.facebook.com/share/191jnCtAt5/",
      label: "Facebook",
      username: "Sujal Lamichhane",
      color: "hover:text-blue-500"
    },
    {
      icon: <Twitter className="h-6 w-6" />,
      url: "https://x.com/sujalsixnine?t=t69Ej7IpxLdprMIg4_scNw&s=09",
      label: "X",
      username: "@sujalsixnine",
      color: "hover:text-cyber-accent"
    },
    {
      icon: <Linkedin className="h-6 w-6" />,
      url: "https://www.linkedin.com/in/sujal-lamichhane/",
      label: "LinkedIn",
      username: "Sujal Lamichhane",
      color: "hover:text-[#0077b5]"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0A1020] text-white">
      <Navigation />
      
      <div className="container mx-auto px-4 pt-28 pb-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            className="text-cyber-accent hover:text-cyber-accent/80"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-cyber-purple via-cyber-accent to-cyber-blue bg-clip-text text-transparent"
        >
          Let's Connect
        </motion.h1>

        <div className="max-w-4xl mx-auto">
          <div className="grid gap-6">
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-6 rounded-lg bg-[#0c1428] hover:bg-[#0c1428]/80 transition-all duration-300 group ${link.color}`}
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-cyber-accent/10">
                    {link.icon}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold mb-1">{link.label}</h2>
                    <p className="text-cyber-light/60">{link.username}</p>
                  </div>
                  <motion.div
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                    className="text-cyber-accent"
                  >
                    →
                  </motion.div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Contact;
