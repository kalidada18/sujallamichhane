
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Clock, User, Briefcase, GraduationCap, Award, Wrench } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const ResumePage = () => {
  const [buildingStage, setBuildingStage] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const buildingStages = [
    { icon: User, label: "Compiling Your Personal Information", color: "text-blue-400" },
    { icon: Briefcase, label: "Organizing Your Work Experience", color: "text-green-400" },
    { icon: GraduationCap, label: "Formatting Your Education Details", color: "text-purple-400" },
    { icon: Award, label: "Adding Your Certifications", color: "text-orange-400" },
    { icon: Wrench, label: "Finalizing Your Resume", color: "text-yellow-400" }
  ];

  useEffect(() => {
    document.title = "Resume - Sujal Lamichhane";
    
    const interval = setInterval(() => {
      setBuildingStage(prev => {
        if (prev < buildingStages.length - 1) {
          return prev + 1;
        } else {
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
              Creating Your Resume
            </h1>
            <p className="text-xl text-gray-300 mb-12">
              Your professional resume is being crafted with precision and care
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
                    transition={{ duration: 0.8, ease: "easeInOut" }}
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
                    <motion.div 
                      className="text-3xl font-bold text-white mb-2"
                      key={progressPercentage}
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {Math.round(progressPercentage)}%
                    </motion.div>
                    <div className="text-sm text-gray-400">
                      {progressPercentage === 100 ? "Complete" : "In Progress"}
                    </div>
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
                    className={`flex items-center gap-4 p-4 rounded-lg transition-all duration-500 ${
                      index <= buildingStage 
                        ? "bg-white/10 border border-white/20" 
                        : "bg-white/5 border border-white/5"
                    }`}
                  >
                    <div className={`p-2 rounded-full transition-all duration-300 ${
                      index < buildingStage 
                        ? "bg-green-500/20 text-green-400" 
                        : index === buildingStage 
                          ? `bg-blue-500/20 ${stage.color}` 
                          : "bg-gray-500/20 text-gray-400"
                    }`}>
                      {index === buildingStage && buildingStage < buildingStages.length ? (
                        <motion.div
                          animate={{ 
                            rotateZ: buildingStage === buildingStages.length - 1 ? [0, 360] : 0,
                            scale: [1, 1.1, 1]
                          }}
                          transition={{ 
                            rotateZ: { duration: 2, repeat: Infinity, ease: "linear" },
                            scale: { duration: 0.6, repeat: Infinity }
                          }}
                        >
                          <stage.icon className="h-5 w-5" />
                        </motion.div>
                      ) : (
                        <stage.icon className="h-5 w-5" />
                      )}
                    </div>
                    <span className={`font-medium transition-colors duration-300 ${
                      index <= buildingStage ? "text-white" : "text-gray-500"
                    }`}>
                      {stage.label}
                    </span>
                    {index === buildingStage && buildingStage < buildingStages.length - 1 && (
                      <motion.div
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="ml-auto"
                      >
                        <Clock className="h-4 w-4 text-blue-400" />
                      </motion.div>
                    )}
                    {index < buildingStage && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="ml-auto"
                      >
                        <div className="h-4 w-4 rounded-full bg-green-400 flex items-center justify-center">
                          <span className="text-xs text-black">✓</span>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Completion Message */}
              {progressPercentage === 100 ? (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-center space-y-6"
                >
                  <div className="p-6 bg-green-500/20 border border-green-500/30 rounded-lg">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
                      className="h-12 w-12 bg-green-400 rounded-full mx-auto mb-4 flex items-center justify-center"
                    >
                      <FileText className="h-6 w-6 text-black" />
                    </motion.div>
                    <h3 className="text-2xl font-semibold text-white mb-2">
                      Your Resume is Ready!
                    </h3>
                    <p className="text-green-300">
                      Your professional resume has been successfully created
                    </p>
                  </div>
                </motion.div>
              ) : (
                <div className="text-center space-y-6">
                  <div className="p-4 bg-blue-500/20 border border-blue-500/30 rounded-lg">
                    <Wrench className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                    <h3 className="text-xl font-semibold text-white mb-2">
                      Crafting Your Resume
                    </h3>
                    <p className="text-blue-300">
                      Building your professional resume with attention to detail
                    </p>
                  </div>

                  <div className="text-center text-gray-400">
                    <motion.div
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      Assembling your professional experience and achievements...
                    </motion.div>
                  </div>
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
