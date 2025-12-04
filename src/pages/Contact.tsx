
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
  honeypot: z.string().max(0, "Invalid submission"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const RATE_LIMIT_KEY = "contact_form_last_submission";
const RATE_LIMIT_DURATION = 60000;
const MIN_TIME_ON_PAGE = 3000;

const Contact = () => {
  const navigate = useNavigate();
  const [isSending, setIsSending] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const pageLoadTime = useRef(Date.now());
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { honeypot: "" }
  });

  useEffect(() => {
    document.title = "Contact | Sujal Lamichhane (CEH) - Get in Touch";
    window.scrollTo(0, 0);
  }, []);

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
      toast({ title: "Message sent successfully!", description: "I'll get back to you within 24 hours." });
      reset();
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error("Failed to send email:", error);
      toast({ title: "Failed to send message", description: "Please try again or contact me directly via email.", variant: "destructive" });
    } finally {
      setIsSending(false);
    }
  };
  
  const socialLinks = [
    { icon: <Instagram className="h-6 w-6" />, url: "https://www.instagram.com/sujallamichhane_", label: "Instagram", username: "@sujallamichhane_", description: "Follow my cybersecurity journey" },
    { icon: <Facebook className="h-6 w-6" />, url: "https://www.facebook.com/share/191jnCtAt5/", label: "Facebook", username: "Sujal Lamichhane", description: "Connect and stay updated" },
    { icon: <Twitter className="h-6 w-6" />, url: "https://x.com/sujalsixnine", label: "X (Twitter)", username: "@sujalsixnine", description: "Real-time thoughts on cybersecurity" },
    { icon: <Linkedin className="h-6 w-6" />, url: "https://www.linkedin.com/in/sujal-lamichhane/", label: "LinkedIn", username: "Sujal Lamichhane", description: "Professional networking" }
  ];

  const contactInfo = [
    { icon: <MapPin className="h-5 w-5" />, title: "Location", info: "Chitwan, Nepal" },
    { icon: <Clock className="h-5 w-5" />, title: "Response Time", info: "Within 24 hours" },
    { icon: <Coffee className="h-5 w-5" />, title: "Collaboration", info: "Open for projects" }
  ];

  return (
    <div className="min-h-screen bg-background dotted-grid-bg">
      <Navigation />
      
      <div className="container mx-auto px-4 pt-24 sm:pt-28 pb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <Button variant="ghost" className="text-muted-foreground hover:text-foreground hover:bg-muted" onClick={() => navigate(-1)}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back
          </Button>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-12 sm:mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-foreground">Let's Connect</h1>
          <p className="text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Ready to collaborate on cybersecurity projects or discuss digital security? I'm always excited to connect.
          </p>
          <div className="flex items-center justify-center gap-2 mt-6">
            <MessageCircle className="h-5 w-5 text-foreground" />
            <span className="text-foreground text-sm font-medium">Available for consultation</span>
          </div>
        </motion.div>

        {/* Contact Info Cards */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }} className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-12 max-w-4xl mx-auto">
          {contactInfo.map((item, index) => (
            <motion.div key={item.title} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
              className="bg-card border border-border rounded-xl p-4 sm:p-6 text-center hover:shadow-medium transition-all duration-300">
              <div className="inline-flex p-3 rounded-full bg-foreground text-background mb-3">{item.icon}</div>
              <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.info}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact Form */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }} className="max-w-2xl mx-auto mb-16">
          <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-soft">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-full bg-foreground text-background"><Send className="h-6 w-6" /></div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Send Me a Message</h2>
                <p className="text-muted-foreground text-sm">I'll respond within 24 hours</p>
              </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <Label htmlFor="name" className="text-foreground mb-2 flex items-center gap-2"><User className="h-4 w-4" />Name</Label>
                <Input id="name" {...register("name")} placeholder="Your full name" className="bg-background border-border text-foreground" />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <Label htmlFor="email" className="text-foreground mb-2 flex items-center gap-2"><Mail className="h-4 w-4" />Email</Label>
                <Input id="email" type="email" {...register("email")} placeholder="your.email@gmail.com" className="bg-background border-border text-foreground" />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <Label htmlFor="subject" className="text-foreground mb-2 flex items-center gap-2"><MessageCircle className="h-4 w-4" />Subject (Optional)</Label>
                <Input id="subject" {...register("subject")} placeholder="What's this about?" className="bg-background border-border text-foreground" />
              </div>

              <div>
                <Label htmlFor="message" className="text-foreground mb-2 flex items-center gap-2"><Send className="h-4 w-4" />Message</Label>
                <Textarea id="message" {...register("message")} placeholder="Your message here..." rows={6} className="bg-background border-border text-foreground resize-none" />
                {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
              </div>

              <div className="hidden" aria-hidden="true"><Input {...register("honeypot")} tabIndex={-1} autoComplete="off" /></div>

              <div className="relative">
                <Button type="submit" disabled={isSending || showSuccess} className="w-full bg-foreground hover:bg-foreground/90 text-background font-semibold py-6 text-base rounded-xl">
                  {showSuccess ? (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center"><CheckCircle2 className="mr-2 h-5 w-5" />Message Sent!</motion.div>
                  ) : isSending ? (
                    <div className="flex items-center justify-center">
                      <motion.div animate={{ y: [0, -30, -30, 0], opacity: [1, 1, 0, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="mr-2">
                        <Rocket className="h-6 w-6 rotate-45" />
                      </motion.div>
                      <span>Launching Message...</span>
                    </div>
                  ) : (<><Send className="mr-2 h-5 w-5" />Send Message</>)}
                </Button>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Security Notice */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.6 }} className="max-w-2xl mx-auto mb-12 text-center">
          <p className="text-muted-foreground text-xs flex items-center justify-center gap-2">
            <CheckCircle2 className="h-3 w-3 text-green-500" />
            Protected by spam prevention and rate limiting. Your data is secure.
          </p>
        </motion.div>

        {/* Social Links */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.6 }} className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground text-center mb-8">Connect on Social Media</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {socialLinks.map((link, index) => (
              <motion.a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 + index * 0.1, duration: 0.4 }}
                whileHover={{ y: -4 }}
                className="bg-card border border-border p-5 rounded-xl hover:shadow-medium hover:border-foreground/30 transition-all duration-300 text-center group">
                <div className="flex justify-center mb-3 text-foreground group-hover:scale-110 transition-transform">{link.icon}</div>
                <h3 className="font-semibold text-foreground mb-1">{link.label}</h3>
                <p className="text-muted-foreground text-sm mb-2">{link.username}</p>
                <p className="text-muted-foreground text-xs">{link.description}</p>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
