import { motion } from "framer-motion";
import { BadgeCheck, ExternalLink, Clock, Medal, Award } from "lucide-react";
import cehLogo from "@/assets/ceh-logo.png";

const inProgressCerts = [
  {
    title: "Offensive Security Certified Professional (OSCP)",
    issuer: "Offensive Security",
    status: "in-progress"
  }
];

const certifications = [
  {
    title: "Certified Ethical Hacker (CEH)",
    issuer: "EC-Council",
    date: "2025",
    link: "https://aspen.eccouncil.org/VerifyBadge?type=certification&a=nEI28zcR8yxjDlK2RqEz5EIz5r8U3WnN37dtOUzwguU=",
    featured: true
  },
  {
    title: "ISO/IEC 27001:2022 Lead Auditor",
    issuer: "Mastermind Assurance",
    date: "2025",
    link: "https://www.credly.com/badges/a95980f8-bb8c-42e6-a915-60d04369ea46/"
  },
  {
    title: "Fortinet Certified Associate Cybersecurity",
    issuer: "Fortinet",
    date: "2024",
    link: "https://www.credly.com/badges/9bc1df77-e415-4dc3-8db8-8210a0437633/linked_in_profile"
  },
  {
    title: "Junior Cybersecurity Analyst Career Path",
    issuer: "Cisco",
    date: "2024",
    link: "https://www.credly.com/badges/a12232cc-d265-4028-b230-07b8a08b62b0/linked_in_profile"
  },
  {
    title: "Cyber Threat Management",
    issuer: "Cisco",
    date: "2024",
    link: "https://www.credly.com/badges/4acab3a6-4433-4be3-af45-356bb0742905/linked_in_profile"
  },
  {
    title: "Ethical Hacker",
    issuer: "Cisco",
    date: "2024",
    link: "https://www.credly.com/badges/c72a03fc-63f4-40f9-932b-fac4528e338a/linked_in_profile"
  },
  {
    title: "Network Defense",
    issuer: "Cisco",
    date: "2024",
    link: "https://www.credly.com/badges/9474ea0c-6627-430c-b43e-8900ea565901/linked_in_profile"
  },
  {
    title: "Fortinet FortiGate 7.4 Operator",
    issuer: "Fortinet",
    date: "2024",
    link: "https://www.credly.com/badges/044f674e-5897-486a-bca5-04bf264dd5d6/linked_in_profile"
  }
];

export const Certifications = () => {
  return (
    <motion.section 
      className="py-8 sm:py-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-4xl mx-auto mb-12 sm:mb-16 px-4"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="h-12 w-12 rounded-2xl border border-accent/20 flex items-center justify-center" style={{ background: 'hsl(var(--accent) / 0.08)' }}>
            <Award className="w-5 h-5 text-accent" />
          </div>
          <span className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">Professional Credentials</span>
        </div>
        
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-foreground tracking-tight lowercase font-display mb-4">
          certifications<span className="text-accent">.</span>
        </h1>
        
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl leading-relaxed">
          Industry-recognized certifications demonstrating commitment to cybersecurity excellence.
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto px-4">
        {/* In Progress Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Currently Pursuing</span>
            <div className="h-px flex-1 bg-border" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {inProgressCerts.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <motion.div 
                  className="glass-section p-5 sm:p-6 border-dashed transition-all duration-300"
                  style={{ borderColor: 'hsl(var(--warning) / 0.3)' }}
                  whileHover={{ y: -2 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl border" style={{ background: 'hsl(var(--warning) / 0.08)', borderColor: 'hsl(var(--warning) / 0.2)' }}>
                      <Medal className="w-6 h-6" style={{ color: 'hsl(var(--warning))' }} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-foreground mb-1">{cert.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{cert.issuer}</p>
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold" style={{ background: 'hsl(var(--warning) / 0.08)', borderColor: 'hsl(var(--warning) / 0.2)', color: 'hsl(var(--warning))' }}>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        >
                          <Clock className="w-3.5 h-3.5" />
                        </motion.div>
                        <span>In Progress</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Completed Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Completed</span>
            <div className="h-px flex-1 bg-border" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <motion.a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="group focus:outline-none focus-visible:outline-none"
              >
                <motion.div 
                  className={`glass-section p-5 sm:p-6 transition-all duration-300 h-full ${
                    cert.featured ? 'border-accent/30 hover:border-accent/60' : 'hover:border-accent/20'
                  }`}
                  whileHover={{ y: -3, scale: 1.01 }}
                >
                  {/* Top accent line for featured */}
                  {cert.featured && (
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent via-accent/60 to-transparent rounded-t-2xl" />
                  )}
                  
                  <div className="flex items-start gap-4">
                    {cert.featured ? (
                      <img src={cehLogo} alt="CEH Logo" className="h-10 w-10 object-contain flex-shrink-0" />
                    ) : (
                      <div className="p-2.5 rounded-xl border border-foreground/8 group-hover:border-accent/20 transition-colors" style={{ background: 'hsl(var(--card) / 0.5)' }}>
                        <BadgeCheck className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
                      </div>
                    )}
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-base font-bold text-foreground group-hover:text-accent transition-colors leading-tight">
                          {cert.title}
                        </h3>
                        <ExternalLink className="w-4 h-4 text-muted-foreground/40 group-hover:text-accent transition-all flex-shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <p className="text-sm text-muted-foreground mt-1.5">{cert.issuer}</p>
                      <p className="text-xs text-muted-foreground/50 mt-1">{cert.date}</p>
                    </div>
                  </div>
                </motion.div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-12 sm:mt-16"
        >
          <div className="glass-section p-6 grid grid-cols-3 gap-4">
            {[
              { label: "Certifications", value: "8+" },
              { label: "Issuers", value: "5" },
              { label: "In Progress", value: "1" },
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + idx * 0.1 }}
              >
                <p className="text-2xl sm:text-3xl font-black text-foreground font-display">{stat.value}</p>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};
