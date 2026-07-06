import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import cehLogo from "@/assets/ceh-logo.png";

const certifications = [
  {
    title: "Certified Ethical Hacker (CEH)",
    issuer: "EC-Council",
    date: "2025",
    link: "https://aspen.eccouncil.org/VerifyBadge?type=certification&a=nEI28zcR8yxjDlK2RqEz5EIz5r8U3WnN37dtOUzwguU=",
    featured: true,
  },
  {
    title: "ISO/IEC 27001:2022 Lead Auditor",
    issuer: "Mastermind Assurance",
    date: "2025",
    link: "https://www.credly.com/badges/a95980f8-bb8c-42e6-a915-60d04369ea46/",
  },
  {
    title: "Fortinet Certified Associate Cybersecurity",
    issuer: "Fortinet",
    date: "2024",
    link: "https://www.credly.com/badges/9bc1df77-e415-4dc3-8db8-8210a0437633/linked_in_profile",
  },
  {
    title: "Junior Cybersecurity Analyst Career Path",
    issuer: "Cisco",
    date: "2024",
    link: "https://www.credly.com/badges/a12232cc-d265-4028-b230-07b8a08b62b0/linked_in_profile",
  },
  {
    title: "Cyber Threat Management",
    issuer: "Cisco",
    date: "2024",
    link: "https://www.credly.com/badges/4acab3a6-4433-4be3-af45-356bb0742905/linked_in_profile",
  },
  {
    title: "Ethical Hacker",
    issuer: "Cisco",
    date: "2024",
    link: "https://www.credly.com/badges/c72a03fc-63f4-40f9-932b-fac4528e338a/linked_in_profile",
  },
  {
    title: "Network Defense",
    issuer: "Cisco",
    date: "2024",
    link: "https://www.credly.com/badges/9474ea0c-6627-430c-b43e-8900ea565901/linked_in_profile",
  },
  {
    title: "Fortinet FortiGate 7.4 Operator",
    issuer: "Fortinet",
    date: "2024",
    link: "https://www.credly.com/badges/044f674e-5897-486a-bca5-04bf264dd5d6/linked_in_profile",
  },
];

export const Certifications = () => {
  return (
    <section className="py-8 sm:py-12">
      {/* Header — editorial, matches Education / Projects language */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto mb-12 sm:mb-16 px-4 border-b border-foreground/10 pb-8"
      >
        <h1 className="font-display font-semibold lowercase tracking-[-0.03em] text-5xl sm:text-6xl md:text-7xl text-foreground mb-5">
          certifications<span className="text-accent">.</span>
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg max-w-xl leading-relaxed">
          Industry-recognized credentials backing the offensive and defensive security work.
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {certifications.map((cert, index) => (
          <motion.a
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            key={cert.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative flex items-start gap-4 rounded-xl border bg-card p-5 sm:p-6 overflow-hidden transition-colors duration-300 ${
              cert.featured ? "border-accent/30 hover:border-accent/60" : "border-foreground/10 hover:border-accent/40"
            }`}
          >
            {/* Solid red marker line above the featured CEH cert */}
            {cert.featured && (
              <div className="absolute top-0 left-0 right-0 h-1" style={{ background: "hsl(0 78% 52%)" }} />
            )}

            {cert.featured ? (
              <img src={cehLogo} alt="CEH logo" className="h-10 w-10 object-contain shrink-0" />
            ) : (
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-foreground/10 bg-foreground/[0.02] font-mono text-[0.62rem] font-medium uppercase tracking-[0.14em] text-muted-foreground transition-colors group-hover:border-accent/30 group-hover:text-accent">
                {cert.issuer.slice(0, 2)}
              </span>
            )}

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-base sm:text-lg font-medium tracking-tight text-foreground leading-snug transition-colors group-hover:text-accent">
                  {cert.title}
                </h3>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground/40 transition-all group-hover:text-accent group-hover:rotate-45" />
              </div>
              <p className="mt-2 flex items-center gap-2 text-[0.68rem] font-mono uppercase tracking-[0.18em] text-muted-foreground/80">
                <span className="text-accent">/</span> {cert.issuer}
                <span aria-hidden className="h-px w-3 bg-foreground/15" />
                {cert.date}
              </p>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
};
