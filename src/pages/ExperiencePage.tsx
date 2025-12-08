import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import NightSkyBackground from "@/components/NightSkyBackground";
import { 
  Rocket, 
  Target, 
  Shield, 
  Code2, 
  Trophy,
  Briefcase,
  Clock,
  Zap,
  TrendingUp,
  Users,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ExperiencePage = () => {
  const journeyMilestones = [
    {
      icon: Shield,
      title: "Certified Ethical Hacker v13",
      description: "EC-Council certified with comprehensive training in penetration testing, vulnerability assessment, and security operations.",
      year: "2024",
      color: "from-red-500 to-orange-500"
    },
    {
      icon: Code2,
      title: "Security Research & Development",
      description: "Conducted controlled penetration testing in isolated environments, applying forensic methodologies for malware analysis.",
      year: "Ongoing",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Target,
      title: "SOC Framework Implementation",
      description: "Designed unified Security Operations Center framework integrating pfSense, Wazuh, Shuffle SOAR, and threat intelligence platforms.",
      year: "2024",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Trophy,
      title: "Continuous Learning",
      description: "Active pursuit of advanced certifications and hands-on experience in threat intelligence, digital forensics, and incident response.",
      year: "Present",
      color: "from-green-500 to-emerald-500"
    }
  ];

  const coreCompetencies = [
    { skill: "Penetration Testing", level: 90 },
    { skill: "Network Security", level: 85 },
    { skill: "SIEM & Log Analysis", level: 88 },
    { skill: "Digital Forensics", level: 80 },
    { skill: "Threat Intelligence", level: 85 },
    { skill: "Incident Response", level: 82 }
  ];

  const whatIBring = [
    {
      icon: Zap,
      title: "Fresh Perspective",
      description: "Latest knowledge of current threats, tools, and methodologies from recent training and certifications."
    },
    {
      icon: TrendingUp,
      title: "Growth Mindset",
      description: "Eager to learn, adapt, and contribute to team success while building real-world experience."
    },
    {
      icon: Users,
      title: "Collaborative Spirit",
      description: "Strong communication skills and passion for knowledge sharing within security teams."
    },
    {
      icon: Shield,
      title: "Ethical Foundation",
      description: "Deep commitment to responsible disclosure, privacy protection, and ethical security practices."
    }
  ];

  return (
    <div className="min-h-screen bg-background relative">
      <NightSkyBackground />
      <Navigation />
      
      <main className="pt-24 sm:pt-28 pb-16 relative z-10">
        <div className="container mx-auto px-4 max-w-5xl">
          
          {/* Hero Section */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Rocket className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Open to Opportunities</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Professional Journey
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              While I'm at the beginning of my formal career, my dedication to cybersecurity 
              is demonstrated through certifications, hands-on projects, and continuous learning.
            </p>
          </motion.div>

          {/* Current Status Card */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 via-background to-primary/5 p-8">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              
              <div className="relative flex flex-col md:flex-row items-center gap-6">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
                    <Briefcase className="w-10 h-10 text-primary" />
                  </div>
                </div>
                
                <div className="text-center md:text-left flex-1">
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
                    Ready to Launch My Career
                  </h2>
                  <p className="text-muted-foreground mb-4">
                    I'm actively seeking entry-level positions, internships, or freelance opportunities 
                    in cybersecurity, penetration testing, and security operations.
                  </p>
                  <div className="flex flex-wrap justify-center md:justify-start gap-2">
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20">
                      <Clock className="w-3 h-3 inline mr-1" />
                      Available Immediately
                    </span>
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                      Remote / On-site
                    </span>
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
                      Full-time / Part-time
                    </span>
                  </div>
                </div>
                
                <div className="flex-shrink-0">
                  <Button asChild size="lg" className="gap-2">
                    <Link to="/contact">
                      Let's Connect
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Journey Timeline */}
          <motion.section
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
              My Cybersecurity Journey
            </h2>
            
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent hidden sm:block" />
              
              <div className="space-y-8">
                {journeyMilestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.title}
                    className="relative flex gap-6"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  >
                    {/* Icon */}
                    <div className="flex-shrink-0 relative z-10">
                      <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${milestone.color} p-0.5`}>
                        <div className="w-full h-full rounded-xl bg-background flex items-center justify-center">
                          <milestone.icon className="w-7 h-7 text-foreground" />
                        </div>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 pb-8">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-foreground">
                          {milestone.title}
                        </h3>
                        <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-muted text-muted-foreground">
                          {milestone.year}
                        </span>
                      </div>
                      <p className="text-muted-foreground">
                        {milestone.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Core Competencies */}
          <motion.section
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
              Core Competencies
            </h2>
            
            <div className="grid gap-4 sm:grid-cols-2">
              {coreCompetencies.map((item, index) => (
                <motion.div
                  key={item.skill}
                  className="p-4 rounded-xl border border-border bg-card/50"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.5 + index * 0.05 }}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-foreground">{item.skill}</span>
                    <span className="text-sm text-muted-foreground">{item.level}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${item.level}%` }}
                      transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* What I Bring */}
          <motion.section
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
              What I Bring to Your Team
            </h2>
            
            <div className="grid gap-6 sm:grid-cols-2">
              {whatIBring.map((item, index) => (
                <motion.div
                  key={item.title}
                  className="group p-6 rounded-xl border border-border bg-card/50 hover:border-primary/30 transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* CTA Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <div className="text-center p-8 rounded-2xl border border-border bg-card/50">
              <CheckCircle2 className="w-12 h-12 text-primary mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-foreground mb-3">
                Let's Build Something Secure Together
              </h2>
              <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
                I'm passionate about protecting digital assets and eager to contribute 
                to organizations that value security. Let's discuss how I can add value to your team.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild size="lg">
                  <Link to="/contact">Get in Touch</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/resume">View Resume</Link>
                </Button>
              </div>
            </div>
          </motion.section>

        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ExperiencePage;
