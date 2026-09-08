import { motion, useReducedMotion } from "framer-motion";
import { ExhibitHeading } from "@/components/dossier";
import cehLogo from "@/assets/ceh-logo.png";

/**
 * THE SEAL PAGE — the back of the registrar's folio. One CEH seal block
 * (the certificate itself, pressed into view) over a ruled register of
 * endorsements. VERIFY links are always visible; the rubber stamp is a
 * hover/focus impression, never the carrier of the fact. All counts derived.
 */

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

const featured = certifications.find((c) => c.featured)!;
const register = certifications.filter((c) => !c.featured);
const total = certifications.length;
const entered2024 = register.filter((c) => c.date === "2024").length;

export const Certifications = () => {
  const reduce = !!useReducedMotion();

  const sealGraphic = (
    <div className="cert-seal" aria-hidden="true" {...(reduce ? { style: { transform: "rotate(-1.5deg)" } } : {})}>
      <img src={cehLogo} alt="" loading="lazy" />
    </div>
  );

  return (
    <section aria-label="Certified annex">
      <ExhibitHeading
        tab="Exhibit G — Certified Annex"
        evidenceId="EX-CERTS-01"
        title="credentials verified."
        italicWord="verified"
        note="issuer-verified, links live"
      />

      <article className="folio-sheet folio-sheet--annex">
        <header className="folio-mast">
          <span>annex of endorsements — credentials</span>
          <span>
            {total} credentials · all issuer-verifiable
          </span>
        </header>
        <div className="file-rule-double" aria-hidden="true" />

        <a
          className="seal-block"
          href={featured.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Verify ${featured.title} at ${featured.issuer}`}
        >
          {reduce ? (
            sealGraphic
          ) : (
            // the seal gets pressed onto the page, once
            <motion.div
              initial={{ opacity: 0, scale: 1.25, rotate: -8, filter: "blur(3px)" }}
              whileInView={{
                opacity: [0, 1, 1],
                scale: [1.25, 0.97, 1],
                rotate: [-8, 1, -1.5],
                filter: ["blur(3px)", "blur(0px)", "blur(0px)"],
              }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, times: [0, 0.6, 1], ease: [0.2, 0.9, 0.3, 1] }}
            >
              {sealGraphic}
            </motion.div>
          )}
          <div className="seal-meta">
            <p className="seal-caption">EC·COUNCIL · Certified Ethical Hacker · v13 · verified</p>
            <p className="seal-facts">
              ISSUED {featured.date} · CERT. CEH v13 · AUTHORITY {featured.issuer.toUpperCase()}
            </p>
            <span className="ribbon-link">Verify badge</span>
          </div>
        </a>

        <div className="file-rule-double" aria-hidden="true" />
        <p className="register-eyebrow">
          {entered2024} entered 2024 — while the degree was in progress
        </p>

        {reduce ? (
          <ol className="seal-register">{registerRows}</ol>
        ) : (
          <motion.ol
            className="seal-register"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
          >
            {registerRows}
          </motion.ol>
        )}

        <div className="file-rule-double" aria-hidden="true" />
        <p className="end-annex">End of annex</p>
      </article>
    </section>
  );
};

const registerRows = register.map((cert, i) => (
  <li className="register-row" key={cert.title}>
    <span className="endorse-no">
      Endorsement {String(i + 2).padStart(2, "0")}/{String(total).padStart(2, "0")}
    </span>
    <div className="cred">
      <h3>{cert.title}</h3>
      <p className="cred-meta">
        {cert.issuer} · {cert.date}
      </p>
    </div>
    <div className="verify-stub">
      <a
        href={cert.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Verify ${cert.title} at ${cert.issuer}`}
        className="verify-link"
      >
        Verify ↗
      </a>
      <span className="stamp-box" aria-hidden="true">
        <span className="stamp stamp--verified text-evidence">Verified</span>
      </span>
    </div>
  </li>
));
