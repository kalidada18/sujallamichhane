
import { motion } from "framer-motion";

export const AboutMe = () => {
  return (
    <motion.div 
      className="responsive-margin"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
    >
      <motion.div 
        className="text-center mb-6 sm:mb-8"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      >
        <h3 className="heading-lg text-white font-playfair tracking-wider">
          About Me – Cybersecurity Professional & Visionary
        </h3>
      </motion.div>
      <motion.div 
        className="responsive-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <div className="card-responsive">
          {/* Enhanced background elements */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyber-purple/10 via-cyber-accent/10 to-cyber-blue/10 backdrop-blur-md rounded-xl" />
          <div className="absolute inset-0 rounded-xl border border-white/10 bg-gradient-to-r from-cyber-purple/20 via-cyber-accent/20 to-cyber-blue/20 opacity-60" />
          
          {/* Content with improved responsive spacing */}
          <div className="relative z-10 space-mobile">
            <p className="paragraph text-cyber-light/90">
              I specialize in network security, penetration testing, and digital forensics. My practical toolkit includes SIEM platforms (Splunk, ELK), IDS/IPS (Suricata, Zeek), firewall/ACL hardening, and secure network design—supported by hands-on assessments with Nmap, Burp Suite, Metasploit, and automation scripts.
            </p>
            
            <p className="paragraph text-cyber-light/90">
              Currently, I focus on research-driven offensive security in isolated lab environments—building attack paths, validating detections, and turning findings into actionable fixes. I perform malware triage and traffic analysis with Wireshark, Volatility, Procmon, and YARA, plus sandboxing to refine incident response playbooks end-to-end.
            </p>
            
            <p className="paragraph text-cyber-light/90">
              Long term, I aim to build a cybersecurity and digital forensics consultancy in Nepal that strengthens organizational resilience, accelerates cybercrime investigations, and advances national security capabilities through engineering-first practices, training, and open knowledge.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
