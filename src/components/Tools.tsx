
import { motion } from "framer-motion";
import { 
  Network, Bug, Database, Shield, 
  Wifi, Lock, Terminal, Search, Binary, Eye, Zap, Globe
} from "lucide-react";

const tools = [
  {
    category: "Scanning & Enumeration",
    items: ["Nmap", "Ping", "Netstat", "Traceroute", "WhoIs", "Nikto"],
    icon: Search,
    gradient: "from-cyan-500 to-blue-600",
    bgGradient: "from-cyan-500/10 to-blue-600/5",
    borderGradient: "from-cyan-500/30 to-blue-600/30",
  },
  {
    category: "Web Security",
    items: ["OWASP ZAP", "Burp Suite (Community)", "Browser Dev Tools", "CookieEditor", "Firefox"],
    icon: Bug,
    gradient: "from-purple-500 to-pink-600",
    bgGradient: "from-purple-500/10 to-pink-600/5",
    borderGradient: "from-purple-500/30 to-pink-600/30",
  },
  {
    category: "Network Tools",
    items: ["Wireshark", "Tcpdump", "Netcat", "Angry IP Scanner", "PuTTY", "Ettercap"],
    icon: Network,
    gradient: "from-blue-500 to-indigo-600",
    bgGradient: "from-blue-500/10 to-indigo-600/5",
    borderGradient: "from-blue-500/30 to-indigo-600/30",
  },
  {
    category: "Penetration Testing",
    items: ["Metasploit", "Hydra", "Crunch", "John the Ripper", "Hashcat", "ProxyChains"],
    icon: Zap,
    gradient: "from-red-500 to-orange-600",
    bgGradient: "from-red-500/10 to-orange-600/5",
    borderGradient: "from-red-500/30 to-orange-600/30",
  },
  {
    category: "System Tools",
    items: ["GnuPG", "OpenSSL", "Git", "PowerShell", "Bash Scripting"],
    icon: Terminal,
    gradient: "from-emerald-500 to-teal-600",
    bgGradient: "from-emerald-500/10 to-teal-600/5",
    borderGradient: "from-emerald-500/30 to-teal-600/30",
  },
  {
    category: "Password & Auth",
    items: ["KeePass", "Hashcat (Basic)", "John the Ripper (Basic)", "2FA Apps", "LastPass"],
    icon: Lock,
    gradient: "from-amber-500 to-yellow-600",
    bgGradient: "from-amber-500/10 to-yellow-600/5",
    borderGradient: "from-amber-500/30 to-yellow-600/30",
  },
  {
    category: "Wireless Testing",
    items: ["Wifi Analyzer", "NetworkManager", "Aircrack-ng", "inSSIDer", "Wifite"],
    icon: Wifi,
    gradient: "from-green-500 to-emerald-600",
    bgGradient: "from-green-500/10 to-emerald-600/5",
    borderGradient: "from-green-500/30 to-emerald-600/30",
  },
  {
    category: "OSINT & Investigation",
    items: ["Maltego", "VirusTotal", "Sandbox Analysis", "Strings", "Process Explorer"],
    icon: Eye,
    gradient: "from-indigo-500 to-purple-600",
    bgGradient: "from-indigo-500/10 to-purple-600/5",
    borderGradient: "from-indigo-500/30 to-purple-600/30",
  },
  {
    category: "Anonymity & Privacy",
    items: ["Tor Browser", "ProxyChains", "VPN Tools", "Tails OS", "I2P"],
    icon: Globe,
    gradient: "from-violet-500 to-purple-600",
    bgGradient: "from-violet-500/10 to-purple-600/5",
    borderGradient: "from-violet-500/30 to-purple-600/30",
  },
  {
    category: "Learning Resources",
    items: ["TryHackMe", "HackTheBox", "PicoCTF", "PortSwigger Academy", "OWASP Resources"],
    icon: Database,
    gradient: "from-teal-500 to-cyan-600",
    bgGradient: "from-teal-500/10 to-cyan-600/5",
    borderGradient: "from-teal-500/30 to-cyan-600/30",
  }
];

export const Tools = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#0A1020] to-[#0c1428] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-[100px] animate-pulse" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Security Tools I've Used
          </motion.h2>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-300 text-base sm:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed"
          >
            Professional security tools and technologies I've mastered throughout my cybersecurity career
          </motion.p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-6"></div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {tools.map((category, index) => (
            <motion.div
              key={category.category}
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
              <div className={`relative bg-gradient-to-br ${category.bgGradient} backdrop-blur-lg border border-white/10 rounded-xl p-6 sm:p-8 h-full transition-all duration-500 group-hover:border-white/20 group-hover:bg-white/5 overflow-hidden`}>
                {/* Hover gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.borderGradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-xl`} />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6 pb-4 border-b border-white/10">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${category.gradient} group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                      <category.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-200 group-hover:bg-clip-text transition-all duration-500">
                        {category.category}
                      </h3>
                      <div className={`h-1 w-12 bg-gradient-to-r ${category.gradient} rounded-full mt-2 group-hover:w-16 transition-all duration-500`} />
                    </div>
                  </div>
                  
                  <ul className="space-y-3">
                    {category.items.map((tool, toolIndex) => (
                      <motion.li 
                        key={tool} 
                        className="text-gray-300 flex items-center gap-3 text-sm sm:text-base group-hover:text-gray-200 transition-colors duration-300"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + toolIndex * 0.05 }}
                      >
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.gradient} flex-shrink-0 group-hover:scale-125 transition-transform duration-300`} />
                        <span className="group-hover:translate-x-1 transition-transform duration-300">{tool}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
