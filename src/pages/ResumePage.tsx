import { motion } from "framer-motion";
import { FileText, Download, ExternalLink, Shield, Briefcase, Award, Mail } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { SEOBreadcrumb } from "@/components/SEOBreadcrumb";
import { SEOHead } from "@/components/SEOHead";

const ResumePage = () => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/resume/Sujal_Lamichhane_Resume.pdf';
    link.download = 'Sujal_Lamichhane_Resume.pdf';
    link.click();
  };

  const handleViewFull = () => {
    window.open('/resume/Sujal_Lamichhane_Resume.pdf', '_blank');
  };

  const highlights = [
    { icon: Shield, label: "Certified Ethical Hacker (CEH v13)" },
    { icon: Briefcase, label: "3+ Years Experience" },
    { icon: Award, label: "8+ Certifications" },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <SEOHead
        title="Resume | Sujal Lamichhane (CEH) - Professional CV"
        description="Download the professional resume of Sujal Lamichhane, Certified Ethical Hacker with expertise in penetration testing, threat analysis, and security operations."
        canonicalPath="/resume"
      />
      
      {/* Background elements */}
      <div className="absolute inset-0 dotted-grid-bg opacity-50" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <Navigation />
      
      <div className="pt-24 sm:pt-28 pb-16 min-h-[85vh] flex items-center relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <SEOBreadcrumb />

            {/* Hero Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-center mb-10"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6"
              >
                <FileText className="w-4 h-4" />
                Professional Resume
              </motion.div>
              
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
                Sujal Lamichhane
              </h1>
              <p className="text-muted-foreground text-lg">
                Cybersecurity Professional & Certified Ethical Hacker
              </p>
            </motion.div>
            
            {/* Resume Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="bg-card/80 backdrop-blur-xl border border-border rounded-3xl overflow-hidden"
            >
              {/* Accent line */}
              <div className="h-1.5 bg-gradient-to-r from-accent via-primary to-accent" />
              
              <div className="p-8 sm:p-10">
                {/* Icon */}
                <motion.div 
                  className="w-20 h-20 bg-gradient-to-br from-accent/20 to-primary/10 rounded-2xl mx-auto mb-6 flex items-center justify-center border border-accent/20"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <FileText className="h-10 w-10 text-accent" />
                </motion.div>
                
                {/* Info */}
                <div className="text-center mb-8">
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">
                    Updated January 2026
                  </p>
                  <p className="text-muted-foreground text-sm sm:text-base max-w-md mx-auto">
                    Expertise in penetration testing, threat analysis, network security, and security operations.
                  </p>
                </div>

                {/* Highlights */}
                <div className="grid grid-cols-3 gap-3 mb-8">
                  {highlights.map((item, idx) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + idx * 0.1 }}
                      className="text-center p-3 rounded-xl bg-muted/50 border border-border"
                    >
                      <item.icon className="w-5 h-5 mx-auto mb-2 text-accent" />
                      <p className="text-[10px] sm:text-xs text-muted-foreground leading-tight">{item.label}</p>
                    </motion.div>
                  ))}
                </div>
                
                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                    <Button
                      onClick={handleDownload}
                      size="lg"
                      className="w-full sm:w-auto bg-foreground hover:bg-foreground/90 text-background px-8 py-3 text-sm font-semibold rounded-xl gap-2"
                    >
                      <Download className="h-4 w-4" />
                      Download Resume
                    </Button>
                  </motion.div>
                  
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                    <Button
                      onClick={handleViewFull}
                      variant="outline"
                      size="lg"
                      className="w-full sm:w-auto px-8 py-3 text-sm font-semibold rounded-xl gap-2"
                    >
                      <ExternalLink className="h-4 w-4" />
                      View in Browser
                    </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Contact CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-center mt-8"
            >
              <p className="text-muted-foreground text-sm mb-4">
                Interested in working together?
              </p>
              <motion.a
                href="/contact"
                className="inline-flex items-center gap-2 text-accent hover:text-accent/80 font-medium transition-colors"
                whileHover={{ x: 4 }}
              >
                <Mail className="w-4 h-4" />
                Get in touch
              </motion.a>
            </motion.div>

            {/* Keywords */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap justify-center gap-2 mt-8"
            >
              {["Network Security", "Threat Intelligence", "SOC Operations", "Penetration Testing", "SIEM"].map((keyword, idx) => (
                <span key={keyword} className="px-3 py-1 text-xs text-muted-foreground bg-muted/50 rounded-full border border-border">
                  {keyword}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ResumePage;
