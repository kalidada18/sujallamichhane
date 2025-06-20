
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Download, Clock, CheckCircle, User, Briefcase, GraduationCap, Award } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

const ResumePage = () => {
  const [buildingStage, setBuildingStage] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const buildingStages = [
    { icon: User, label: "Compiling Personal Information", color: "text-blue-400" },
    { icon: Briefcase, label: "Organizing Work Experience", color: "text-green-400" },
    { icon: GraduationCap, label: "Formatting Education Details", color: "text-purple-400" },
    { icon: Award, label: "Adding Certifications", color: "text-orange-400" },
    { icon: FileText, label: "Finalizing Layout", color: "text-cyan-400" }
  ];

  useEffect(() => {
    document.title = "Resume - Sujal Lamichhane";
    
    const interval = setInterval(() => {
      setBuildingStage(prev => {
        if (prev < buildingStages.length - 1) {
          return prev + 1;
        } else {
          setIsComplete(true);
          clearInterval(interval);
          return prev;
        }
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const progressPercentage = ((buildingStage + 1) / buildingStages.length) * 100;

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
              Resume Building
            </h1>
            <p className="text-xl text-gray-300 mb-12">
              Your professional resume is being crafted with the latest information
            </p>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 md:p-12">
              {/* Progress Circle */}
              <div className="relative w-48 h-48 mx-auto mb-8">
                <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 144 144">
                  <circle
                    cx="72"
                    cy="72"
                    r="64"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="8"
                    fill="none"
                  />
                  <motion.circle
                    cx="72"
                    cy="72"
                    r="64"
                    stroke="url(#progressGradient)"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: progressPercentage / 100 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    style={{
                      strokeDasharray: "402.12",
                      strokeDashoffset: `${402.12 * (1 - progressPercentage / 100)}`
                    }}
                  />
                  <defs>
                    <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#3B82F6" />
                      <stop offset="50%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#06B6D4" />
                    </linearGradient>
                  </defs>
                </svg>
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white mb-2">
                      {Math.round(progressPercentage)}%
                    </div>
                    <div className="text-sm text-gray-400">Complete</div>
                  </div>
                </div>
              </div>

              {/* Building Stages */}
              <div className="space-y-4 mb-8">
                {buildingStages.map((stage, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ 
                      opacity: index <= buildingStage ? 1 : 0.3,
                      x: 0
                    }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-center gap-4 p-4 rounded-lg transition-all duration-300 ${
                      index <= buildingStage 
                        ? "bg-white/10 border border-white/20" 
                        : "bg-white/5 border border-white/5"
                    }`}
                  >
                    <div className={`p-2 rounded-full ${
                      index < buildingStage 
                        ? "bg-green-500/20 text-green-400" 
                        : index === buildingStage 
                          ? `bg-blue-500/20 ${stage.color}` 
                          : "bg-gray-500/20 text-gray-400"
                    }`}>
                      {index < buildingStage ? (
                        <CheckCircle className="h-5 w-5" />
                      ) : index === buildingStage ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        >
                          <stage.icon className="h-5 w-5" />
                        </motion.div>
                      ) : (
                        <stage.icon className="h-5 w-5" />
                      )}
                    </div>
                    <span className={`font-medium ${
                      index <= buildingStage ? "text-white" : "text-gray-500"
                    }`}>
                      {stage.label}
                    </span>
                    {index === buildingStage && !isComplete && (
                      <motion.div
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="ml-auto"
                      >
                        <Clock className="h-4 w-4 text-blue-400" />
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Completion Message */}
              <AnimatePresence>
                {isComplete && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-center space-y-6"
                  >
                    <div className="p-4 bg-green-500/20 border border-green-500/30 rounded-lg">
                      <CheckCircle className="h-8 w-8 text-green-400 mx-auto mb-2" />
                      <h3 className="text-xl font-semibold text-white mb-2">
                        Resume Ready!
                      </h3>
                      <p className="text-green-300">
                        Your professional resume has been successfully generated
                      </p>
                    </div>

                    <Button
                      className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 rounded-lg transition-all duration-300"
                      onClick={() => {
                        // Future: actual download functionality
                        alert("Resume download will be available soon!");
                      }}
                    >
                      <Download className="mr-2 h-5 w-5" />
                      Download Resume
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Building Animation */}
              {!isComplete && (
                <div className="text-center text-gray-400">
                  <motion.div
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Please wait while we craft your professional resume...
                  </motion.div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ResumePage;
