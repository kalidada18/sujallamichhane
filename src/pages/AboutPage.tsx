import { useEffect } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import aboutPhoto from "@/assets/sujal-about.jpg";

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

            {/* Anonymous avatar */}
            <motion.div
              className="flex justify-center mb-10"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-2 border-border">
                <img
                  src={aboutPhoto}
                  alt="Sujal Lamichhane"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            </motion.div>

            {/* Name */}
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-center mb-12"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
            >
              Sujal Lamichhane
            </motion.h1>

            {/* Divider */}
            <motion.div
              className="h-px w-full max-w-xs mx-auto mb-12"
              style={{ background: 'linear-gradient(90deg, transparent, hsl(var(--border)), transparent)' }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            />

            {/* About text */}
            <motion.div
              className="space-y-6 text-muted-foreground text-base sm:text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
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
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
