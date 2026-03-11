import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Shield,
  Briefcase,
  ShieldCheck,
  FolderKanban,
  MapPin,
  ExternalLink,
  Mail,
  Github,
  Terminal,
  Network,
  Lock,
  Eye,
  Database,
  Workflow,
  Award,
  Mountain,
  Code,
  Music,
} from "lucide-react";
import { Magnetic } from "./ui/magnetic";
import profileImage from "@/assets/sujal-profile.webp";
import aboutPhoto from "@/assets/sujal-about.jpg";
import cehLogo from "@/assets/ceh-logo.png";

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.08,
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

const BentoCard = ({
  children,
  className = "",
  index = 0,
  hover = true,
}: {
  children: React.ReactNode;
  className?: string;
  index?: number;
  hover?: boolean;
}) => (
  <motion.div
    custom={index}
    variants={cardVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-40px" }}
    whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
    className={`relative bg-card/80 backdrop-blur-xl border border-border/60 rounded-3xl overflow-hidden transition-all duration-500 hover:border-accent/40 hover:shadow-lg ${className}`}
    style={{
      boxShadow:
        "0 1px 2px hsl(var(--foreground) / 0.03), 0 4px 16px hsl(var(--foreground) / 0.03)",
    }}
  >
    {children}
  </motion.div>
);

// ── Hero Card ──
const HeroCard = () => (
  <BentoCard className="col-span-1 md:col-span-2 lg:col-span-2 row-span-2 p-8 sm:p-10 lg:p-12 flex flex-col justify-between min-h-[380px]" index={0}>
    <div>
      <div className="flex items-center gap-3 mb-6">
        <span className="flex h-2.5 w-2.5">
          <span className="relative inline-flex rounded-full h-full w-full" style={{ backgroundColor: "hsl(var(--success))" }} />
        </span>
        <span className="text-sm text-muted-foreground font-medium">Open to Opportunities</span>
      </div>

      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 font-display leading-[1.1]">
        Hi, I'm{" "}
        <span className="relative inline-block">
          Sujal Lamichhane
          <motion.span
            className="absolute -bottom-1.5 left-0 right-0 h-1 sm:h-1.5 rounded-full"
            style={{ background: "linear-gradient(90deg, hsl(var(--accent)), hsl(var(--gradient-mid)), hsl(var(--gradient-end)))" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
          />
        </span>
      </h1>

      <p className="text-muted-foreground text-base sm:text-lg md:text-xl max-w-xl leading-relaxed mb-2">
        <a
          href="https://aspen.eccouncil.org/VerifyBadge?type=certification&a=nEI28zcR8yxjDlK2RqEz5EIz5r8U3WnN37dtOUzwguU="
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold transition-all duration-300 hover:opacity-80"
          style={{ color: "hsl(var(--destructive))" }}
        >
          Certified Ethical Hacker
        </a>{" "}
        — Offensive Security • Defensive Security • Network Security
      </p>
    </div>

    <div className="flex flex-wrap items-center gap-3 mt-6">
      <Magnetic strength={0.3}>
        <Link to="/contact" className="btn-primary group">
          Let's Connect
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Link>
      </Magnetic>
      <Link to="/resume" className="btn-secondary">
        View Resume
      </Link>
    </div>
  </BentoCard>
);

// ── Profile Card ──
const ProfileCard = () => (
  <BentoCard className="col-span-1 row-span-2 flex flex-col items-center justify-center p-6 sm:p-8" index={1}>
    <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-2 border-border mb-5">
      <img src={aboutPhoto} alt="Sujal Lamichhane" className="w-full h-full object-cover" loading="eager" />
    </div>
    <h3 className="text-lg font-bold text-foreground mb-1 font-display">Sujal Lamichhane</h3>
    <p className="text-sm text-muted-foreground text-center mb-4">Cybersecurity Professional</p>
    <div className="flex gap-2">
      {[
        { icon: Github, url: "https://github.com/sujallamichhane18", label: "GitHub" },
        { icon: Mail, url: "/contact", label: "Email", internal: true },
      ].map((link) =>
        link.internal ? (
          <Link key={link.label} to={link.url} className="w-9 h-9 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-accent/40 transition-colors" aria-label={link.label}>
            <link.icon className="h-4 w-4" />
          </Link>
        ) : (
          <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-accent/40 transition-colors" aria-label={link.label}>
            <link.icon className="h-4 w-4" />
          </a>
        )
      )}
    </div>
  </BentoCard>
);

// ── Stats Card ──
const StatsCard = () => (
  <BentoCard className="col-span-1 p-6 sm:p-8" index={2}>
    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-5">At a Glance</h3>
    <div className="space-y-4">
      {[
        { icon: Briefcase, value: "3+", label: "Years of Knowledge" },
        { icon: ShieldCheck, value: "8+", label: "Certifications" },
        { icon: FolderKanban, value: "5", label: "Projects" },
      ].map((stat) => (
        <div key={stat.label} className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-muted/80 flex items-center justify-center border border-border/50">
            <stat.icon className="h-4 w-4 text-foreground/70" />
          </div>
          <div>
            <p className="text-xl font-bold text-foreground leading-tight">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  </BentoCard>
);

// ── Featured Project Card ──
const FeaturedProjectCard = () => (
  <BentoCard className="col-span-1 md:col-span-2 p-6 sm:p-8" index={3}>
    <div className="flex items-center gap-2 mb-4">
      <div className="p-2.5 bg-accent/10 rounded-xl border border-accent/20">
        <Network className="w-5 h-5 text-accent" />
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Featured Project</p>
        <h3 className="text-lg sm:text-xl font-bold text-foreground font-display">Unified SOC Framework</h3>
      </div>
    </div>
    <p className="text-muted-foreground text-sm leading-relaxed mb-5">
      Unified SOC framework with pfSense, Suricata, Wazuh, Shuffle SOAR, and OpenEDR Cloud. Automated threat intel enrichment via VirusTotal, AlienVault, and AbuseIPDB with 60% reduced manual handling.
    </p>
    <div className="flex flex-wrap gap-2 mb-5">
      {[
        { icon: Shield, text: "pfSense" },
        { icon: Database, text: "Wazuh SIEM" },
        { icon: Workflow, text: "Shuffle SOAR" },
        { icon: Eye, text: "Threat Intel" },
      ].map((tag) => (
        <span key={tag.text} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-muted/60 text-xs font-medium text-foreground/80 border border-border">
          <tag.icon className="h-3 w-3 text-accent" />
          {tag.text}
        </span>
      ))}
    </div>
    <div className="flex items-center gap-4">
      <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-accent transition-colors group">
        View All Projects
        <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </Link>
      <a href="https://github.com/sujallamichhane18/Integration-of-Open-Source-Security-Tools-for-a-Unified-SOC-Framework" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <Github className="h-4 w-4" />
        GitHub
      </a>
    </div>
  </BentoCard>
);

// ── CEH Certification Card ──
const CertCard = () => (
  <BentoCard className="col-span-1 p-6 sm:p-8 flex flex-col items-center justify-center text-center" index={4}>
    <img src={cehLogo} alt="CEH Certification Logo" className="h-16 w-16 object-contain mb-4" />
    <h3 className="text-base font-bold text-foreground mb-1 font-display">Certified Ethical Hacker</h3>
    <p className="text-xs text-muted-foreground mb-4">EC-Council • 2025</p>
    <a
      href="https://aspen.eccouncil.org/VerifyBadge?type=certification&a=nEI28zcR8yxjDlK2RqEz5EIz5r8U3WnN37dtOUzwguU="
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
    >
      Verify Badge <ExternalLink className="h-3 w-3" />
    </a>
    <Link to="/education" className="mt-3 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
      All Certifications <ArrowUpRight className="h-3 w-3" />
    </Link>
  </BentoCard>
);

// ── Experience Card ──
const ExperienceCard = () => (
  <BentoCard className="col-span-1 md:col-span-2 p-6 sm:p-8" index={5}>
    <div className="flex items-start gap-4">
      <div className="p-3 bg-muted/80 rounded-xl border border-border/50 flex-shrink-0">
        <Briefcase className="h-5 w-5 text-foreground/70" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <h3 className="text-lg font-bold text-foreground font-display">Security Operation Intern</h3>
            <a href="https://cryptogennepal.com" target="_blank" rel="noopener noreferrer" className="text-sm text-accent hover:underline inline-flex items-center gap-1">
              CryptoGen Nepal <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <span className="px-3 py-1 text-xs font-medium rounded-full bg-accent/10 text-accent border border-accent/20 flex-shrink-0">
            Current
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground mt-2 mb-4">
          <span>Dec 2025 - Present</span>
          <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> Kathmandu</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["FortiSIEM", "Wazuh", "FortiSOAR", "MITRE ATT&CK", "OSINT", "Incident Response"].map((tag) => (
            <span key={tag} className="px-2 py-1 text-[10px] font-medium bg-muted text-muted-foreground rounded-md border border-border">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  </BentoCard>
);

// ── Skills Preview Card ──
const SkillsCard = () => (
  <BentoCard className="col-span-1 p-6 sm:p-8" index={6}>
    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-5">Top Skills</h3>
    <div className="space-y-3">
      {[
        { name: "Threat Analysis", level: 90 },
        { name: "SIEM Engineering", level: 90 },
        { name: "Network Security", level: 90 },
        { name: "SOAR Automation", level: 90 },
      ].map((skill) => (
        <div key={skill.name}>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-foreground font-medium">{skill.name}</span>
            <span className="text-muted-foreground">{skill.level}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-muted overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.level}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-accent to-accent/60"
            />
          </div>
        </div>
      ))}
    </div>
    <Link to="/skills" className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-foreground hover:text-accent transition-colors">
      View All Skills <ArrowUpRight className="h-3 w-3" />
    </Link>
  </BentoCard>
);

// ── Tools Marquee Card ──
const ToolsCard = () => (
  <BentoCard className="col-span-1 p-6 sm:p-8" index={7}>
    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-5">Security Arsenal</h3>
    <div className="flex flex-wrap gap-2">
      {["Wazuh", "pfSense", "Metasploit", "Burp Suite", "Wireshark", "Nmap", "Kali Linux", "Sophos"].map((tool) => (
        <span key={tool} className="px-3 py-1.5 text-xs font-medium bg-muted/60 text-foreground/80 rounded-full border border-border hover:border-accent/30 transition-colors">
          {tool}
        </span>
      ))}
    </div>
    <Link to="/tools" className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-foreground hover:text-accent transition-colors">
      View All Tools <ArrowUpRight className="h-3 w-3" />
    </Link>
  </BentoCard>
);

// ── Hobbies Card ──
const HobbiesCard = () => (
  <BentoCard className="col-span-1 p-6 sm:p-8" index={8}>
    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-5">Beyond the Terminal</h3>
    <div className="flex flex-wrap gap-2">
      {[
        { label: "Hiking", icon: Mountain },
        { label: "Vibe Coding", icon: Code },
        { label: "Music", icon: Music },
        { label: "Cricket", emoji: "🏏" },
        { label: "Gaming", emoji: "🎮" },
      ].map((hobby) => (
        <span key={hobby.label} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/60 text-xs font-medium text-foreground/80 border border-border">
          {"emoji" in hobby ? <span>{hobby.emoji}</span> : <hobby.icon className="h-3 w-3 text-muted-foreground" />}
          {hobby.label}
        </span>
      ))}
    </div>
    <Link to="/about" className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-foreground hover:text-accent transition-colors">
      More About Me <ArrowUpRight className="h-3 w-3" />
    </Link>
  </BentoCard>
);

// ── CTA Card ──
const CTACard = () => (
  <BentoCard className="col-span-1 md:col-span-2 lg:col-span-3 p-8 sm:p-10 text-center" index={9} hover={false}>
    <div className="max-w-2xl mx-auto">
      <motion.div
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-card/80 backdrop-blur-md mb-6"
        style={{ borderColor: "hsl(var(--success) / 0.3)" }}
      >
        <span className="flex h-2.5 w-2.5">
          <span className="relative inline-flex rounded-full h-full w-full" style={{ backgroundColor: "hsl(var(--success))" }} />
        </span>
        <span className="text-sm font-semibold" style={{ color: "hsl(var(--success))" }}>Available for Hire</span>
      </motion.div>

      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 font-display">
        Want me in <span className="text-gradient">your team?</span>
      </h2>

      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {["SOC Analyst", "Blue Team", "Red Team", "Penetration Tester"].map((tag) => (
          <span key={tag} className="px-4 py-1.5 text-sm font-medium rounded-full bg-muted/60 text-foreground border border-border">
            {tag}
          </span>
        ))}
      </div>

      <Magnetic strength={0.3}>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold rounded-full text-accent-foreground transition-all duration-200 hover:-translate-y-0.5"
          style={{
            background: "linear-gradient(135deg, hsl(var(--accent)), hsl(var(--gradient-mid)))",
            boxShadow: "0 4px 20px hsl(var(--accent) / 0.25)",
          }}
        >
          <Mail className="h-5 w-5" />
          Let's Connect
        </Link>
      </Magnetic>
    </div>
  </BentoCard>
);

// ── Main Bento Grid ──
export const BentoGrid = () => (
  <section className="section-padding relative" aria-label="Bento grid overview">
    <div className="responsive-container relative z-10">
      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 auto-rows-auto">
        {/* Row 1: Hero + Profile */}
        <HeroCard />
        <ProfileCard />

        {/* Row 2: Stats + Featured Project */}
        <StatsCard />
        <FeaturedProjectCard />

        {/* Row 3: Cert + Experience */}
        <CertCard />
        <ExperienceCard />

        {/* Row 4: Skills + Tools + Hobbies */}
        <SkillsCard />
        <ToolsCard />
        <HobbiesCard />

        {/* Row 5: CTA */}
        <CTACard />
      </div>
    </div>
  </section>
);

export default BentoGrid;
