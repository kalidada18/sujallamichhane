
import { motion } from "framer-motion";
import { 
  Network, Bug, Database, Shield, Cpu, 
  Wifi, Lock, Bot, Terminal, Binary, Webhook, Globe
} from "lucide-react";

// Optimized tools array with Kali Linux tools
const tools = [
  {
    category: "Reconnaissance",
    items: ["Nmap", "Netdiscover", "Recon-ng", "theHarvester", "Maltego"],
    icon: Search,
    color: "text-cyan-400",
  },
  {
    category: "Web Application Analysis",
    items: ["Burp Suite", "OWASP ZAP", "Nikto", "SQLMap", "WPScan"],
    icon: Bug,
    color: "text-purple-400",
  },
  {
    category: "Network Analysis",
    items: ["Wireshark", "Tcpdump", "Bettercap", "Ettercap", "NetworkMiner"],
    icon: Network,
    color: "text-blue-400",
  },
  {
    category: "Exploitation Tools",
    items: ["Metasploit", "Exploit-DB", "BeEF", "Social Engineer Toolkit", "Armitage"],
    icon: Binary,
    color: "text-red-400",
  },
  {
    category: "Password Attacks",
    items: ["Hashcat", "John the Ripper", "Hydra", "CeWL", "Crunch"],
    icon: Lock,
    color: "text-amber-400",
  },
  {
    category: "Wireless Analysis",
    items: ["Aircrack-ng", "Kismet", "Wifite", "Reaver", "Bully"],
    icon: Wifi,
    color: "text-green-400",
  },
  {
    category: "Forensics Tools",
    items: ["Autopsy", "Foremost", "Binwalk", "Volatility", "Scalpel"],
    icon: Search,
    color: "text-indigo-400",
  },
  {
    category: "Reporting Tools",
    items: ["Dradis", "MagicTree", "Faraday", "Customized Reports", "Data Visualization"],
    icon: Bot,
    color: "text-teal-400",
  }
];

// Missing import for Search icon
import { Search } from "lucide-react";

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
          <h2 className="text-3xl font-bold text-white mb-3">Security Tools & Arsenal</h2>
          <p className="text-cyber-light/70 text-lg max-w-2xl mx-auto">
            Advanced Kali Linux security tools for comprehensive penetration testing and security analysis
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
