import { motion } from "framer-motion";
import { ArrowRight, Shield, Terminal, Lock, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import sujalProfile from "@/assets/sujal-profile.webp";

export const HeroBento = () => {
  return (
    <section className="min-h-screen relative pt-24 pb-16 px-4 sm:px-6">
      {/* Subtle background */}
      <div className="absolute inset-0 dotted-grid-bg opacity-50" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-[minmax(140px,auto)]">
          
          {/* Main Hero Card - Large */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-8 md:row-span-2 bg-card/80 backdrop-blur-sm border border-border rounded-3xl p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden group"
          >
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              {/* Status badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50 border border-border mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-full w-full bg-green-500"></span>
                </span>
                <span className="text-xs text-muted-foreground font-medium">Available for opportunities</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4 tracking-tight">
                Sujal Lamichhane
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mb-6">
                Cybersecurity professional with 3+ years of experience in offensive & defensive security, threat analysis, and SOC operations.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3 relative z-10">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background font-medium hover:bg-foreground/90 transition-all"
              >
                Get in touch
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-foreground font-medium hover:bg-muted transition-all"
              >
                View work
              </Link>
            </div>
          </motion.div>

          {/* Profile Image Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-4 md:row-span-2 bg-card/80 backdrop-blur-sm border border-border rounded-3xl overflow-hidden relative group"
          >
            <img
              src={sujalProfile}
              alt="Sujal Lamichhane"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex items-center gap-2 text-sm text-foreground/80">
                <MapPin className="h-4 w-4" />
                <span>Kathmandu, Nepal</span>
              </div>
            </div>
          </motion.div>

          {/* Skills Quick View */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-4 bg-card/80 backdrop-blur-sm border border-border rounded-3xl p-6 flex flex-col justify-between group hover:border-accent/30 transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
              <Shield className="h-5 w-5 text-accent" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">Security Specialist</h3>
              <p className="text-sm text-muted-foreground">Penetration Testing • SOC Operations • Threat Intel</p>
            </div>
          </motion.div>

          {/* Terminal Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-4 bg-card/80 backdrop-blur-sm border border-border rounded-3xl p-6 flex flex-col justify-between group hover:border-primary/30 transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <Terminal className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">Red & Blue Team</h3>
              <p className="text-sm text-muted-foreground">Offensive Security • Defensive Operations</p>
            </div>
          </motion.div>

          {/* Certifications Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-span-4 bg-card/80 backdrop-blur-sm border border-border rounded-3xl p-6 flex flex-col justify-between group hover:border-green-500/30 transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center mb-4">
              <Lock className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">3+ Certifications</h3>
              <p className="text-sm text-muted-foreground">Industry recognized credentials</p>
            </div>
          </motion.div>

          {/* Contact CTA */}
          <motion.a
            href="mailto:contact@sujallamichhane.com.np"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="md:col-span-12 bg-gradient-to-r from-accent/10 via-primary/5 to-accent/10 backdrop-blur-sm border border-accent/20 rounded-3xl p-6 flex items-center justify-between group hover:border-accent/40 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <Mail className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Ready to collaborate?</p>
                <p className="text-lg font-semibold text-foreground">Let's build something secure together</p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-accent group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default HeroBento;
