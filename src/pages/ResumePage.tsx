import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Download, ExternalLink, Eye } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useResponsive } from "@/hooks/use-responsive";
import NightSkyBackground from "@/components/NightSkyBackground";
import { SEOBreadcrumb } from "@/components/SEOBreadcrumb";
import { SEOHead } from "@/components/SEOHead";

const ResumePage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { isMobile } = useResponsive();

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
    <div className="min-h-screen bg-background dotted-grid-bg relative">
      <SEOHead
        title="Resume | Sujal Lamichhane (CEH) - Professional CV"
        description="Download the professional resume of Sujal Lamichhane, Certified Ethical Hacker with expertise in penetration testing, threat analysis, and security operations."
        canonicalPath="/resume"
      />
      <NightSkyBackground />
      <Navigation />
      
      <div className="pt-20 sm:pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto"
          >
            <SEOBreadcrumb />
            
            {/* Header */}
            <div className="text-center mb-6 sm:mb-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3">
                My Resume
              </h1>
              <p className="text-muted-foreground text-sm sm:text-base max-w-md mx-auto">
                Cybersecurity professional with expertise in penetration testing, threat analysis, and security operations
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6 sm:mb-8">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  onClick={handleDownload}
                  size="lg"
                  className="w-full sm:w-auto bg-foreground hover:bg-foreground/90 text-background px-6 py-3 text-sm sm:text-base font-semibold rounded-xl shadow-lg gap-2"
                >
                  <Download className="h-4 w-4 sm:h-5 sm:w-5" />
                  Download PDF
                </Button>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  onClick={handleViewFull}
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto px-6 py-3 text-sm sm:text-base font-semibold rounded-xl gap-2"
                >
                  <ExternalLink className="h-4 w-4 sm:h-5 sm:w-5" />
                  Open in New Tab
                </Button>
              </motion.div>
            </div>

            {/* PDF Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="bg-card border border-border rounded-2xl overflow-hidden shadow-soft"
            >
              {/* Preview Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-muted/50 border-b border-border">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 bg-red-500/10 rounded-lg flex items-center justify-center">
                    <FileText className="h-4 w-4 text-red-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Sujal_Lamichhane_Resume.pdf</p>
                    <p className="text-xs text-muted-foreground">Cybersecurity Resume • Updated December 2025</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Eye className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground hidden sm:inline">Live Preview</span>
                </div>
              </div>

              {/* PDF Embed */}
              <div className="relative bg-muted/30">
                {isLoading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-card z-10">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-8 h-8 border-2 border-foreground/20 border-t-foreground rounded-full animate-spin" />
                      <span className="text-sm text-muted-foreground">Loading resume...</span>
                    </div>
                  </div>
                )}
                
                {isMobile ? (
                  <div className="p-8 text-center">
                    <div className="h-16 w-16 bg-muted rounded-2xl mx-auto mb-4 flex items-center justify-center">
                      <FileText className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      View Resume
                    </h3>
                    <p className="text-muted-foreground text-sm mb-6 max-w-xs mx-auto">
                      For the best experience on mobile, download the PDF or open in a new tab.
                    </p>
                    <div className="flex flex-col gap-3">
                      <Button
                        onClick={handleDownload}
                        className="w-full bg-foreground hover:bg-foreground/90 text-background gap-2"
                      >
                        <Download className="h-4 w-4" />
                        Download Resume
                      </Button>
                      <Button
                        onClick={handleViewFull}
                        variant="outline"
                        className="w-full gap-2"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Open in Browser
                      </Button>
                    </div>
                  </div>
                ) : (
                  <iframe
                    src="/resume/Sujal_Lamichhane_Resume.pdf"
                    className="w-full"
                    style={{ height: '80vh', minHeight: '600px' }}
                    title="Sujal Lamichhane - Cybersecurity Resume"
                    onLoad={() => setIsLoading(false)}
                  />
                )}
              </div>
            </motion.div>

            {/* Footer Note */}
            <p className="text-center text-sm text-muted-foreground mt-6">
              Certified Ethical Hacker v13 • Network Security • Threat Intelligence
            </p>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ResumePage;
