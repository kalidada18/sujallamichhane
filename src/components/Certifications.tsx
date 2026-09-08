import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CaseSheet, ExhibitHeading, Stamp } from "@/components/dossier";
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

/** Compact rubber stamp for credential rows — same .stamp material, trimmed ink. */
function VerifiedStamp() {
  return (
    <span
      className="stamp text-evidence shrink-0"
      style={{
        padding: "0.12rem 0.45rem",
        letterSpacing: "0.16em",
        fontSize: "0.55rem",
        transform: "rotate(-2deg)",
      }}
    >
      Verified
    </span>
  );
}

export const Certifications = () => {
  const reduce = useReducedMotion();
  const featured = certifications.filter((c) => c.featured);
  const register = certifications.filter((c) => !c.featured);

  return (
    <section aria-label="Certified annex">
      <ExhibitHeading
        tab="Exhibit G — Certified Annex"
        evidenceId="EX-CERTS-01"
        title="credentials verified."
        italicWord="verified"
        note="issuer-verified, links live"
      />
      <p className="-mt-6 mb-10 max-w-xl text-base leading-relaxed text-muted-foreground">
        Industry-recognized credentials backing the offensive and defensive
        security work.
      </p>

      {/* Primary annex: the CEH badge, certified */}
      {featured.map((cert) => (
        <motion.a
          key={cert.title}
          href={cert.link}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="group block mb-8"
        >
          <CaseSheet hover className="flex flex-col sm:flex-row items-start sm:items-center gap-6 p-6 sm:p-8">
            <div className="shrink-0 border border-border bg-background p-4">
              <img
                src={cehLogo}
                alt="Certified Ethical Hacker badge"
                className="h-20 w-20 object-contain"
                loading="lazy"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-4">
                <span className="evidence-id">EX-CERT-01</span>
                <Stamp tone="evidence" tilt={-3}>
                  <span className="text-[0.7rem]">Verified</span>
                </Stamp>
              </div>
              <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-foreground transition-colors group-hover:text-accent">
                {cert.title}
              </h3>
              <p className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-muted-foreground">
                issuer: {cert.issuer} <span aria-hidden="true" className="px-1">·</span>{" "}
                entered: {cert.date}
              </p>
            </div>
            <ArrowUpRight
              className="hidden sm:block h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-accent"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </CaseSheet>
        </motion.a>
      ))}

      {/* Credential register — hairline rows, issuer + year in mono */}
      <CaseSheet>
        <div className="divide-y divide-border/60">
          {register.map((cert, index) => (
            <motion.a
              key={cert.title}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: reduce ? 0 : 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: reduce ? 0 : index * 0.05 }}
              className="group flex flex-wrap items-center gap-x-5 gap-y-2 px-5 sm:px-7 py-4 transition-colors hover:bg-[hsl(var(--foreground)/0.03)]"
            >
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground shrink-0">
                EX-CERT-0{index + 2}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-base tracking-tight text-foreground transition-colors group-hover:text-accent">
                  {cert.title}
                </h3>
                <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
                  {cert.issuer} <span aria-hidden="true">·</span> {cert.date}
                </p>
              </div>
              <VerifiedStamp />
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-accent"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </motion.a>
          ))}
        </div>
      </CaseSheet>
    </section>
  );
};
