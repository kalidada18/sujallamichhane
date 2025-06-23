
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter, Mail, ArrowLeft, Linkedin, MessageCircle, Send, MapPin, Clock, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const Contact = () => {
  const navigate = useNavigate();
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  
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
      color: "hover:text-pink-500",
      gradient: "from-pink-500 to-rose-500",
      description: "Follow my cybersecurity journey and daily insights"
    },
    {
      icon: <Facebook className="h-6 w-6" />,
      url: "https://www.facebook.com/share/191jnCtAt5/",
      label: "Facebook",
      username: "Sujal Lamichhane",
      color: "hover:text-blue-500",
      gradient: "from-blue-500 to-indigo-500",
      description: "Connect and stay updated with my latest projects"
    },
    {
      icon: <Twitter className="h-6 w-6" />,
      url: "https://x.com/sujalsixnine?t=t69Ej7IpxLdprMIg4_scNw&s=09",
      label: "X (Twitter)",
      username: "@sujalsixnine",
      color: "hover:text-cyan-400",
      gradient: "from-cyan-400 to-blue-500",
      description: "Real-time thoughts on cybersecurity trends"
    },
    {
      icon: <Linkedin className="h-6 w-6" />,
      url: "https://www.linkedin.com/in/sujal-lamichhane/",
      label: "LinkedIn",
      username: "Sujal Lamichhane",
      color: "hover:text-[#0077b5]",
      gradient: "from-blue-600 to-blue-700",
      description: "Professional networking and career updates"
    }
  ];

  const contactInfo = [
    {
      icon: <MapPin className="h-5 w-5" />,
      title: "Location",
      info: "Kathmandu, Nepal",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: <Clock className="h-5 w-5" />,
      title: "Response Time",
      info: "Within 24 hours",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: <Coffee className="h-5 w-5" />,
      title: "Collaboration",
      info: "Open for projects",
      gradient: "from-purple-500 to-pink-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A1020] via-[#0c1428] to-[#1a2a4a] text-white">
      <Navigation />
      
      <div className="container mx-auto px-4 pt-24 sm:pt-28 pb-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-400/10"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            Let's Connect
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Ready to collaborate on cybersecurity projects or discuss the latest in digital security? 
            I'm always excited to connect with fellow security enthusiasts and professionals.
          </p>
          <div className="flex items-center justify-center gap-2 mt-6">
            <MessageCircle className="h-5 w-5 text-cyan-400" />
            <span className="text-cyan-400 text-sm font-medium">Available for consultation</span>
          </div>
        </motion.div>

        {/* Contact Info Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-12 max-w-4xl mx-auto"
        >
          {contactInfo.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-4 sm:p-6 text-center hover:bg-white/10 transition-all duration-300"
            >
              <div className={`inline-flex p-3 rounded-full bg-gradient-to-r ${item.gradient} mb-3`}>
                {item.icon}
              </div>
              <h3 className="font-semibold text-white mb-1">{item.title}</h3>
              <p className="text-gray-300 text-sm">{item.info}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Social Links */}
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-2xl sm:text-3xl font-bold text-center mb-8 text-white"
          >
            Connect With Me
          </motion.h2>
          
          <div className="grid gap-4 sm:gap-6">
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                className="group relative overflow-hidden"
              >
                <div className="relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6 hover:bg-white/15 hover:border-white/20 transition-all duration-300">
                  {/* Animated background gradient */}
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-r ${link.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                    initial={false}
                    animate={{ opacity: hoveredCard === index ? 0.1 : 0 }}
                  />
                  
                  <div className="relative flex items-center gap-4 sm:gap-6">
                    <motion.div 
                      className={`p-3 sm:p-4 rounded-full bg-gradient-to-r ${link.gradient} group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ rotate: 5 }}
                    >
                      {link.icon}
                    </motion.div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div>
                          <h3 className="text-lg sm:text-xl font-semibold text-white group-hover:text-cyan-300 transition-colors">
                            {link.label}
                          </h3>
                          <p className="text-gray-400 text-sm sm:text-base">{link.username}</p>
                        </div>
                        <motion.div
                          initial={{ x: 0 }}
                          whileHover={{ x: 5 }}
                          className="hidden sm:flex items-center text-cyan-400"
                        >
                          <Send className="h-5 w-5" />
                        </motion.div>
                      </div>
                      <p className="text-gray-300 text-sm mt-2 leading-relaxed">{link.description}</p>
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-16 p-8 bg-gradient-to-r from-cyan-900/20 to-blue-900/20 backdrop-blur-lg border border-cyan-500/20 rounded-xl max-w-2xl mx-auto"
        >
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
            Let's Build Something Secure Together
          </h3>
          <p className="text-gray-300 mb-6">
            Whether you're looking for cybersecurity consultation, collaboration on projects, 
            or just want to discuss the latest security trends, I'm here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 hover:from-cyan-600 hover:to-blue-700">
              <Mail className="mr-2 h-4 w-4" />
              Send a Message
            </Button>
          </div>
        </motion.div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Contact;
