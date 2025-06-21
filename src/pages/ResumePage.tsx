
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Clock, User, Briefcase, GraduationCap, Award, Wrench, Download } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const ResumePage = () => {
  const [buildingStage, setBuildingStage] = useState(0);

  const buildingStages = [
    { icon: User, label: "Compiling Personal Information", color: "text-blue-400" },
    { icon: Briefcase, label: "Organizing Work Experience", color: "text-green-400" },
    { icon: GraduationCap, label: "Formatting Education Details", color: "text-purple-400" },
    { icon: Award, label: "Adding Certifications", color: "text-orange-400" },
    { icon: Wrench, label: "Final Touches", color: "text-yellow-400" }
  ];

  useEffect(() => {
    document.title = "Resume Under Construction - Sujal Lamichhane";
    
    const interval = setInterval(() => {
      setBuildingStage(prev => (prev + 1) % buildingStages.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const progressPercentage = 75; // Fixed at 75% to show under construction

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
                Your professional resume is being crafted with the latest information and achievements
              </p>
            </motion.div>

            <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-8 md:p-12">
              {/* Progress Circle */}
              <div className="relative w-56 h-56 mx-auto mb-12">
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
                    animate={{ pathLength: progressPercentage / 100 }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                    style={{
                      strokeDasharray: "565.48",
                      strokeDashoffset: `${565.48 * (1 - progressPercentage / 100)}`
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
                      {progressPercentage}%
                    </motion.div>
                    <div className="text-sm text-gray-400">Under Construction</div>
                  </div>
                </div>
              </div>

              {/* Current Stage Display */}
              <motion.div
                key={buildingStage}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="mb-12"
              >
                <div className="flex items-center justify-center gap-4 p-6 rounded-xl bg-gradient-to-r from-white/10 to-white/5 border border-white/20">
                  <motion.div
                    animate={{ 
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`p-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500`}
                  >
                    <buildingStages[buildingStage].icon className="h-6 w-6 text-white" />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">
                      Currently Working On
                    </h3>
                    <p className={`font-medium ${buildingStages[buildingStage].color}`}>
                      {buildingStages[buildingStage].label}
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
                >
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Wrench className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Coming Soon!
                  </h3>
                  <p className="text-yellow-100 text-lg">
                    Professional resume is currently under development and will be available soon
                  </p>
                </motion.div>

                <motion.div
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-gray-400 text-lg"
                >
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Download className="h-5 w-5" />
                    <span>Preparing downloadable resume...</span>
                  </div>
                  <p className="text-sm">
                    Working hard to bring you the most comprehensive and professional resume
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
