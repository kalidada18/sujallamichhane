import { Download, ExternalLink, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEOHead";
import { CaseSheet, Stamp } from "@/components/dossier";

const highlights = [
  { k: "role", v: "SOC Analyst", m: "CryptoGen Nepal" },
  { k: "cert", v: "Certified Ethical Hacker", m: "EC-Council" },
  { k: "stack", v: "Multi-SIEM", m: "FortiSIEM · LogPoint · Wazuh" },
  { k: "focus", v: "Blue Team", m: "Detection · DFIR · SOAR" },
];

const capabilities = [
  "24/7 SOC monitoring, alert triage, and incident escalation",
  "SIEM engineering across FortiSIEM, LogRhythm, LogPoint, and Wazuh",
  "SOAR playbook automation with FortiSOAR and Shuffle",
  "Threat intelligence, OSINT, and MITRE ATT&CK mapping",
  "Network security with pfSense, Suricata, and Sophos",
  "Vulnerability assessment and forensic incident response",
];

const ResumePage = () => {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/resume/Sujal_Lamichhane_Resume.pdf";
    link.download = "Sujal_Lamichhane_Resume.pdf";
    link.click();
  };

  const handleViewFull = () => {
    window.open("/resume/Sujal_Lamichhane_Resume.pdf", "_blank");
  };

  return (
    <div className="min-h-screen case-ground">
      <SEOHead
        title="Resume | Sujal Lamichhane"
        description="Download the resume of Sujal Lamichhane, cybersecurity professional specializing in SOC operations and detection engineering."
        canonicalPath="/resume"
      />

      <Navigation />

      <main className="pt-28 sm:pt-36 pb-20 sm:pb-28 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="file-rule-double mb-4"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="border-b border-border pb-8 mb-14"
          >
            <div className="exhibit-tab px-4 py-1.5 text-[0.68rem] mb-4" aria-hidden="true">
              Exhibit &mdash; curriculum vitae
            </div>
            <h1 className="font-display font-semibold lowercase tracking-[-0.035em] text-5xl sm:text-6xl md:text-7xl text-foreground mb-5">
              resume<span className="text-accent">.</span>
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg">
              Cybersecurity professional · SOC operations &amp; detection engineering
            </p>
            <div className="evidence-id mt-4">EX-05-CV</div>
          </motion.div>

          {/* Release sheet */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
          >
            <CaseSheet className="p-6 sm:p-9 mb-16 relative">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <p className="evidence-id mb-3">EX-05-CV / PDF · 1 COPY · CLEARED FOR RELEASE</p>
                  <p className="font-display text-2xl sm:text-3xl font-medium lowercase tracking-tight text-foreground">
                    file for release<span className="text-accent">.</span>
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Sujal_Lamichhane_Resume.pdf — signed, dated, and admissible.
                  </p>
                </div>
                <div className="relative shrink-0">
                  <Stamp tone="evidence" tilt={-6}>
                    <span className="text-lg sm:text-xl">Release</span>
                  </Stamp>
                </div>
              </div>

              <div className="file-rule my-7" aria-hidden="true" />

              <div className="flex flex-col sm:flex-row items-start gap-3">
                <button onClick={handleDownload} className="btn-stamp">
                  <Download className="h-4 w-4" strokeWidth={1.5} />
                  Download PDF
                </button>

                <button onClick={handleViewFull} className="btn-queued">
                  <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
                  View in browser
                </button>
              </div>
            </CaseSheet>
          </motion.div>

          {/* Highlights */}
          <motion.dl
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 border-y border-border py-10 mb-16"
          >
            {highlights.map((h) => (
              <div key={h.k}>
                <dt className="text-[0.58rem] font-mono uppercase tracking-[0.26em] text-muted-foreground mb-2">
                  /{h.k}
                </dt>
                <dd className="font-display text-lg font-medium tracking-tight text-foreground">{h.v}</dd>
                <dd className="text-[0.72rem] text-muted-foreground mt-1">{h.m}</dd>
              </div>
            ))}
          </motion.dl>

          {/* Capabilities */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
          >
            <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight lowercase text-foreground mb-8">
              what i bring<span className="text-accent">.</span>
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
              {capabilities.map((cap, i) => (
                <li
                  key={i}
                  className="group flex items-baseline gap-4 py-4 border-b border-border text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span className="text-[0.62rem] font-mono tabular-nums text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="leading-relaxed">{cap}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Closing link */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 border-t border-border pt-10"
          >
            <p className="font-display text-xl font-medium tracking-tight text-foreground lowercase">
              want the full picture<span className="text-accent">?</span>
            </p>
            <a
              href="/projects"
              className="group inline-flex items-center gap-2 text-[0.72rem] font-mono uppercase tracking-[0.22em] text-foreground hover:text-accent transition-colors"
            >
              See selected work
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
            </a>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ResumePage;
