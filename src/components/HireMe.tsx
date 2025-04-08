
import { motion } from "framer-motion";
import { Sparkles, Shield, Target, Zap, Flame, CheckCircle } from "lucide-react";

const HireMe = () => {
  const features = [
    {
      id: 1,
      icon: <Shield className="h-8 w-8 text-cyber-accent" />,
      title: "Security First Mindset",
      description: "Deep understanding of cybersecurity principles and best practices that ensure comprehensive protection for digital assets.",
      color: "text-cyber-accent"
    },
    {
      id: 2,
      icon: <Target className="h-8 w-8 text-cyber-purple" />,
      title: "Strategic Problem Solver",
      description: "Proven track record in identifying, analyzing and mitigating complex security vulnerabilities across various systems.",
      color: "text-cyber-purple"
    },
    {
      id: 3,
      icon: <Zap className="h-8 w-8 text-cyber-gold" />,
      title: "Adaptive Expertise",
      description: "Rapidly master new technologies and security frameworks to stay ahead of emerging cyber threats and challenges.",
      color: "text-cyber-gold"
    },
    {
      id: 4,
      icon: <Sparkles className="h-8 w-8 text-cyber-blue" />,
      title: "Innovation Driven",
      description: "Passionate about researching and implementing cutting-edge security solutions that provide superior protection.",
      color: "text-cyber-blue"
    },
    {
      id: 5,
      icon: <Flame className="h-8 w-8 text-cyber-accent" />,
      title: "Results Focused",
      description: "Unwavering determination to achieve security objectives, regardless of obstacles, with meticulous attention to detail.",
      color: "text-cyber-accent"
    },
    {
      id: 6,
      icon: <CheckCircle className="h-8 w-8 text-cyber-green" />,
      title: "Ethical Leadership",
      description: "Committed to maintaining the highest standards of integrity and ethical practice in all security operations.",
      color: "text-cyber-green"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#0A1020] to-[#080810] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyber-accent/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyber-purple/20 rounded-full blur-[100px] animate-pulse" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-6xl mx-auto"
        >
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyber-purple via-cyber-accent to-cyber-blue bg-clip-text text-transparent mb-6"
          >
            Why Choose Me?
          </motion.h2>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-cyber-light/80 mb-12 text-lg max-w-3xl mx-auto"
          >
            With expertise in cybersecurity and ethical hacking, I bring a unique combination of technical knowledge, 
            innovative thinking, and unwavering dedication to protecting digital environments.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6 rounded-xl border border-cyber-accent/10 hover:border-cyber-accent/30 transition-all duration-300 group hover:bg-cyber-dark/40"
              >
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg ${feature.color} bg-white/5 group-hover:bg-white/10 transition-colors`}>
                    {feature.icon}
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-cyber-accent transition-colors">{feature.title}</h3>
                    <p className="text-cyber-light/70 group-hover:text-cyber-light/90 transition-colors">{feature.description}</p>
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

export default HireMe;
