import { motion } from "framer-motion";
import { FileText, Download, ExternalLink } from "lucide-react";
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
      
      <div className="pt-20 sm:pt-24 pb-16 min-h-[80vh] flex items-center relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto"
          >
            <SEOBreadcrumb />
            
            {/* Resume Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl overflow-hidden shadow-soft p-8 sm:p-12 text-center"
            >
              {/* Icon */}
              <div className="h-20 w-20 bg-red-500/10 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                <FileText className="h-10 w-10 text-red-500" />
              </div>
              
              {/* Title */}
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                Sujal Lamichhane
              </h1>
              <p className="text-muted-foreground text-sm sm:text-base mb-2">
                Certified Ethical Hacker (CEH v13)
              </p>
              <p className="text-xs text-muted-foreground mb-8">
                Resume • Updated December 2025
              </p>
              
              {/* Description */}
              <p className="text-muted-foreground text-sm sm:text-base max-w-md mx-auto mb-8">
                Cybersecurity professional with expertise in penetration testing, threat analysis, network security, and security operations.
              </p>
              
              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                  <Button
                    onClick={handleDownload}
                    size="lg"
                    className="w-full sm:w-auto bg-foreground hover:bg-foreground/90 text-background px-8 py-3 text-sm sm:text-base font-semibold rounded-xl shadow-lg gap-2"
                  >
                    <Download className="h-4 w-4 sm:h-5 sm:w-5" />
                    Download Resume
                  </Button>
                </motion.div>
                
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                  <Button
                    onClick={handleViewFull}
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto px-8 py-3 text-sm sm:text-base font-semibold rounded-xl gap-2"
                  >
                    <ExternalLink className="h-4 w-4 sm:h-5 sm:w-5" />
                    View in Browser
                  </Button>
                </motion.div>
              </div>
            </motion.div>

            {/* Footer Note */}
            <p className="text-center text-sm text-muted-foreground mt-6">
              Network Security • Threat Intelligence • SOC Operations
            </p>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ResumePage;
