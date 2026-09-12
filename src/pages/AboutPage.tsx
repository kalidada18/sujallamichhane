import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEOHead";
import { Mountain, Code, Music, Footprints, Gamepad2, Moon, Trophy } from "lucide-react";
import aboutPhoto from "@/assets/sujal-about.webp";

const hobbies = [
  { label: "Hiking", icon: Mountain },
  { label: "Trekking", icon: Footprints },
  { label: "Vibe Coding", icon: Code },
  { label: "Cricket", icon: Trophy },
  { label: "Music", icon: Music },
  { label: "Gaming", icon: Gamepad2 },
  { label: "Sleeping", icon: Moon },
];

const facts = [
  { k: "role", v: "SOC Analyst" },
  { k: "cert", v: "Certified Ethical Hacker" },
  { k: "based", v: "Chitwan, Nepal" },
  { k: "focus", v: "Blue Team · DFIR" },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="About - Sujal Lamichhane | Cybersecurity Professional"
        description="Get to know Sujal Lamichhane, SOC Analyst and Certified Ethical Hacker from Chitwan, Nepal. Hobbies, facts, and the person behind the terminal."
        canonicalPath="/about"
      />
      <Navigation />

      <main className="pt-28 sm:pt-36 pb-20 sm:pb-28 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="border-b border-foreground/10 pb-8 mb-14 sm:mb-20"
          >
            <h1 className="font-display font-semibold lowercase tracking-[-0.035em] text-5xl sm:text-6xl md:text-7xl text-foreground">
              about<span className="text-accent">.</span>
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Photo + facts */}
            <motion.div
              className="lg:col-span-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
            >
              <div className="aspect-[4/5] rounded-lg overflow-hidden border border-foreground/10 shadow-xl">
                <img
                  src={aboutPhoto}
                  alt="Sujal Lamichhane"
                  width={960}
                  height={1280}
                  className="w-full h-full object-cover"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>

              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6">
                {facts.map((f) => (
                  <div key={f.k}>
                    <dt className="text-[0.58rem] font-mono uppercase tracking-[0.26em] text-muted-foreground mb-1.5">
                      /{f.k}
                    </dt>
                    <dd className="font-display text-base font-medium tracking-tight text-foreground">
                      {f.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>

            {/* Content */}
            <motion.div
              className="lg:col-span-7"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-foreground mb-8">
                Sujal Lamichhane
              </h2>

              <div className="space-y-6 text-muted-foreground text-base sm:text-[1.05rem] leading-[1.75]">
                <p>
                  I'm currently working as a SOC Analyst, focused on security monitoring,
                  incident detection, threat analysis, and incident response. My background
                  spans network security, digital forensics, and security operations, with
                  hands-on experience in vulnerability assessment and secure network architecture.
                </p>
                <p>
                  I have a strong passion for security research and continuously build on my
                  skills through controlled penetration testing, malware analysis, network
                  traffic inspection, and forensic investigation. Alongside my defensive
                  responsibilities, I actively study offensive security techniques to better
                  understand attacker behavior and strengthen the defenses I build.
                </p>
                <p>
                  I also explore AI system security, probing model behavior and safeguards as
                  part of my broader interest in emerging attack surfaces, and use AI tools to
                  accelerate development, turning ideas into working prototypes and security
                  tooling more efficiently.
                </p>
                <p>
                  My long-term goal is to build a specialized cybersecurity and digital forensics
                  consultancy, one focused on strengthening organizational resilience, supporting
                  cybercrime investigations, and contributing to Nepal's growing cybersecurity
                  landscape through research and practical security solutions.
                </p>
              </div>

              <p className="mt-10 pl-5 border-l-2 border-accent font-display text-lg sm:text-xl italic text-foreground leading-snug">
                On a mission to secure Nepal's digital future.
              </p>

              {/* Interests */}
              <div className="mt-12 pt-8 border-t border-foreground/10">
                <h3 className="font-display text-lg font-medium lowercase tracking-tight text-foreground mb-5">
                  beyond the terminal<span className="text-accent">.</span>
                </h3>
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                  {hobbies.map((hobby) => (
                    <span
                      key={hobby.label}
                      className="inline-flex items-center gap-2 text-sm text-foreground/80"
                    >
                      <hobby.icon className="w-4 h-4 text-accent" strokeWidth={1.5} />
                      {hobby.label}
                    </span>
                  ))}
                </div>

                <div className="mt-10">
                  <h3 className="font-display text-lg font-medium lowercase tracking-tight text-foreground mb-5">
                    now playing<span className="text-accent">.</span>
                  </h3>
                  <div className="rounded-lg overflow-hidden border border-foreground/10 shadow-xl">
                    <iframe
                      title="Now playing on Spotify — Starboy"
                      src="https://open.spotify.com/embed/track/7MXVkk9YMctZqd1Srtv4MB?utm_source=generator&autoplay=1"
                      width="100%"
                      height="152"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      className="block"
                      style={{ border: 0 }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
