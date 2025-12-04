
import { useEffect } from "react";
import { motion } from "framer-motion";
import { FileText, Download } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

const ResumePage = () => {
  useEffect(() => {
    document.title = "Resume | Sujal Lamichhane (CEH) - Professional CV";
  }, []);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/resume/Sujal_Lamichhane_Resume.pdf';
    link.download = 'Sujal_Lamichhane_Resume.pdf';
    link.click();
  };

  return (
    <div className="min-h-screen bg-background dotted-grid-bg">
      <Navigation />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              My Resume
            </h1>

            <div className="bg-card border border-border rounded-2xl p-12 md:p-16 shadow-soft">
              <div className="max-w-md mx-auto text-center">
                <div className="mb-8">
                  <div className="h-20 w-20 bg-foreground rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg">
                    <FileText className="h-10 w-10 text-background" />
                  </div>
                  <h2 className="text-3xl font-bold text-foreground mb-3">
                    Professional Resume
                  </h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Download my comprehensive cybersecurity and software development resume in PDF format.
                  </p>
                </div>
                
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    onClick={handleDownload}
                    size="lg"
                    className="w-full bg-foreground hover:bg-foreground/90 text-background px-8 py-4 text-lg font-semibold rounded-xl shadow-lg"
                  >
                    <Download className="mr-3 h-5 w-5" />
                    Download Resume PDF
                  </Button>
                </motion.div>
                
                <p className="text-sm text-muted-foreground mt-6">
                  PDF • Updated November 2025
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ResumePage;
