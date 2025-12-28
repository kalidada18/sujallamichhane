
import { motion } from "framer-motion";
import { BadgeCheck, ExternalLink, Clock, Medal } from "lucide-react";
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
    title: "Certified Ethical Hacker v13",
    issuer: "EC-Council",
    date: "2025",
    link: "https://aspen.eccouncil.org/VerifyBadge?type=certification&a=nEI28zcR8yxjDlK2RqEz5EIz5r8U3WnN37dtOUzwguU=",
    status: "completed"
  },
  {
    title: "ISO/IEC 27001:2022 Lead Auditor",
    issuer: "Mastermind Assurance",
    date: "2025",
    link: "https://www.credly.com/badges/a95980f8-bb8c-42e6-a915-60d04369ea46/",
    status: "completed"
  },
  {
    title: "Fortinet Certified Associate Cybersecurity",
    issuer: "Fortinet",
    date: "2024",
    link: "https://www.credly.com/badges/9bc1df77-e415-4dc3-8db8-8210a0437633/linked_in_profile",
    status: "completed"
  },
  {
    title: "Junior Cybersecurity Analyst Career Path",
    issuer: "Cisco",
    date: "2024",
    link: "https://www.credly.com/badges/a12232cc-d265-4028-b230-07b8a08b62b0/linked_in_profile",
    status: "completed"
  },
  {
    title: "Cyber Threat Management",
    issuer: "Cisco",
    date: "2024",
    link: "https://www.credly.com/badges/4acab3a6-4433-4be3-af45-356bb0742905/linked_in_profile",
    status: "completed"
  },
  {
    title: "Ethical Hacker",
    issuer: "Cisco",
    date: "2024",
    link: "https://www.credly.com/badges/c72a03fc-63f4-40f9-932b-fac4528e338a/linked_in_profile",
    status: "completed"
  },
  {
    title: "Network Defense",
    issuer: "Cisco",
    date: "2024",
    link: "https://www.credly.com/badges/9474ea0c-6627-430c-b43e-8900ea565901/linked_in_profile",
    status: "completed"
  },
  {
    title: "Fortinet FortiGate 7.4 Operator",
    issuer: "Fortinet",
    date: "2024",
    link: "https://www.credly.com/badges/044f674e-5897-486a-bca5-04bf264dd5d6/linked_in_profile",
    status: "completed"
  }
];

export const Certifications = () => {
  return (
    <motion.section 
      className="py-8"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-foreground mb-4">Certifications & Achievements</h2>
          <p className="text-muted-foreground">Showcasing my commitment to cybersecurity excellence</p>
          <div className="w-24 h-1 bg-foreground mx-auto mt-6 rounded-full"></div>
        </motion.div>

        {/* In Progress Certifications */}
        <div className="mb-12">
          <motion.h3 
            className="text-xl font-semibold text-foreground mb-6 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            In Progress
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {inProgressCerts.map((cert, index) => (
              <motion.div
                key={cert.title}
                className="relative"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-foreground/20 rounded-full" />
                <div className="bg-card border-2 border-foreground/20 p-6 ml-6 rounded-xl relative overflow-hidden hover:border-foreground/40 transition-all duration-300 shadow-soft">
                  <div className="absolute top-0 left-0 w-full h-1 bg-foreground" />
                  <div className="flex items-start gap-4">
                    <div className="bg-muted p-3 rounded-full">
                      <Medal className="h-6 w-6 text-foreground animate-pulse" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground mb-2">{cert.title}</h3>
                      <p className="text-muted-foreground mb-2">{cert.issuer}</p>
                      <div className="mt-4 flex items-center text-amber-600">
                        <motion.div
                          animate={{ rotateZ: [0, 360] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          className="mr-2"
                        >
                          <Clock className="h-4 w-4" />
                        </motion.div>
                        <span className="text-sm font-medium">In Progress</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Completed Certifications */}
        <div>
          <motion.h3 
            className="text-xl font-semibold text-foreground mb-6 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            Completed
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {certifications.map((cert, index) => (
              <motion.a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                key={cert.title}
                className="bg-card border border-border p-6 rounded-xl group cursor-pointer relative overflow-hidden hover:border-foreground/30 hover:shadow-medium transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                whileHover={{ y: -4 }}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-foreground" />
                <div className="flex items-start gap-4">
                  {cert.title === "Certified Ethical Hacker v13" ? (
                    <img src={cehLogo} alt="CEH Logo" className="h-8 w-8 object-contain flex-shrink-0 mt-1" />
                  ) : (
                    <BadgeCheck className="h-8 w-8 text-foreground mt-1 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-foreground group-hover:underline transition-colors duration-300">
                        {cert.title}
                      </h3>
                      <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300" />
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{cert.issuer}</p>
                    <p className="text-muted-foreground/60 text-sm mt-2">{cert.date}</p>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};
