
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter, Mail, ArrowLeft, Linkedin, MessageCircle, Send, MapPin, Clock, Coffee, Heart, Zap, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const Contact = () => {
  const navigate = useNavigate();
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [hoveredSocial, setHoveredSocial] = useState<number | null>(null);
  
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
      gradient: "from-pink-500 via-rose-500 to-orange-500",
      bgGradient: "from-pink-500/10 to-rose-500/10",
      description: "Follow my cybersecurity journey and daily insights",
      followers: "2.5K+"
    },
    {
      icon: <Facebook className="h-6 w-6" />,
      url: "https://www.facebook.com/share/191jnCtAt5/",
      label: "Facebook",
      username: "Sujal Lamichhane",
      color: "hover:text-blue-500",
      gradient: "from-blue-500 via-indigo-500 to-purple-500",
      bgGradient: "from-blue-500/10 to-indigo-500/10",
      description: "Connect and stay updated with my latest projects",
      followers: "1.8K+"
    },
    {
      icon: <Twitter className="h-6 w-6" />,
      url: "https://x.com/sujalsixnine?t=t69Ej7IpxLdprMIg4_scNw&s=09",
      label: "X (Twitter)",
      username: "@sujalsixnine",
      color: "hover:text-cyan-400",
      gradient: "from-cyan-400 via-blue-500 to-indigo-500",
      bgGradient: "from-cyan-400/10 to-blue-500/10",
      description: "Real-time thoughts on cybersecurity trends",
      followers: "950+"
    },
    {
      icon: <Linkedin className="h-6 w-6" />,
      url: "https://www.linkedin.com/in/sujal-lamichhane/",
      label: "LinkedIn",
      username: "Sujal Lamichhane",
      color: "hover:text-[#0077b5]",
      gradient: "from-blue-600 via-blue-700 to-indigo-700",
      bgGradient: "from-blue-600/10 to-blue-700/10",
      description: "Professional networking and career updates",
      followers: "500+"
    }
  ];

  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Location",
      info: "Kathmandu, Nepal",
      gradient: "from-green-500 to-emerald-500",
      description: "Available for local meetings"
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Response Time",
      info: "Within 24 hours",
      gradient: "from-orange-500 to-red-500",
      description: "Quick and reliable communication"
    },
    {
      icon: <Coffee className="h-6 w-6" />,
      title: "Collaboration",
      info: "Open for projects",
      gradient: "from-purple-500 to-pink-500",
      description: "Let's build something amazing together"
    }
  ];

  const stats = [
    { icon: <Users className="h-5 w-5" />, label: "Connections", value: "1000+", color: "text-cyan-400" },
    { icon: <Heart className="h-5 w-5" />, label: "Projects", value: "50+", color: "text-pink-400" },
    { icon: <Zap className="h-5 w-5" />, label: "Response Rate", value: "98%", color: "text-yellow-400" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A1020] via-[#0c1428] to-[#1a2a4a] text-white overflow-hidden">
      <Navigation />
      
      {/* Animated background elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-indigo-500/5 to-cyan-500/5 rounded-full blur-3xl animate-pulse delay-500" />
      </div>
      
      <div className="container mx-auto px-4 pt-24 sm:pt-28 pb-16 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-400/10 backdrop-blur-sm border border-cyan-400/20"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </motion.div>

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.h1 
            className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          >
            Let's Connect
          </motion.h1>
          <motion.p 
            className="text-gray-300 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Ready to collaborate on cybersecurity projects or discuss the latest in digital security? 
            I'm always excited to connect with fellow security enthusiasts and professionals.
          </motion.p>
          
          {/* Stats */}
          <motion.div 
            className="flex flex-wrap justify-center gap-6 sm:gap-8 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="flex items-center gap-2 bg-white/5 backdrop-blur-lg border border-white/10 rounded-full px-4 py-2"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className={stat.color}>
                  {stat.icon}
                </div>
                <span className="text-white font-semibold">{stat.value}</span>
                <span className="text-gray-300 text-sm">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            className="flex items-center justify-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <MessageCircle className="h-5 w-5 text-cyan-400 animate-pulse" />
            <span className="text-cyan-400 text-sm font-medium">Available for consultation</span>
          </motion.div>
        </motion.div>

        {/* Contact Info Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16 max-w-5xl mx-auto"
        >
          {contactInfo.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1, duration: 0.4 }}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              className="relative group"
            >
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-all duration-300 h-full">
                <motion.div 
                  className={`inline-flex p-4 rounded-full bg-gradient-to-r ${item.gradient} mb-4 group-hover:scale-110 transition-transform duration-300`}
                  animate={{ 
                    rotate: hoveredCard === index ? 360 : 0,
                    scale: hoveredCard === index ? 1.1 : 1 
                  }}
                  transition={{ duration: 0.5 }}
                >
                  {item.icon}
                </motion.div>
                <h3 className="font-bold text-white mb-2 text-lg">{item.title}</h3>
                <p className="text-cyan-300 font-semibold mb-2">{item.info}</p>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Social Links */}
        <div className="max-w-5xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold text-center mb-12 text-white"
          >
            Connect With Me
          </motion.h2>
          
          <div className="grid gap-6">
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                onMouseEnter={() => setHoveredSocial(index)}
                onMouseLeave={() => setHoveredSocial(null)}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                className="group relative overflow-hidden"
              >
                <div className={`relative bg-gradient-to-br ${link.bgGradient} backdrop-blur-lg border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300`}>
                  {/* Animated background gradient */}
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-r ${link.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                    initial={false}
                    animate={{ opacity: hoveredSocial === index ? 0.15 : 0 }}
                  />
                  
                  <div className="relative flex items-center gap-6">
                    <motion.div 
                      className={`p-4 rounded-2xl bg-gradient-to-r ${link.gradient} group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                      whileHover={{ rotate: 5 }}
                      animate={{
                        boxShadow: hoveredSocial === index 
                          ? "0 20px 40px rgba(59, 130, 246, 0.3)" 
                          : "0 10px 20px rgba(0, 0, 0, 0.1)"
                      }}
                    >
                      {link.icon}
                    </motion.div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div>
                          <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                            {link.label}
                          </h3>
                          <p className="text-gray-400 text-base sm:text-lg">{link.username}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-center">
                            <p className="text-cyan-300 font-bold text-lg">{link.followers}</p>
                            <p className="text-gray-400 text-xs">followers</p>
                          </div>
                          <motion.div
                            initial={{ x: 0 }}
                            whileHover={{ x: 5 }}
                            className="hidden sm:flex items-center text-cyan-400"
                          >
                            <Send className="h-6 w-6" />
                          </motion.div>
                        </div>
                      </div>
                      <p className="text-gray-300 text-sm mt-3 leading-relaxed">{link.description}</p>
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        {/* Enhanced Call to Action */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="text-center mt-20 relative"
        >
          <div className="max-w-3xl mx-auto p-8 bg-gradient-to-br from-cyan-900/30 via-blue-900/30 to-purple-900/30 backdrop-blur-lg border border-cyan-500/30 rounded-3xl relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-blue-500/5 to-purple-500/5 animate-pulse" />
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500" />
            
            <div className="relative z-10">
              <motion.h3 
                className="text-2xl sm:text-3xl font-bold text-white mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
              >
                Let's Build Something Secure Together
              </motion.h3>
              <motion.p 
                className="text-gray-300 text-lg mb-8 leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.6 }}
              >
                Whether you're looking for cybersecurity consultation, collaboration on projects, 
                or just want to discuss the latest security trends, I'm here to help make the digital world safer.
              </motion.p>
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 justify-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6, duration: 0.6 }}
              >
                <Button 
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 text-lg hover:from-cyan-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
                  size="lg"
                >
                  <Mail className="mr-2 h-5 w-5" />
                  Start a Conversation
                </Button>
                <Button 
                  variant="outline"
                  className="border-2 border-cyan-400 text-cyan-400 px-8 py-4 text-lg hover:bg-cyan-400/10 transform hover:scale-105 transition-all duration-300"
                  size="lg"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Quick Chat
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Contact;
