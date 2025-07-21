
import { useEffect } from "react";
import { motion } from "framer-motion";
import { FileText, Download, Eye } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

const ResumePage = () => {
  useEffect(() => {
    document.title = "Resume | Sujal Lamichhane";
  }, []);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/resume/Sujal_Lamichhane_Resume.pdf';
    link.download = 'Sujal_Lamichhane_Resume.pdf';
    link.click();
  };

  const handleView = () => {
    window.open('/resume/Sujal_Lamichhane_Resume.pdf', '_blank');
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

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 md:p-12">
              <div className="text-center space-y-6">
                <div className="p-6 bg-blue-500/20 border border-blue-500/30 rounded-lg">
                  <div className="h-16 w-16 bg-blue-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <FileText className="h-8 w-8 text-black" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-2">
                    Cybersecurity Professional
                  </h3>
                  <p className="text-blue-300 mb-6">
                    Download or view my complete professional resume
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      onClick={handleDownload}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3"
                    >
                      <Download className="mr-2 h-5 w-5" />
                      Download PDF
                    </Button>
                    <Button
                      onClick={handleView}
                      variant="outline"
                      className="border-blue-400 text-blue-300 hover:bg-blue-500/20 px-6 py-3"
                    >
                      <Eye className="mr-2 h-5 w-5" />
                      View Online
                    </Button>
                  </div>
                </div>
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
