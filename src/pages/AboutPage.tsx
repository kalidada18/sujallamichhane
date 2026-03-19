import { useEffect } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Mountain, Code, Music, Footprints } from "lucide-react";
import aboutPhoto from "@/assets/sujal-about.jpg";

const AboutPage = () => {
  useEffect(() => {
    document.title = "About - Sujal Lamichhane | Cybersecurity Professional";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-28 sm:pt-36 pb-20 sm:pb-28 relative">
        {/* Subtle vertical lines */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `repeating-linear-gradient(90deg, hsl(var(--foreground)) 0px, hsl(var(--foreground)) 1px, transparent 1px, transparent 60px)`,
            backgroundSize: '60px 100%'
          }}
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-section p-8 sm:p-12"
          >
            {/* Large heading */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-foreground tracking-tight lowercase mb-16 sm:mb-20">
              about<span className="text-accent">.</span>
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
              {/* Photo */}
              <motion.div
                className="md:col-span-1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.5 }}
              >
                <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-foreground/10">
                  <img
                    src={aboutPhoto}
                    alt="Sujal Lamichhane"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </div>
              </motion.div>

              {/* Content */}
              <motion.div
                className="md:col-span-2 space-y-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
                  Sujal Lamichhane
                </h2>

                <div className="space-y-5 text-muted-foreground text-base sm:text-lg leading-relaxed">
                  <p>
                    As a dedicated cybersecurity professional, I bring extensive expertise in network security, penetration testing, and digital forensics. My technical proficiency covers ethical hacking methodologies, advanced threat analysis, and security operations management, backed by hands-on experience in designing secure network architectures, performing comprehensive vulnerability assessments, and executing sophisticated cyber threat investigations.
                  </p>
                  <p>
                    My professional focus lies in cybersecurity research and development, where I conduct controlled penetration testing scenarios within isolated environments, applying cutting-edge forensic methodologies for malware analysis, network traffic inspection, and incident response.
                  </p>
                  <p>
                    Looking ahead, my strategic vision is to establish a specialized cybersecurity and digital forensics consultancy aimed at strengthening organizational digital resilience, advancing cybercrime investigation capabilities, and contributing to Nepal's evolving cybersecurity landscape.
                  </p>
                </div>

                <p className="text-foreground font-medium italic mt-8">
                  "On a mission to secure Nepal's digital future."
                </p>

                {/* Interests */}
                <div className="pt-8 border-t border-foreground/10 mt-10">
                  <h3 className="text-lg font-bold text-foreground mb-4 lowercase">beyond the terminal<span className="text-accent">.</span></h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: "Hiking", icon: Mountain },
                      { label: "Trekking", icon: Footprints },
                      { label: "Vibe Coding", icon: Code },
                      { label: "Cricket", icon: "🏏" },
                      { label: "Listening to Music", icon: Music },
                      { label: "Sleeping", icon: "😴" },
                      { label: "Playing Games", icon: "🎮" },
                    ].map((hobby) => (
                      <span
                        key={hobby.label}
                        className="glass-tag"
                      >
                        {typeof hobby.icon === "string" ? (
                          <span>{hobby.icon}</span>
                        ) : (
                          <hobby.icon className="w-4 h-4 text-muted-foreground" />
                        )}
                        {hobby.label}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
