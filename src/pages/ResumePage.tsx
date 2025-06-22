
import { useEffect } from "react";
import { motion } from "framer-motion";
import { FileText, Wrench } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const ResumePage = () => {
  useEffect(() => {
    document.title = "Resume - Under Construction | Sujal Lamichhane";
  }, []);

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
              Resume Under Construction
            </h1>
            <p className="text-xl text-gray-300 mb-12">
              Building an advanced resume generator with modern features
            </p>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 md:p-12">
              <div className="text-center space-y-6">
                <div className="p-6 bg-orange-500/20 border border-orange-500/30 rounded-lg">
                  <div className="h-12 w-12 bg-orange-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Wrench className="h-6 w-6 text-black" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-2">
                    Under Construction
                  </h3>
                  <p className="text-orange-300">
                    We're building an advanced resume system with interactive features
                  </p>
                </div>

                <div className="text-center text-gray-400">
                  Building something amazing for you...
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
