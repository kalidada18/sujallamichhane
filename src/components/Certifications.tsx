import { motion } from "framer-motion";
import { ExternalLink, Award, Clock } from "lucide-react";

const certifications = [
  {
    title: "Certified Ethical Hacker v13",
    issuer: "EC-Council",
    date: "2025",
    link: "https://aspen.eccouncil.org/VerifyBadge?type=certification&a=nEI28zcR8yxjDlK2RqEz5EIz5r8U3WnN37dtOUzwguU=",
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
    title: "Junior Cybersecurity Analyst",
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
    title: "FortiGate 7.4 Operator",
    issuer: "Fortinet",
    date: "2024",
    link: "https://www.credly.com/badges/044f674e-5897-486a-bca5-04bf264dd5d6/linked_in_profile"
  }
];

const inProgress = [
  {
    title: "OSCP",
    issuer: "Offensive Security",
  }
];

export const Certifications = () => {
  return (
    <section className="py-12 sm:py-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12 px-4"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-muted-foreground text-xs font-medium mb-4">
          <Award className="w-3.5 h-3.5" />
          Credentials
        </div>
        
        <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-3">
          Certifications
        </h2>
        
        <p className="text-muted-foreground text-sm max-w-md mx-auto">
          Industry-recognized certifications in cybersecurity and networking.
        </p>
      </motion.div>

      <div className="max-w-3xl mx-auto px-4">
        {/* In Progress */}
        {inProgress.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">Currently Pursuing</p>
            <div className="flex flex-wrap gap-2">
              {inProgress.map((cert) => (
                <div
                  key={cert.title}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-amber-500/5 border border-amber-500/20 text-sm"
                >
                  <Clock className="w-3.5 h-3.5 text-amber-500" />
                  <span className="font-medium text-foreground">{cert.title}</span>
                  <span className="text-muted-foreground">• {cert.issuer}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Completed */}
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">Completed</p>
          
          <div className="grid gap-2">
            {certifications.map((cert, index) => (
              <motion.a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                key={cert.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03, duration: 0.3 }}
                className="group flex items-center justify-between p-4 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-accent/30 transition-all duration-200"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {cert.issuer} • {cert.date}
                  </p>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors flex-shrink-0 ml-4" />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 pt-6 border-t border-border flex items-center justify-center gap-6 text-center"
        >
          <div>
            <p className="text-2xl font-semibold text-foreground">{certifications.length}</p>
            <p className="text-xs text-muted-foreground">Completed</p>
          </div>
          <div className="w-px h-8 bg-border" />
          <div>
            <p className="text-2xl font-semibold text-foreground">{inProgress.length}</p>
            <p className="text-xs text-muted-foreground">In Progress</p>
          </div>
          <div className="w-px h-8 bg-border" />
          <div>
            <p className="text-2xl font-semibold text-foreground">4</p>
            <p className="text-xs text-muted-foreground">Issuers</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
