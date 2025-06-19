
import { motion } from "framer-motion";
import { 
  Network, Bug, Database, Shield, 
  Wifi, Lock, Terminal, Search, Binary
} from "lucide-react";

const tools = [
  {
    category: "Reconnaissance & Scanning",
    items: ["Nmap", "Masscan", "Netstat", "Traceroute", "WhoIs"],
    icon: Search,
    color: "text-cyan-400",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/30",
  },
  {
    category: "Web Application Security",
    items: ["OWASP ZAP", "Burp Suite Professional", "SQLMap", "Nikto", "DirBuster"],
    icon: Bug,
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/30",
  },
  {
    category: "Network Analysis",
    items: ["Wireshark", "Tcpdump", "Netcat", "Angry IP Scanner", "Ettercap"],
    icon: Network,
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/30",
  },
  {
    category: "System Administration",
    items: ["GnuPG", "OpenSSL", "Git", "PowerShell", "Advanced Bash Scripting"],
    icon: Binary,
    color: "text-red-400",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/30",
  },
  {
    category: "Cryptography & Authentication",
    items: ["Hashcat", "John the Ripper", "KeePass", "2FA Implementation", "PKI Management"],
    icon: Lock,
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/30",
  },
  {
    category: "Wireless Security",
    items: ["Aircrack-ng", "Wifite", "Kismet", "NetworkManager", "RF Analysis"],
    icon: Wifi,
    color: "text-green-400",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/30",
  },
  {
    category: "Malware Analysis",
    items: ["VirusTotal", "Sandbox Analysis", "Ghidra", "Process Explorer", "YARA"],
    icon: Shield,
    color: "text-indigo-400", 
    bgColor: "bg-indigo-500/10",
    borderColor: "border-indigo-500/30",
  },
  {
    category: "Professional Development",
    items: ["TryHackMe", "HackTheBox", "Offensive Security", "SANS Training", "CVE Research"],
    icon: Terminal,
    color: "text-teal-400",
    bgColor: "bg-teal-500/10",
    borderColor: "border-teal-500/30",
  }
];

export const Tools = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-[#0F1729] via-[#1A2332] to-[#0B1426]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.h2 
            className="text-4xl sm:text-5xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Professional Arsenal
          </motion.h2>
          <motion.p 
            className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Advanced security tools and technologies mastered through years of professional cybersecurity practice
          </motion.p>
          <div className="w-32 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-8"></div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {tools.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="bg-gradient-to-br from-slate-800/60 to-slate-900/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl shadow-2xl hover:shadow-xl transition-all duration-300 group hover:border-slate-600/50"
            >
              <div className="p-8">
                <div className={`flex items-center gap-4 mb-6 pb-6 border-b ${category.borderColor}`}>
                  <div className={`p-3 rounded-xl ${category.bgColor} border ${category.borderColor}`}>
                    <category.icon className={`h-7 w-7 ${category.color}`} />
                  </div>
                  <h3 className="text-lg font-bold text-white leading-tight">{category.category}</h3>
                </div>
                <ul className="space-y-4">
                  {category.items.map((tool, toolIndex) => (
                    <motion.li 
                      key={tool} 
                      className="text-slate-300 flex items-center gap-3 text-sm font-medium"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8 + toolIndex * 0.1 }}
                    >
                      <span className={`w-2 h-2 ${category.color} rounded-full flex-shrink-0`} />
                      {tool}
                    </motion.li>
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
