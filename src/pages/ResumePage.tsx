import { Download, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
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
      
      <main className="pt-28 sm:pt-36 pb-20 sm:pb-28 relative">
        {/* Subtle vertical lines */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `repeating-linear-gradient(90deg, hsl(var(--foreground)) 0px, hsl(var(--foreground)) 1px, transparent 1px, transparent 60px)`,
            backgroundSize: '60px 100%'
          }}
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.h1
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-foreground tracking-tight lowercase mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            resume<span className="text-accent">.</span>
          </motion.h1>

          <motion.p
            className="text-muted-foreground text-base sm:text-lg mb-12"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
          >
            Cybersecurity Professional · 3+ Years Experience
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-start gap-3 border-t border-border pt-10"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <Button
              onClick={handleDownload}
              className="gap-2 rounded-full px-8 py-6 text-base"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </Button>
            
            <Button
              onClick={handleViewFull}
              variant="outline"
              className="gap-2 rounded-full px-8 py-6 text-base"
            >
              <ExternalLink className="h-4 w-4" />
              View in Browser
            </Button>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ResumePage;
