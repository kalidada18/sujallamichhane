
import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter, Mail, ArrowLeft, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";
import { Checkbox } from "@/components/ui/checkbox";

const Contact = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isHuman, setIsHuman] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleHumanVerification = (checked: boolean) => {
    setIsHuman(checked);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Error",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }

    // Validate human verification
    if (!isHuman) {
      toast({
        title: "Error",
        description: "Please confirm you are human",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // In a real application, this would be an API call to your server
      console.log("Form submitted:", { ...formData });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Success notification
      toast({
        title: "Message sent successfully",
        description: "I'll get back to you as soon as possible!",
      });
      
      // Reset form
      setFormData({ name: "", email: "", message: "" });
      setIsHuman(false);
      
    } catch (error) {
      toast({
        title: "Failed to send message",
        description: "Please try again later",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A1020] text-white py-20 px-4">
      <div className="container mx-auto max-w-4xl">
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

        <div className="grid md:grid-cols-2 gap-10 mb-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-[#0c1428] p-6 rounded-lg"
          >
            <h2 className="text-2xl font-semibold mb-6 text-cyber-accent">Send Me a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block mb-2 text-sm font-medium text-cyber-light">Name</label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your name"
                  className="bg-[#0A1020] border-cyber-accent/30 focus:border-cyber-accent text-white"
                />
              </div>
              <div>
                <label htmlFor="email" className="block mb-2 text-sm font-medium text-cyber-light">Email</label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your.email@example.com"
                  className="bg-[#0A1020] border-cyber-accent/30 focus:border-cyber-accent text-white"
                />
              </div>
              <div>
                <label htmlFor="message" className="block mb-2 text-sm font-medium text-cyber-light">Message</label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Your message here..."
                  className="bg-[#0A1020] border-cyber-accent/30 focus:border-cyber-accent text-white min-h-[120px]"
                />
              </div>
              
              <div className="mt-4 flex items-center space-x-2">
                <Checkbox 
                  id="human-verification" 
                  checked={isHuman}
                  onCheckedChange={handleHumanVerification}
                  className="data-[state=checked]:bg-cyber-accent data-[state=checked]:border-cyber-accent"
                />
                <label
                  htmlFor="human-verification"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  I confirm I am human and not a robot
                </label>
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-cyber-accent text-black hover:bg-cyber-accent/90"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-cyber-dark border-t-transparent"></span>
                    Sending...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Send className="h-4 w-4" />
                    Send Message
                  </div>
                )}
              </Button>
            </form>
          </motion.div>
          
          {/* Social Links */}
          <div className="space-y-4">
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
    </div>
  );
};

export default Contact;
