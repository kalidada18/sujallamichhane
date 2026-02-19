import { useEffect } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import profileImage from "@/assets/sujal-profile.jpg";

const AboutPage = () => {
  useEffect(() => {
    document.title = "About - Sujal Lamichhane | Cybersecurity Professional";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-28 sm:pt-32 pb-16 sm:pb-24">
        <div className="responsive-container">
          <div className="max-w-3xl mx-auto">

            {/* Profile photo */}
            <motion.div
              className="flex justify-center mb-10"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <img
                src={profileImage}
                alt="Sujal Lamichhane - Certified Ethical Hacker and Cybersecurity Professional"
                className="w-40 h-40 sm:w-48 sm:h-48 rounded-full object-cover border-2 border-accent/30"
                loading="eager"
              />
            </motion.div>

            {/* Name */}
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-center mb-3"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
            >
              Sujal Lamichhane
            </motion.h1>

            {/* Title */}
            <motion.p
              className="text-center text-lg sm:text-xl text-muted-foreground mb-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
            >
              Cybersecurity Professional
            </motion.p>

            {/* CEH badge */}
            <motion.div
              className="flex justify-center mb-12"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <a
                href="https://aspen.eccouncil.org/VerifyBadge?type=certification&a=nEI28zcR8yxjDlK2RqEz5EIz5r8U3WnN37dtOUzwguU="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-destructive/30 text-sm font-semibold hover:bg-destructive/5 transition-colors"
                style={{ color: 'hsl(var(--destructive))' }}
              >
                Certified Ethical Hacker v13
              </a>
            </motion.div>

            {/* Divider */}
            <motion.div
              className="h-px w-full max-w-xs mx-auto mb-12"
              style={{ background: 'linear-gradient(90deg, transparent, hsl(var(--border)), transparent)' }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.35, duration: 0.6 }}
            />

            {/* About text */}
            <motion.div
              className="space-y-6 text-muted-foreground text-base sm:text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <p className="text-justify hyphens-auto" style={{ textAlignLast: 'left' }}>
                As a dedicated cybersecurity professional, I bring extensive expertise in network security, penetration testing, and digital forensics. My technical proficiency covers ethical hacking methodologies, advanced threat analysis, and security operations management, backed by hands-on experience in designing secure network architectures, performing comprehensive vulnerability assessments, and executing sophisticated cyber threat investigations.
              </p>

              <p className="text-justify hyphens-auto" style={{ textAlignLast: 'left' }}>
                My professional focus lies in cybersecurity research and development, where I conduct controlled penetration testing scenarios within isolated environments, applying cutting-edge forensic methodologies for malware analysis, network traffic inspection, and incident response.
              </p>

              <p className="text-justify hyphens-auto" style={{ textAlignLast: 'left' }}>
                Looking ahead, my strategic vision is to establish a specialized cybersecurity and digital forensics consultancy aimed at strengthening organizational digital resilience, advancing cybercrime investigation capabilities, and contributing to Nepal&apos;s evolving cybersecurity landscape. I remain committed to driving innovation in cyber defense technologies and fostering a more secure digital ecosystem for the future.
              </p>
            </motion.div>

            {/* Quick facts */}
            <motion.div
              className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
            >
              {[
                { label: "Focus", value: "Red Team" },
                { label: "Experience", value: "3+ Years" },
                { label: "Certs", value: "CEH v13" },
                { label: "Based in", value: "Nepal" },
              ].map((item) => (
                <div key={item.label} className="text-center p-4 rounded-xl bg-card/60 border border-border">
                  <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                  <p className="text-base font-semibold text-foreground">{item.value}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
