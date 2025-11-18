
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
    <div className="min-h-screen bg-[#0A1020]">
      <Navigation />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              My Resume
            </h1>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-12 md:p-16">
              <div className="max-w-md mx-auto text-center">
                <div className="mb-8">
                  <div className="h-20 w-20 bg-gradient-to-br from-primary to-primary/80 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg">
                    <FileText className="h-10 w-10 text-primary-foreground" />
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-3">
                    Professional Resume
                  </h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Download my comprehensive cybersecurity and software development resume in PDF format.
                  </p>
                </div>
                
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative group"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary via-primary/80 to-primary rounded-xl blur opacity-25 group-hover:opacity-75 transition duration-300"></div>
                  <Button
                    onClick={handleDownload}
                    size="lg"
                    className="relative w-full bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold rounded-lg shadow-lg"
                  >
                    <Download className="mr-3 h-5 w-5" />
                    Download Resume PDF
                  </Button>
                </motion.div>
                
                <p className="text-sm text-muted-foreground/60 mt-6">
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
