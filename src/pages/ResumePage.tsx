import { Download, ExternalLink } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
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
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Resume | Sujal Lamichhane"
        description="Download the resume of Sujal Lamichhane, cybersecurity professional with 3+ years of experience."
        canonicalPath="/resume"
      />
      
      <Navigation />
      
      <div className="pt-32 pb-20 min-h-[80vh] flex items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-md mx-auto text-center">
            <h1 className="text-3xl font-semibold text-foreground mb-2">
              Resume
            </h1>
            <p className="text-muted-foreground mb-8">
              Cybersecurity Professional • 3+ Years Experience
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                onClick={handleDownload}
                className="w-full sm:w-auto gap-2"
              >
                <Download className="h-4 w-4" />
                Download PDF
              </Button>
              
              <Button
                onClick={handleViewFull}
                variant="outline"
                className="w-full sm:w-auto gap-2"
              >
                <ExternalLink className="h-4 w-4" />
                View in Browser
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ResumePage;
