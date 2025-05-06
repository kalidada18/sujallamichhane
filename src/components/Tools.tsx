
import { motion } from "framer-motion";
import { 
  Network, Bug, Database, Shield, 
  Wifi, Lock, Terminal, Search, Binary
} from "lucide-react";

const tools = [
  {
    category: "Scanning & Enumeration",
    items: ["Nmap", "Ping", "Netstat", "Traceroute", "WhoIs"],
    icon: Search,
    color: "text-cyan-400",
    bgColor: "bg-cyan-900/20",
    borderColor: "border-cyan-700/30",
  },
  {
    category: "Web Security",
    items: ["OWASP ZAP", "Burp Suite (Community)", "Browser Dev Tools", "CookieEditor", "Firefox"],
    icon: Bug,
    color: "text-purple-400",
    bgColor: "bg-purple-900/20",
    borderColor: "border-purple-700/30",
  },
  {
    category: "Network Tools",
    items: ["Wireshark", "Tcpdump", "Netcat", "Angry IP Scanner", "PuTTY"],
    icon: Network,
    color: "text-blue-400",
    bgColor: "bg-blue-900/20",
    borderColor: "border-blue-700/30",
  },
  {
    category: "System Tools",
    items: ["GnuPG", "OpenSSL", "Git", "PowerShell", "Bash Scripting"],
    icon: Binary,
    color: "text-red-400",
    bgColor: "bg-red-900/20",
    borderColor: "border-red-700/30",
  },
  {
    category: "Password & Auth",
    items: ["KeePass", "Hashcat (Basic)", "John the Ripper (Basic)", "2FA Apps", "LastPass"],
    icon: Lock,
    color: "text-amber-400",
    bgColor: "bg-amber-900/20",
    borderColor: "border-amber-700/30",
  },
  {
    category: "Wireless Testing",
    items: ["Wifi Analyzer", "NetworkManager", "Aircrack-ng (Basic)", "inSSIDer", "Wifite"],
    icon: Wifi,
    color: "text-green-400",
    bgColor: "bg-green-900/20",
    borderColor: "border-green-700/30",
  },
  {
    category: "Analysis Tools",
    items: ["VirusTotal", "Sandbox Analysis", "Strings", "Process Explorer", "Sysinternals"],
    icon: Search,
    color: "text-indigo-400", 
    bgColor: "bg-indigo-900/20",
    borderColor: "border-indigo-700/30",
  },
  {
    category: "Learning Resources",
    items: ["TryHackMe", "HackTheBox", "PicoCTF", "PortSwigger Academy", "OWASP Resources"],
    icon: Terminal,
    color: "text-teal-400",
    bgColor: "bg-teal-900/20",
    borderColor: "border-teal-700/30",
  }
];

export const Tools = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-cyber-dark to-black">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Security Tools I've Used</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Professional security tools and technologies I've mastered throughout my cybersecurity career
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-6"></div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 border border-gray-700/50 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="p-6">
                <div className={`flex items-center gap-3 mb-4 pb-4 border-b ${category.borderColor}`}>
                  <div className={`p-2 rounded-lg ${category.bgColor}`}>
                    <category.icon className={`h-6 w-6 ${category.color}`} />
                  </div>
                  <h3 className="text-lg font-bold text-white">{category.category}</h3>
                </div>
                <ul className="space-y-3">
                  {category.items.map((tool) => (
                    <li key={tool} className="text-gray-300 flex items-center gap-2 text-sm">
                      <span className={`w-1.5 h-1.5 ${category.color} rounded-full`} />
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
