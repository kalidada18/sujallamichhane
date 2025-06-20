
import { motion } from "framer-motion";
import { Sparkles, Shield, Target, Zap, Flame, CheckCircle } from "lucide-react";

export const HireMe = () => {
  const features = [
    {
      id: 1,
      icon: <Shield className="h-8 w-8 text-blue-400" />,
      title: "Security First Mindset",
      description: "Deep understanding of cybersecurity principles and best practices that ensure comprehensive protection for digital assets.",
      gradient: "from-blue-500/20 to-blue-600/10",
      borderGradient: "from-blue-500/30 to-blue-600/50"
    },
    {
      id: 2,
      icon: <Target className="h-8 w-8 text-purple-400" />,
      title: "Strategic Problem Solver",
      description: "Proven track record in identifying, analyzing and mitigating complex security vulnerabilities across various systems.",
      gradient: "from-purple-500/20 to-purple-600/10",
      borderGradient: "from-purple-500/30 to-purple-600/50"
    },
    {
      id: 3,
      icon: <Zap className="h-8 w-8 text-yellow-400" />,
      title: "Adaptive Expertise",
      description: "Rapidly master new technologies and security frameworks to stay ahead of emerging cyber threats and challenges.",
      gradient: "from-yellow-500/20 to-yellow-600/10",
      borderGradient: "from-yellow-500/30 to-yellow-600/50"
    },
    {
      id: 4,
      icon: <Sparkles className="h-8 w-8 text-cyan-400" />,
      title: "Innovation Driven",
      description: "Passionate about researching and implementing cutting-edge security solutions that provide superior protection.",
      gradient: "from-cyan-500/20 to-cyan-600/10",
      borderGradient: "from-cyan-500/30 to-cyan-600/50"
    },
    {
      id: 5,
      icon: <Flame className="h-8 w-8 text-red-400" />,
      title: "Results Focused",
      description: "Unwavering determination to achieve security objectives, regardless of obstacles, with meticulous attention to detail.",
      gradient: "from-red-500/20 to-red-600/10",
      borderGradient: "from-red-500/30 to-red-600/50"
    },
    {
      id: 6,
      icon: <CheckCircle className="h-8 w-8 text-green-400" />,
      title: "Ethical Leadership",
      description: "Committed to maintaining the highest standards of integrity and ethical practice in all security operations.",
      gradient: "from-green-500/20 to-green-600/10",
      borderGradient: "from-green-500/30 to-green-600/50"
    }
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#0A1020] to-[#080810] relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-[150px] animate-soft-pulse" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-6xl mx-auto"
        >
          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent mb-6"
          >
            Why Choose Me?
          </motion.h2>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-300 mb-12 sm:mb-16 text-base sm:text-lg lg:text-xl max-w-4xl mx-auto leading-relaxed"
          >
            With expertise in cybersecurity and ethical hacking, I bring a unique combination of technical knowledge, 
            innovative thinking, and unwavering dedication to protecting digital environments.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ 
                  y: -8, 
                  scale: 1.02,
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
                className="group relative"
              >
                <div className={`relative bg-gradient-to-br ${feature.gradient} backdrop-blur-lg border border-white/10 rounded-xl p-6 sm:p-8 h-full transition-all duration-500 group-hover:border-white/20 group-hover:bg-white/5 overflow-hidden`}>
                  {/* Hover gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.borderGradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-xl`} />
                  
                  <div className="relative z-10">
                    <div className="flex items-start gap-4 mb-6">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${feature.gradient} border border-white/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                        {feature.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-200 group-hover:bg-clip-text transition-all duration-500">
                          {feature.title}
                        </h3>
                        <div className={`h-1 w-16 bg-gradient-to-r ${feature.borderGradient} rounded-full group-hover:w-24 transition-all duration-500`} />
                      </div>
                    </div>
                    
                    <p className="text-gray-300 text-base sm:text-lg leading-relaxed group-hover:text-gray-200 transition-colors duration-500">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
