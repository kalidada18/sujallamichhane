
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter, ArrowLeft, Linkedin, MessageCircle, Send, MapPin, Clock, Coffee, Mail, User, Rocket, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import emailjs from "@emailjs/browser";
import { toast } from "@/hooks/use-toast";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Invalid email address").max(255, "Email must be less than 255 characters").refine(
    (email) => email.toLowerCase().endsWith("@gmail.com"),
    { message: "Only Gmail addresses are accepted" }
  ),
  subject: z.string().trim().max(150, "Subject must be less than 150 characters").optional(),
  message: z.string().trim().min(1, "Message is required").max(1000, "Message must be less than 1000 characters"),
  honeypot: z.string().max(0, "Invalid submission"), // Honeypot field - must be empty
});

type ContactFormData = z.infer<typeof contactSchema>;

const RATE_LIMIT_KEY = "contact_form_last_submission";
const RATE_LIMIT_DURATION = 60000; // 1 minute
const MIN_TIME_ON_PAGE = 3000; // 3 seconds

const Contact = () => {
  const navigate = useNavigate();
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const pageLoadTime = useRef(Date.now());
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      honeypot: "", // Initialize honeypot field
    }
  });

  useEffect(() => {
    document.title = "Contact | Sujal Lamichhane (CEH) - Get in Touch";
    window.scrollTo(0, 0);
  }, []);

  const onSubmit = async (data: ContactFormData) => {
    // Rate limiting check
    const lastSubmission = localStorage.getItem(RATE_LIMIT_KEY);
    if (lastSubmission) {
      const timeSinceLastSubmission = Date.now() - parseInt(lastSubmission);
      if (timeSinceLastSubmission < RATE_LIMIT_DURATION) {
        const remainingTime = Math.ceil((RATE_LIMIT_DURATION - timeSinceLastSubmission) / 1000);
        toast({
          title: "Please wait",
          description: `You can send another message in ${remainingTime} seconds.`,
          variant: "destructive",
        });
        return;
      }
    }

    // Time-based validation (prevent instant bot submissions)
    const timeOnPage = Date.now() - pageLoadTime.current;
    if (timeOnPage < MIN_TIME_ON_PAGE) {
      toast({
        title: "Submission too fast",
        description: "Please take a moment to fill out the form properly.",
        variant: "destructive",
      });
      return;
    }

    // Honeypot check
    if (data.honeypot) {
      // Silent fail - likely a bot
      console.warn("Honeypot field filled - possible spam");
      return;
    }

    setIsSending(true);
    
    try {
      const templateParams = {
        from_name: data.name,
        from_email: data.email,
        subject: data.subject || "No subject",
        message: data.message,
        to_email: "lamichhanesujal18@gmail.com",
      };

      await emailjs.send(
        "service_dz53e8r",
        "template_ofdxohk",
        templateParams,
        "_EzakFCpZXcRHce0W"
      );

      // Store submission time for rate limiting
      localStorage.setItem(RATE_LIMIT_KEY, Date.now().toString());

      // Show success animation
      setShowSuccess(true);
      
      toast({
        title: "Message sent successfully!",
        description: "I'll get back to you within 24 hours.",
      });

      reset();
      
      // Reset success animation after 3 seconds
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error("Failed to send email:", error);
      toast({
        title: "Failed to send message",
        description: "Please try again or contact me directly via email.",
        variant: "destructive",
      });
    } finally {
      setIsSending(false);
    }
  };
  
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
      info: "Chitwan, Nepal",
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

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="max-w-2xl mx-auto mb-16"
        >
          <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500">
                <Send className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Send Me a Message</h2>
                <p className="text-gray-400 text-sm">I'll respond within 24 hours</p>
              </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <Label htmlFor="name" className="text-white mb-2 flex items-center gap-2">
                  <User className="h-4 w-4 text-cyan-400" />
                  Name
                </Label>
                <Input
                  id="name"
                  {...register("name")}
                  placeholder="Your full name"
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-cyan-400 focus:ring-cyan-400"
                />
                {errors.name && (
                  <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="email" className="text-white mb-2 flex items-center gap-2">
                  <Mail className="h-4 w-4 text-cyan-400" />
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  {...register("email")}
                  placeholder="your.email@example.com"
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-cyan-400 focus:ring-cyan-400"
                />
                {errors.email && (
                  <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="subject" className="text-white mb-2 flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-cyan-400" />
                  Subject (Optional)
                </Label>
                <Input
                  id="subject"
                  {...register("subject")}
                  placeholder="What's this about?"
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-cyan-400 focus:ring-cyan-400"
                />
                {errors.subject && (
                  <p className="text-red-400 text-sm mt-1">{errors.subject.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="message" className="text-white mb-2 flex items-center gap-2">
                  <Send className="h-4 w-4 text-cyan-400" />
                  Message
                </Label>
                <Textarea
                  id="message"
                  {...register("message")}
                  placeholder="Your message here..."
                  rows={6}
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-cyan-400 focus:ring-cyan-400 resize-none"
                />
                {errors.message && (
                  <p className="text-red-400 text-sm mt-1">{errors.message.message}</p>
                )}
              </div>

              {/* Honeypot field - hidden from users */}
              <div className="hidden" aria-hidden="true">
                <Input
                  {...register("honeypot")}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="relative">
                <Button
                  type="submit"
                  disabled={isSending || showSuccess}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold py-6 text-base relative overflow-hidden"
                >
                  {showSuccess ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="flex items-center"
                    >
                      <CheckCircle2 className="mr-2 h-5 w-5" />
                      Message Sent!
                    </motion.div>
                  ) : isSending ? (
                    <div className="flex items-center justify-center">
                      <motion.div
                        animate={{ 
                          y: [0, -30, -30, 0],
                          opacity: [1, 1, 0, 0]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        className="mr-2"
                      >
                        <Rocket className="h-6 w-6 rotate-45" />
                      </motion.div>
                      <span>Launching Message...</span>
                      
                      {/* Particle effects */}
                      {[...Array(6)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute bottom-0 left-1/2"
                          initial={{ y: 0, x: 0, opacity: 1 }}
                          animate={{
                            y: [0, -50],
                            x: [(i - 3) * 10, (i - 3) * 30],
                            opacity: [1, 0],
                          }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            delay: i * 0.1,
                            ease: "easeOut"
                          }}
                        >
                          <Sparkles className="h-3 w-3 text-yellow-300" />
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      Send Message
                    </>
                  )}
                </Button>
                
                {/* Success animation overlay */}
                {showSuccess && (
                  <motion.div
                    className="absolute inset-0 pointer-events-none flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {[...Array(12)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute"
                        initial={{ scale: 0, x: 0, y: 0 }}
                        animate={{
                          scale: [0, 1, 1],
                          x: Math.cos((i * 30 * Math.PI) / 180) * 100,
                          y: Math.sin((i * 30 * Math.PI) / 180) * 100,
                          opacity: [1, 1, 0],
                        }}
                        transition={{
                          duration: 1.5,
                          ease: "easeOut",
                        }}
                      >
                        <Sparkles className="h-4 w-4 text-cyan-400" />
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </div>
            </form>
          </div>
        </motion.div>

        {/* Security Notice */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="max-w-2xl mx-auto mb-12 text-center"
        >
          <p className="text-gray-500 text-xs flex items-center justify-center gap-2">
            <CheckCircle2 className="h-3 w-3 text-green-500" />
            Protected by spam prevention and rate limiting. Your data is secure.
          </p>
        </motion.div>

        {/* Separator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="max-w-4xl mx-auto mb-12"
        >
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <span className="text-gray-400 text-sm">or connect via social media</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </div>
        </motion.div>

        {/* Social Links */}
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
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
                transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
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
      </div>
      
      <Footer />
    </div>
  );
};

export default Contact;
