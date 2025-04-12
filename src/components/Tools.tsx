
import { motion } from "framer-motion";
import { 
  Network, Bug, Database, Shield, 
  Wifi, Lock, Bot, Terminal, Search, Binary
} from "lucide-react";

// Simplified tools array with commonly used security tools
const tools = [
  {
    category: "Scanning & Enumeration",
    items: ["Nmap", "Ping", "Netstat", "Traceroute", "WhoIs"],
    icon: Search,
    color: "text-cyan-400",
  },
  {
    category: "Web Security",
    items: ["OWASP ZAP", "Burp Suite (Community)", "Browser Dev Tools", "CookieEditor", "Firefox"],
    icon: Bug,
    color: "text-purple-400",
  },
  {
    category: "Network Tools",
    items: ["Wireshark", "Tcpdump", "Netcat", "Angry IP Scanner", "PuTTY"],
    icon: Network,
    color: "text-blue-400",
  },
  {
    category: "System Tools",
    items: ["GnuPG", "OpenSSL", "Git", "PowerShell", "Bash Scripting"],
    icon: Binary,
    color: "text-red-400",
  },
  {
    category: "Password & Auth",
    items: ["KeePass", "Hashcat (Basic)", "John the Ripper (Basic)", "2FA Apps", "LastPass"],
    icon: Lock,
    color: "text-amber-400",
  },
  {
    category: "Wireless Testing",
    items: ["Wifi Analyzer", "NetworkManager", "Aircrack-ng (Basic)", "inSSIDer", "Wifite"],
    icon: Wifi,
    color: "text-green-400",
  },
  {
    category: "Analysis Tools",
    items: ["VirusTotal", "Sandbox Analysis", "Strings", "Process Explorer", "Sysinternals"],
    icon: Search,
    color: "text-indigo-400",
  },
  {
    category: "Learning Resources",
    items: ["TryHackMe", "HackTheBox", "PicoCTF", "PortSwigger Academy", "OWASP Resources"],
    icon: Bot,
    color: "text-teal-400",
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
          <h2 className="text-3xl font-bold text-white mb-3">Security Tools I've Used</h2>
          <p className="text-cyber-light/70 text-lg max-w-2xl mx-auto">
            Practical security tools and resources I've personally worked with during my cybersecurity journey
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
