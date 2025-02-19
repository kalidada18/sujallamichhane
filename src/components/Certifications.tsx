
import { motion } from "framer-motion";
import { Award, ExternalLink, Clock } from "lucide-react";
import { useState, useEffect } from "react";

const inProgressCerts = [
  {
    title: "Certified Ethical Hacker (CEH)",
    issuer: "EC-Council",
    expectedDate: "2024-06-15",
    status: "in-progress"
  },
  {
    title: "Offensive Security Certified Professional (OSCP)",
    issuer: "Offensive Security",
    expectedDate: "2024-08-30",
    status: "in-progress"
  }
];

const certifications = [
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
  },
  {
    title: "Fortinet Certified Associate Cybersecurity",
    issuer: "Fortinet",
    date: "2024",
    link: "https://www.credly.com/badges/9bc1df77-e415-4dc3-8db8-8210a0437633/linked_in_profile",
    status: "completed"
  },
  {
    title: "Digital Forensics Essentials (DFE)",
    issuer: "EC-Council",
    date: "2024",
    link: "https://codered.eccouncil.org/certificate/30e057d6-8b86-4bc7-9d41-c114b1b19988?logged=false",
    status: "completed"
  },
  {
    title: "Network Defense Essentials (NDE)",
    issuer: "EC-Council",
    date: "2024",
    link: "https://codered.eccouncil.org/certificate/00f76bdc-b630-42c7-b3d2-34f91b3e17e9?logged=false",
    status: "completed"
  },
  {
    title: "Ethical Hacking Essentials (EHE)",
    issuer: "EC-Council",
    date: "2024",
    link: "https://codered.eccouncil.org/certificate/8c3c96d3-de68-416c-a049-4108b2755c02?logged=false",
    status: "completed"
  },
  {
    title: "Maltego for Cybercrime Investigations",
    issuer: "Maltego",
    date: "2024",
    link: "https://mycourse.app/WkHvqGrW1LM5kxUM9",
    status: "completed"
  },
  {
    title: "Android Bug Bounty Hunting: Hunt Like a Rat",
    issuer: "EC-Council",
    date: "2024",
    link: "https://codered.eccouncil.org/certificate/9f551a8f-a8ca-4926-ae7e-0baaa556be5d?logged=true",
    status: "completed"
  },
  {
    title: "Cybersecurity for Businesses",
    issuer: "EC-Council",
    date: "2024",
    link: "https://codered.eccouncil.org/certificate/578e8617-694a-48ef-ba24-50f38f2c6b62?logged=true",
    status: "completed"
  }
];

const Timer = ({ targetDate }: { targetDate: string }) => {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(targetDate).getTime() - new Date().getTime();
      
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      
      return `${days}d ${hours}h`;
    };

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    setTimeLeft(calculateTimeLeft());

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex items-center gap-2 text-cyber-accent">
      <Clock className="h-4 w-4" />
      <span className="text-sm">{timeLeft}</span>
    </div>
  );
};

export const Certifications = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#0A1020] to-[#0c1428]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Certifications & Achievements</h2>
          <p className="text-cyber-light/60">Showcasing my commitment to cybersecurity excellence</p>
        </motion.div>

        {/* In Progress Certifications */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold text-cyber-accent mb-6 text-center">In Progress</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {inProgressCerts.map((cert, index) => (
              <motion.div
                key={cert.title}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyber-accent/20" />
                <div className="glass-card p-6 ml-6 rounded-lg relative overflow-hidden border-2 border-cyber-accent/30">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyber-purple via-cyber-accent to-cyber-blue" />
                  <div className="flex items-start gap-4">
                    <div className="bg-cyber-accent/10 p-3 rounded-full">
                      <Award className="h-6 w-6 text-cyber-accent animate-pulse" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white mb-2">{cert.title}</h3>
                      <p className="text-cyber-light/80 mb-2">{cert.issuer}</p>
                      <Timer targetDate={cert.expectedDate} />
                      <div className="mt-4 flex items-center text-cyber-gold">
                        <motion.div
                          animate={{
                            y: [0, -5, 0],
                            rotateY: [0, 180, 360]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          className="mr-2"
                        >
                          <Clock className="h-4 w-4" />
                        </motion.div>
                        <span className="text-sm">In Progress</span>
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
          <h3 className="text-xl font-semibold text-white mb-6 text-center">Completed</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {certifications.map((cert, index) => (
              <motion.a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                key={cert.title}
                className="glass-card p-6 rounded-lg group cursor-pointer relative overflow-hidden hover:scale-[1.02] transition-transform duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyber-purple via-cyber-accent to-cyber-blue" />
                <div className="flex items-start gap-4">
                  <Award className="h-8 w-8 text-cyber-accent group-hover:text-cyber-gold transition-colors duration-300 mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-white group-hover:text-cyber-accent transition-colors duration-300">
                        {cert.title}
                      </h3>
                      <ExternalLink className="h-4 w-4 text-cyber-light/40 group-hover:text-cyber-accent transition-colors duration-300" />
                    </div>
                    <p className="text-sm text-cyber-light/60 mt-1">{cert.issuer}</p>
                    <p className="text-cyber-light/40 text-sm mt-2">{cert.date}</p>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
