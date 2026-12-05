import { Download, ExternalLink, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEOHead";

const highlights = [
  { k: "role", v: "SOC Analyst", m: "CryptoGen Nepal" },
  { k: "cert", v: "Certified Ethical Hacker", m: "CEH v13 · EC-Council" },
  { k: "stack", v: "Detection Engineering", m: "SIEM · EDR · MITRE ATT&CK" },
  { k: "focus", v: "Blue Team", m: "Threat Hunting · Incident Response" },
];

const capabilities = [
  "24/7 SOC monitoring, alert triage, and incident escalation for banking clients",
  "Detection engineering across Splunk, Wazuh, FortiSIEM, LogRhythm, and LogPoint",
  "Custom log parser development with field extraction and normalization",
  "Threat hunting, APT detection, and MITRE ATT&CK mapping",
  "EDR investigations across CrowdStrike Falcon, SentinelOne, and Microsoft Defender",
  "Threat intelligence, dark web monitoring, IOC analysis, and incident response",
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
    <div className="min-h-screen bg-background">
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
            className="border-b border-foreground/10 pb-8 mb-14"
          >
            <h1 className="font-display font-semibold lowercase tracking-[-0.035em] text-5xl sm:text-6xl md:text-7xl text-foreground mb-5">
              resume<span className="text-accent">.</span>
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg">
              Cybersecurity professional · SOC operations &amp; detection engineering
            </p>
          </motion.div>

          {/* Download actions */}
          <motion.div
            className="flex flex-col sm:flex-row items-start gap-3 mb-16"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
          >
            <button
              onClick={handleDownload}
              className="group inline-flex items-center justify-between gap-6 h-14 pl-7 pr-3 rounded-full bg-accent text-accent-foreground text-[0.72rem] font-medium uppercase tracking-[0.22em] transition-all duration-500 hover:pl-8"
            >
              <span>Download PDF</span>
              <span className="flex items-center justify-center h-11 w-11 rounded-full bg-white/15 transition-transform duration-500 group-hover:translate-y-0.5">
                <Download className="h-4 w-4" />
              </span>
            </button>

            <button
              onClick={handleViewFull}
              className="inline-flex items-center gap-2.5 h-14 px-8 rounded-full border border-foreground/15 text-foreground text-[0.72rem] font-medium uppercase tracking-[0.22em] transition-all duration-500 hover:border-accent hover:text-accent"
            >
              <ExternalLink className="h-4 w-4" />
              View in browser
            </button>
          </motion.div>

          {/* Highlights */}
          <motion.dl
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 border-y border-foreground/10 py-10 mb-16"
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
                  className="group flex items-baseline gap-4 py-4 border-b border-foreground/[0.08] text-sm text-muted-foreground transition-colors hover:text-foreground"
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
            className="mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 border-t border-foreground/10 pt-10"
          >
            <p className="font-display text-xl font-medium tracking-tight text-foreground lowercase">
              want the full picture<span className="text-accent">?</span>
            </p>
            <a
              href="/projects"
              className="group inline-flex items-center gap-2 text-[0.72rem] font-mono uppercase tracking-[0.22em] text-foreground hover:text-accent transition-colors"
            >
              See selected work
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ResumePage;
