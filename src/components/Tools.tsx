
import { motion } from "framer-motion";
import { 
  Network, Bug, Database, Shield, 
  Wifi, Lock, Bot, Terminal, Search, Binary, Globe
} from "lucide-react";

// Updated tools array with personal experience context
const tools = [
  {
    category: "Network Analysis",
    items: ["Wireshark (Packet Analysis)", "Nmap (Port Scanning)", "TCPdump (Traffic Monitoring)", "Netcat (Network Testing)", "Angry IP Scanner"],
    icon: Network,
    color: "text-blue-400",
    description: "For network traffic analysis and security assessments"
  },
  {
    category: "Web Security",
    items: ["Burp Suite CE", "OWASP ZAP", "Nikto", "Gobuster", "DevTools"],
    icon: Bug,
    color: "text-purple-400",
    description: "Web application security testing and vulnerability assessment"
  },
  {
    category: "System Security",
    items: ["Metasploit Framework", "Nessus Essentials", "OpenVAS", "SELinux", "AppArmor"],
    icon: Shield,
    color: "text-red-400",
    description: "System hardening and vulnerability management"
  },
  {
    category: "Password Security",
    items: ["John the Ripper", "Hashcat", "KeePass", "LastPass", "2FA Tools"],
    icon: Lock,
    color: "text-amber-400",
    description: "Password auditing and secure credential management"
  },
  {
    category: "Wireless Security",
    items: ["Aircrack-ng", "Kismet", "WiFite", "inSSIDer", "hostapd"],
    icon: Wifi,
    color: "text-green-400",
    description: "WiFi network security assessment and monitoring"
  },
  {
    category: "Forensics Tools",
    items: ["Autopsy", "dd", "TestDisk", "Volatility", "Foremost"],
    icon: Search,
    color: "text-indigo-400",
    description: "Digital forensics and incident response"
  },
  {
    category: "Malware Analysis",
    items: ["VirusTotal", "Cuckoo Sandbox", "IDA Free", "Ghidra", "PEview"],
    icon: Binary,
    color: "text-teal-400",
    description: "Static and dynamic malware analysis"
  },
  {
    category: "Learning Resources",
    items: ["TryHackMe", "HackTheBox", "PortSwigger Academy", "Vulnweb"],
    icon: Bot,
    color: "text-cyan-400",
    description: "Hands-on practice and skill development platforms"
  },
  {
    category: "Miscellaneous Tools",
    items: ["Tor Browser", "ProxyChains", "Dark Web Analysis Tools", "AutoIpchanger", "Tails OS"],
    icon: Globe,
    color: "text-orange-400",
    description: "Anonymous browsing and dark web research tools"
  }
];

export const Tools = () => {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-cyber-dark to-black">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl font-bold text-white mb-3">Security Arsenal</h2>
          <p className="text-cyber-light/70 text-lg max-w-2xl mx-auto">
            Professional security tools I actively use for penetration testing, vulnerability assessment, and security research
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tools.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="glass-card p-5 rounded-lg border border-white/5 hover:border-cyber-accent/30 shadow-md hover:shadow-lg transition-all duration-200"
            >
              <div className="flex items-center gap-3 mb-3">
                <category.icon className={`h-7 w-7 ${category.color}`} />
                <h3 className="text-xl font-semibold text-white">{category.category}</h3>
              </div>
              <p className="text-cyber-light/60 text-sm mb-4">{category.description}</p>
              <ul className="space-y-2">
                {category.items.map((tool) => (
                  <li key={tool} className="text-cyber-light/80 flex items-center gap-2 text-sm">
                    <span className={`w-1.5 h-1.5 ${category.color} rounded-full`} />
                    {tool}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
