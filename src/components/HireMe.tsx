
import { motion } from "framer-motion";
import { Sparkles, Shield, Target, Zap } from "lucide-react";
import { Button } from "./ui/button";

export const HireMe = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#0A1020] to-[#080810]">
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
            className="glass-card p-8 rounded-2xl mb-12 border border-cyber-accent/20"
          >
            <h2 className="text-4xl font-bold bg-gradient-to-r from-cyber-purple via-cyber-accent to-cyber-blue bg-clip-text text-transparent mb-6">
              Why Hire Me?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="p-6 glass-card rounded-lg"
              >
                <Shield className="h-8 w-8 text-cyber-accent mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-white mb-2">Security First Mindset</h3>
                <p className="text-cyber-light/60">
                  Deep understanding of cybersecurity principles and best practices
                </p>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="p-6 glass-card rounded-lg"
              >
                <Target className="h-8 w-8 text-cyber-purple mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-white mb-2">Problem Solver</h3>
                <p className="text-cyber-light/60">
                  Proven track record in identifying and mitigating security vulnerabilities
                </p>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="p-6 glass-card rounded-lg"
              >
                <Zap className="h-8 w-8 text-cyber-gold mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-white mb-2">Fast Learner</h3>
                <p className="text-cyber-light/60">
                  Quickly adapt to new technologies and security challenges
                </p>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="p-6 glass-card rounded-lg"
              >
                <Sparkles className="h-8 w-8 text-cyber-blue mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-white mb-2">Innovation Driven</h3>
                <p className="text-cyber-light/60">
                  Passionate about exploring cutting-edge security solutions
                </p>
              </motion.div>
            </div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="mt-12"
            >
              <Button
                className="bg-cyber-accent text-black hover:bg-cyber-accent/90 transform transition-all duration-300 px-8 py-6 text-lg"
                asChild
              >
                <a href="#contact">Let's Secure Your Future Together</a>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
