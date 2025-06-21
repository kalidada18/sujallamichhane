
import { useEffect } from "react";
import { motion } from "framer-motion";
import { FileText, Clock, User, Briefcase, GraduationCap, Award, Wrench } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const ResumePage = () => {
  useEffect(() => {
    document.title = "Resume Under Construction - Sujal Lamichhane";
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
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <FileText className="h-16 w-16 text-cyan-400 mx-auto mb-4" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Resume Under Construction
              </h1>
              <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
                Professional resume is being crafted with care and attention to detail
              </p>
            </motion.div>

            <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-8 md:p-12">
              {/* Progress Animation */}
              <motion.div
                className="relative w-56 h-56 mx-auto mb-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                <svg className="w-56 h-56 transform -rotate-90" viewBox="0 0 200 200">
                  <circle
                    cx="100"
                    cy="100"
                    r="90"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="12"
                    fill="none"
                  />
                  <motion.circle
                    cx="100"
                    cy="100"
                    r="90"
                    stroke="url(#progressGradient)"
                    strokeWidth="12"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 0.85 }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                    style={{
                      strokeDasharray: "565.48",
                      strokeDashoffset: "84.82"
                    }}
                  />
                  <defs>
                    <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#06B6D4" />
                      <stop offset="50%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                </svg>
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <motion.div 
                      className="text-4xl font-bold text-white mb-2"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      85%
                    </motion.div>
                    <div className="text-sm text-gray-400">Under Construction</div>
                  </div>
                </div>
              </motion.div>

              {/* Construction Animation */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="mb-12"
              >
                <div className="flex items-center justify-center gap-4 p-6 rounded-xl bg-gradient-to-r from-white/10 to-white/5 border border-white/20">
                  <motion.div
                    animate={{ 
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="p-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
                  >
                    <Wrench className="h-6 w-6 text-white" />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">
                      Currently Working
                    </h3>
                    <p className="text-cyan-400 font-medium">
                      Finalizing professional resume
                    </p>
                  </div>
                  <motion.div
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Clock className="h-5 w-5 text-yellow-400" />
                  </motion.div>
                </div>
              </motion.div>

              {/* Under Construction Message */}
              <div className="text-center space-y-8">
                <motion.div 
                  className="p-6 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-xl"
                  animate={{ 
                    boxShadow: [
                      "0 0 20px rgba(234, 179, 8, 0.2)", 
                      "0 0 30px rgba(234, 179, 8, 0.4)", 
                      "0 0 20px rgba(234, 179, 8, 0.2)"
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  whileInView={{ opacity: 1 }}
                >
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Coming Soon!
                  </h3>
                  <p className="text-yellow-100 text-lg">
                    Professional resume will be available for download shortly
                  </p>
                </motion.div>

                <motion.div
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-gray-400 text-lg"
                >
                  <p className="text-sm">
                    Crafting the perfect resume with latest achievements and skills
                  </p>
                </motion.div>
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
