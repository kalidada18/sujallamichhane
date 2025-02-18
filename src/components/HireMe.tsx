
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Shield, Target, Zap, Flame } from "lucide-react";
import { useState } from "react";

interface FeatureCard {
  id: number;
  icon: JSX.Element;
  title: string;
  description: string;
  color: string;
}

export const HireMe = () => {
  const [selectedCard, setSelectedCard] = useState<number | null>(null);

  const features: FeatureCard[] = [
    {
      id: 1,
      icon: <Shield className="h-8 w-8 text-cyber-accent" />,
      title: "Security First Mindset",
      description: "Deep understanding of cybersecurity principles and best practices",
      color: "text-cyber-accent"
    },
    {
      id: 2,
      icon: <Target className="h-8 w-8 text-cyber-purple" />,
      title: "Problem Solver",
      description: "Proven track record in identifying and mitigating security vulnerabilities",
      color: "text-cyber-purple"
    },
    {
      id: 3,
      icon: <Zap className="h-8 w-8 text-cyber-gold" />,
      title: "Fast Learner",
      description: "Quickly adapt to new technologies and security challenges",
      color: "text-cyber-gold"
    },
    {
      id: 4,
      icon: <Sparkles className="h-8 w-8 text-cyber-blue" />,
      title: "Innovation Driven",
      description: "Passionate about exploring cutting-edge security solutions",
      color: "text-cyber-blue"
    },
    {
      id: 5,
      icon: <Flame className="h-8 w-8 text-cyber-accent" />,
      title: "Hunger for Success",
      description: "Driven by an unwavering determination to achieve goals, regardless of obstacles",
      color: "text-cyber-accent"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#0A1020] to-[#080810] relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="glass-card p-8 rounded-2xl mb-12 border border-cyber-accent/20 relative"
          >
            <h2 className="text-4xl font-bold bg-gradient-to-r from-cyber-purple via-cyber-accent to-cyber-blue bg-clip-text text-transparent mb-6">
              Why Choose Me?
            </h2>

            <div className="flex flex-col gap-6 mt-8">
              <AnimatePresence>
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.id}
                    layoutId={`card-${feature.id}`}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    onClick={() => setSelectedCard(selectedCard === feature.id ? null : feature.id)}
                    className={`p-6 glass-card rounded-lg cursor-pointer transition-all duration-300 
                      ${selectedCard && selectedCard !== feature.id ? 'opacity-50' : ''}`}
                  >
                    <div className="flex items-center gap-4">
                      <motion.div 
                        className={`${feature.color}`}
                        animate={{ 
                          scale: [1, 1.2, 1],
                          rotate: [0, 360]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          repeatType: "reverse"
                        }}
                      >
                        {feature.icon}
                      </motion.div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                        <p className="text-cyber-light/60">{feature.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyber-accent/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyber-purple/20 rounded-full blur-[100px]" />
      </div>
    </section>
  );
};
