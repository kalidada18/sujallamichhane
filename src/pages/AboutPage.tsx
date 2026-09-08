import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { CaseSheet } from "@/components/dossier";
import { Mountain, Code, Music, Footprints, Gamepad2, Moon, Trophy } from "lucide-react";
import aboutPhoto from "@/assets/sujal-about.jpg";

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
  useEffect(() => {
    document.title = "About - Sujal Lamichhane | Cybersecurity Professional";
  }, []);
  const reduce = useReducedMotion();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-28 sm:pt-36 pb-20 sm:pb-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
          {/* Cover sheet */}
          <motion.header
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12 sm:mb-16"
          >
            <div className="exhibit-tab px-4 py-1.5 text-[0.68rem] mb-4" aria-hidden="true">
              Exhibit E — Subject File
            </div>
            <h1 className="font-display text-5xl sm:text-6xl font-semibold lowercase tracking-tight text-foreground">
              the subject{" "}
              <span className="font-serif italic font-normal">on record</span>
              <span className="text-accent">.</span>
            </h1>
            <div className="evidence-id mt-4">EX-SUBJECT-01</div>
          </motion.header>

          {/* Interview notes sheet */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <CaseSheet className="relative p-5 sm:p-10">
              {/* taped-in ID photo, corner of the sheet */}
              <div className="relative mb-10 sm:mb-12 sm:max-w-xs">
                <div className="archive-image">
                  <img
                    src={aboutPhoto}
                    alt="Subject photograph of Sujal Lamichhane"
                    className="w-full object-cover aspect-[4/5]"
                    loading="eager"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="tape -top-2 -left-3 -rotate-[18deg]"
                />
                <span
                  aria-hidden="true"
                  className="tape -bottom-2 -right-3 rotate-[16deg]"
                />
              </div>

              <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
                <h2 className="font-display text-2xl sm:text-3xl font-medium lowercase tracking-tight text-foreground">
                  sujal <span className="font-serif italic font-normal">lamichhane</span>
                  <span className="text-accent">.</span>
                </h2>
                <span className="evidence-id">EX-SUBJ-01-A / INTERVIEW NOTES</span>
              </div>
              <div className="file-rule mt-4 mb-8" aria-hidden="true" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
                {/* record fields */}
                <dl className="lg:col-span-4 divide-y divide-border/60">
                  {facts.map((f) => (
                    <div key={f.k} className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground">
                        {f.k}
                      </dt>
                      <dd className="text-right font-display text-base font-medium tracking-tight text-foreground">
                        {f.v}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="lg:col-span-8 space-y-5 text-[0.95rem] leading-[1.8] text-muted-foreground">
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
                  <p className="border-l-2 border-accent pl-5 font-display text-lg sm:text-xl italic text-foreground leading-snug">
                    On a mission to secure Nepal's digital future.
                  </p>
                </div>
              </div>

              {/* interests */}
              <div className="file-rule mt-12 pt-8">
                <h3 className="font-display text-lg font-medium lowercase tracking-tight text-foreground mb-5">
                  beyond the terminal<span className="text-accent">.</span>
                </h3>
                <div className="flex flex-wrap gap-x-2 gap-y-2">
                  {hobbies.map((hobby) => (
                    <span
                      key={hobby.label}
                      className="inline-flex items-center gap-2 border border-border bg-background px-3 py-2 text-sm text-foreground"
                    >
                      <hobby.icon className="h-4 w-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                      {hobby.label}
                    </span>
                  ))}
                </div>
              </div>
            </CaseSheet>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
