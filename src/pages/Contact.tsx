import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
import { SEOBreadcrumb } from "@/components/SEOBreadcrumb";
import { SEOHead } from "@/components/SEOHead";
import { HackerToast } from "@/components/HackerToast";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address")
    .max(255, "Email must be less than 255 characters")
    .refine(
      (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        return emailRegex.test(email);
      },
      { message: "Please enter a valid email with a real domain" }
    ),
  subject: z.string().trim().max(150, "Subject must be less than 150 characters").optional(),
  message: z.string().trim().min(1, "Message is required").max(1000, "Message must be less than 1000 characters"),
  honeypot: z.string().max(0, "Invalid submission"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const RATE_LIMIT_KEY = "contact_form_last_submission";
const RATE_LIMIT_DURATION = 60000;
const MIN_TIME_ON_PAGE = 3000;

// Confetti particle component
const ConfettiParticle = ({ delay, index }: { delay: number; index: number }) => {
  const colors = ['#6366f1', '#8b5cf6', '#a855f7', '#ec4899', '#f43f5e', '#22c55e', '#eab308'];
  const color = colors[index % colors.length];
  const randomX = (Math.random() - 0.5) * 400;
  const randomY = -Math.random() * 300 - 100;
  const randomRotation = Math.random() * 720 - 360;
  const size = Math.random() * 8 + 4;
  
  return (
    <motion.div
      className="absolute rounded-sm"
      style={{ 
        backgroundColor: color,
        width: size,
        height: size * 0.6,
        left: '50%',
        bottom: '100%'
      }}
      initial={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
      animate={{ 
        opacity: [1, 1, 0],
        x: randomX,
        y: randomY,
        rotate: randomRotation,
        scale: [1, 1.2, 0.5]
      }}
      transition={{ 
        duration: 1.5,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
    />
  );
};

const Contact = () => {
  const navigate = useNavigate();
  const [isSending, setIsSending] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showHackerToast, setShowHackerToast] = useState(false);
  const pageLoadTime = useRef(Date.now());
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { honeypot: "" }
  });

  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Sujal Lamichhane",
    "description": "Get in touch with Sujal Lamichhane for cybersecurity consultations, collaborations, or inquiries.",
    "mainEntity": {
      "@type": "Person",
      "@id": "https://sujalamichhane.com.np/#person",
      "name": "Sujal Lamichhane",
      "email": "lamichhanesujal18@gmail.com",
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "Professional Inquiry",
        "availableLanguage": ["English", "Nepali"]
      }
    }
  };

  const onSubmit = async (data: ContactFormData) => {
    const lastSubmission = localStorage.getItem(RATE_LIMIT_KEY);
    if (lastSubmission) {
      const timeSinceLastSubmission = Date.now() - parseInt(lastSubmission);
      if (timeSinceLastSubmission < RATE_LIMIT_DURATION) {
        const remainingTime = Math.ceil((RATE_LIMIT_DURATION - timeSinceLastSubmission) / 1000);
        toast({ title: "Please wait", description: `You can send another message in ${remainingTime} seconds.`, variant: "destructive" });
        return;
      }
    }

    const timeOnPage = Date.now() - pageLoadTime.current;
    if (timeOnPage < MIN_TIME_ON_PAGE) {
      toast({ title: "Submission too fast", description: "Please take a moment to fill out the form properly.", variant: "destructive" });
      return;
    }

    if (data.honeypot) return;

    setIsSending(true);
    
    try {
      const templateParams = {
        from_name: data.name,
        from_email: data.email,
        subject: data.subject || "No subject",
        message: data.message,
        to_email: "lamichhanesujal18@gmail.com",
      };

      await emailjs.send("service_dz53e8r", "template_ofdxohk", templateParams, "_EzakFCpZXcRHce0W");

      localStorage.setItem(RATE_LIMIT_KEY, Date.now().toString());
      setShowSuccess(true);
      setShowConfetti(true);
      setShowHackerToast(true);
      reset();
      setTimeout(() => {
        setShowSuccess(false);
        setShowConfetti(false);
      }, 3000);
    } catch (error) {
      console.error("Failed to send email:", error);
      toast({ title: "Failed to send message", description: "Please try again or contact me directly via email.", variant: "destructive" });
    } finally {
      setIsSending(false);
    }
  };
  
  const socialLinks = [
    { icon: <Instagram className="h-5 w-5" />, url: "https://www.instagram.com/sujallamichhane_", label: "Instagram", username: "@sujallamichhane_" },
    { icon: <Facebook className="h-5 w-5" />, url: "https://www.facebook.com/share/191jnCtAt5/", label: "Facebook", username: "Sujal Lamichhane" },
    { icon: <Twitter className="h-5 w-5" />, url: "https://x.com/sujalsixnine", label: "X (Twitter)", username: "@sujalsixnine" },
    { icon: <Linkedin className="h-5 w-5" />, url: "https://www.linkedin.com/in/sujal-lamichhane/", label: "LinkedIn", username: "Sujal Lamichhane" }
  ];

  const contactInfo = [
    { icon: <MapPin className="h-5 w-5" />, title: "Location", info: "Chitwan, Nepal" },
    { icon: <Clock className="h-5 w-5" />, title: "Response Time", info: "Within 24 hours" },
    { icon: <Coffee className="h-5 w-5" />, title: "Collaboration", info: "Open for projects" }
  ];

  return (
    <>
      <HackerToast 
        show={showHackerToast} 
        onClose={() => setShowHackerToast(false)}
        title="Message sent successfully!"
        description="I'll get back to you within 24 hours."
      />
    <div className="min-h-screen bg-background relative overflow-hidden">
      <SEOHead
        title="Contact | Sujal Lamichhane (CEH) - Get in Touch"
        description="Contact Sujal Lamichhane for cybersecurity consultations, penetration testing services, or professional collaborations. Response within 24 hours."
        canonicalPath="/contact"
        jsonLd={contactJsonLd}
      />
      
      {/* Background elements */}
      <div className="absolute inset-0 dotted-grid-bg opacity-50" />
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[80px] pointer-events-none" />
      
      <Navigation />
      
      <div className="container mx-auto px-4 pt-24 sm:pt-28 pb-16 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <SEOBreadcrumb />
          <Button variant="ghost" className="text-muted-foreground hover:text-foreground hover:bg-muted" onClick={() => navigate(-1)}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back
          </Button>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-foreground">Let's Connect</h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Ready to collaborate on cybersecurity projects? I'm always excited to connect.
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }} className="grid grid-cols-3 gap-3 sm:gap-4 mb-10 max-w-2xl mx-auto">
          {contactInfo.map((item, index) => (
            <motion.div key={item.title} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
              className="bg-card/80 backdrop-blur-sm border border-border rounded-xl p-3 sm:p-4 text-center hover:shadow-sm transition-all duration-300">
              <div className="inline-flex p-2 rounded-full bg-muted text-foreground mb-2">{item.icon}</div>
              <h3 className="font-medium text-foreground text-sm mb-0.5">{item.title}</h3>
              <p className="text-muted-foreground text-xs">{item.info}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact Form */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.5 }} className="max-w-xl mx-auto mb-12">
          <div className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-full bg-foreground text-background">
                <Send className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">Send a Message</h2>
                <p className="text-muted-foreground text-sm">I'll respond within 24 hours</p>
              </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name" className="text-foreground text-sm mb-1.5 flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5" />Name
                  </Label>
                  <Input 
                    id="name" 
                    {...register("name")} 
                    placeholder="Your name" 
                    className="bg-background border-border text-foreground h-10 text-sm" 
                  />
                  {errors.name && <p className="text-destructive text-xs mt-1">{errors.name.message}</p>}
                </div>

                <div>
                  <Label htmlFor="email" className="text-foreground text-sm mb-1.5 flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5" />Email
                  </Label>
                  <Input 
                    id="email" 
                    type="email" 
                    {...register("email")} 
                    placeholder="your@email.com" 
                    className="bg-background border-border text-foreground h-10 text-sm" 
                  />
                  {errors.email && <p className="text-destructive text-xs mt-1">{errors.email.message}</p>}
                </div>
              </div>

              <div>
                <Label htmlFor="subject" className="text-foreground text-sm mb-1.5 flex items-center gap-1.5">
                  <MessageCircle className="h-3.5 w-3.5" />Subject (Optional)
                </Label>
                <Input 
                  id="subject" 
                  {...register("subject")} 
                  placeholder="What's this about?" 
                  className="bg-background border-border text-foreground h-10 text-sm" 
                />
              </div>

              <div>
                <Label htmlFor="message" className="text-foreground text-sm mb-1.5 flex items-center gap-1.5">
                  <Send className="h-3.5 w-3.5" />Message
                </Label>
                <Textarea 
                  id="message" 
                  {...register("message")} 
                  placeholder="Your message here..." 
                  rows={5} 
                  className="bg-background border-border text-foreground resize-none text-sm" 
                />
                {errors.message && <p className="text-destructive text-xs mt-1">{errors.message.message}</p>}
              </div>

              <div className="hidden" aria-hidden="true">
                <Input {...register("honeypot")} tabIndex={-1} autoComplete="off" />
              </div>

              <div className="relative">
                {/* Confetti container */}
                <AnimatePresence>
                  {showConfetti && (
                    <div className="absolute inset-0 pointer-events-none overflow-visible z-50">
                      {[...Array(40)].map((_, i) => (
                        <ConfettiParticle key={i} delay={i * 0.02} index={i} />
                      ))}
                    </div>
                  )}
                </AnimatePresence>
                
                <Button 
                  type="submit" 
                  disabled={isSending || showSuccess} 
                  className="w-full bg-foreground hover:bg-foreground/90 text-background font-medium py-5 text-sm rounded-xl transition-all duration-300 overflow-hidden relative"
                >
                <AnimatePresence mode="wait">
                  {showSuccess ? (
                    <motion.div 
                      key="success"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="flex items-center justify-center relative"
                    >
                      {/* Success sparkles */}
                      {[...Array(6)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute"
                          initial={{ scale: 0, opacity: 1 }}
                          animate={{ 
                            scale: [0, 1, 0],
                            opacity: [1, 1, 0],
                            x: [0, (i % 2 === 0 ? 1 : -1) * (20 + i * 10)],
                            y: [0, -15 - i * 5]
                          }}
                          transition={{ duration: 0.6, delay: i * 0.05 }}
                        >
                          <Sparkles className="h-3 w-3 text-background/60" />
                        </motion.div>
                      ))}
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 200, damping: 10 }}
                      >
                        <CheckCircle2 className="mr-2 h-5 w-5" />
                      </motion.div>
                      <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        Message Sent!
                      </motion.span>
                    </motion.div>
                  ) : isSending ? (
                    <motion.div 
                      key="sending"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center justify-center relative"
                    >
                      {/* Rocket trail particles */}
                      {[...Array(5)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute rounded-full bg-background/40"
                          style={{ width: 4 - i * 0.5, height: 4 - i * 0.5 }}
                          animate={{
                            x: [-10 - i * 8, -30 - i * 15],
                            y: [10 + i * 8, 30 + i * 15],
                            opacity: [0.8, 0],
                            scale: [1, 0.3]
                          }}
                          transition={{
                            duration: 0.8,
                            repeat: Infinity,
                            delay: i * 0.1,
                            ease: "easeOut"
                          }}
                        />
                      ))}
                      
                      {/* Animated rocket */}
                      <motion.div
                        animate={{ 
                          y: [0, -3, 0],
                          x: [0, 1, 0],
                          rotate: [45, 42, 48, 45]
                        }}
                        transition={{ 
                          duration: 0.5, 
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        className="mr-2"
                      >
                        <Rocket className="h-5 w-5" />
                      </motion.div>
                      
                      {/* Animated dots */}
                      <span className="flex items-center">
                        Sending
                        {[0, 1, 2].map((i) => (
                          <motion.span
                            key={i}
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              delay: i * 0.2
                            }}
                          >
                            .
                          </motion.span>
                        ))}
                      </span>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="default"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center justify-center group"
                    >
                      <motion.div
                        className="mr-2"
                        whileHover={{ x: 3, y: -3 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <Send className="h-4 w-4" />
                      </motion.div>
                      Send Message
                    </motion.div>
                  )}
                </AnimatePresence>
                </Button>
              </div>
            </form>

            <p className="text-muted-foreground text-xs text-center mt-4 flex items-center justify-center gap-1.5">
              <CheckCircle2 className="h-3 w-3 text-green-500" />
              Protected by spam prevention
            </p>
          </div>
        </motion.div>

        {/* Social Links */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.5 }} className="max-w-2xl mx-auto">
          <h2 className="text-lg font-semibold text-foreground text-center mb-6">Connect on Social Media</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {socialLinks.map((link, index) => (
              <motion.a 
                key={link.label} 
                href={link.url} 
                target="_blank" 
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: 0.6 + index * 0.1, duration: 0.3 }}
                whileHover={{ y: -2 }}
                className="bg-card/80 backdrop-blur-sm border border-border p-4 rounded-xl hover:shadow-sm hover:border-foreground/20 transition-all duration-300 text-center group"
              >
                <div className="flex justify-center mb-2 text-foreground group-hover:scale-110 transition-transform">{link.icon}</div>
                <h3 className="font-medium text-foreground text-sm">{link.label}</h3>
                <p className="text-muted-foreground text-xs">{link.username}</p>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
    </>
  );
};

export default Contact;
