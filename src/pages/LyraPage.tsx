import { useEffect } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { EnhancedChatbot } from "@/components/EnhancedChatbot";
import { Bot, Sparkles } from "lucide-react";

const LyraPage = () => {
  useEffect(() => {
    document.title = "Lyra - AI Assistant | Sujal Lamichhane (CEH)";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A1020]">
      <Navigation />
      <motion.div 
        className="container mx-auto px-4 pt-28 pb-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-indigo-500/20 blur-2xl rounded-full"></div>
                <div className="relative bg-gradient-to-r from-indigo-500 to-purple-500 p-6 rounded-full">
                  <Bot className="w-12 h-12 text-white" />
                </div>
              </div>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
              Meet Lyra
            </h1>
            
            <div className="flex items-center justify-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <p className="text-xl text-indigo-300">
                Your AI-Powered Assistant
              </p>
            </div>
            
            <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
              Lyra is an intelligent chatbot designed to help you learn more about my cybersecurity expertise, 
              projects, and professional background. Ask anything you'd like to know!
            </p>
          </motion.div>

          {/* Chatbot Component */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 blur-3xl -z-10"></div>
            <EnhancedChatbot />
          </motion.div>

          {/* Info Cards */}
          <motion.div
            className="grid md:grid-cols-3 gap-6 mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl">
              <h3 className="text-indigo-400 font-semibold mb-2">24/7 Available</h3>
              <p className="text-gray-300 text-sm">
                Ask questions anytime and get instant responses
              </p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl">
              <h3 className="text-indigo-400 font-semibold mb-2">Context-Aware</h3>
              <p className="text-gray-300 text-sm">
                Lyra understands my background and expertise
              </p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl">
              <h3 className="text-indigo-400 font-semibold mb-2">Helpful & Friendly</h3>
              <p className="text-gray-300 text-sm">
                Get detailed answers in a conversational manner
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
      <Footer />
    </div>
  );
};

export default LyraPage;
