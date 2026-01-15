import { motion } from "framer-motion";
import { 
  Network, Bug, BookOpen, 
  Wifi, KeyRound, TerminalSquare, SearchCode, ScanEye, Zap, Globe, Wrench
} from "lucide-react";

const tools = [
  {
    category: "Scanning & Enumeration",
    items: ["Nmap", "Nikto", "Dirb", "Enum4linux", "WhoIs", "Netstat", "Traceroute"],
    icon: SearchCode,
    color: "from-blue-500/20 to-cyan-500/10",
    borderColor: "hover:border-blue-500/40"
  },
  {
    category: "Web Security",
    items: ["OWASP ZAP", "Burp Suite", "SQLMap", "Browser Dev Tools", "CookieEditor"],
    icon: Bug,
    color: "from-red-500/20 to-orange-500/10",
    borderColor: "hover:border-red-500/40"
  },
  {
    category: "Network Tools",
    items: ["Wireshark", "Tcpdump", "Netcat", "Ettercap", "Angry IP Scanner", "PuTTY"],
    icon: Network,
    color: "from-green-500/20 to-emerald-500/10",
    borderColor: "hover:border-green-500/40"
  },
  {
    category: "Penetration Testing",
    items: ["Metasploit", "Hydra", "Searchsploit", "John the Ripper", "Hashcat", "ProxyChains"],
    icon: Zap,
    color: "from-yellow-500/20 to-amber-500/10",
    borderColor: "hover:border-yellow-500/40"
  },
  {
    category: "System Tools",
    items: ["GnuPG", "OpenSSL", "Git", "PowerShell", "Bash Scripting"],
    icon: TerminalSquare,
    color: "from-purple-500/20 to-violet-500/10",
    borderColor: "hover:border-purple-500/40"
  },
  {
    category: "Password & Auth",
    items: ["KeePass", "Hashcat", "John the Ripper", "Crunch", "2FA Apps"],
    icon: KeyRound,
    color: "from-pink-500/20 to-rose-500/10",
    borderColor: "hover:border-pink-500/40"
  },
  {
    category: "Wireless Testing",
    items: ["Aircrack-ng", "Fluxion", "Wifite", "Wifi Analyzer", "NetworkManager"],
    icon: Wifi,
    color: "from-indigo-500/20 to-blue-500/10",
    borderColor: "hover:border-indigo-500/40"
  },
  {
    category: "OSINT & Investigation",
    items: ["Maltego", "VirusTotal", "Sandbox Analysis", "Strings", "Process Explorer"],
    icon: ScanEye,
    color: "from-teal-500/20 to-cyan-500/10",
    borderColor: "hover:border-teal-500/40"
  },
  {
    category: "Anonymity & Privacy",
    items: ["Tor Browser", "ProxyChains", "VPN Tools", "Tails OS", "I2P"],
    icon: Globe,
    color: "from-slate-500/20 to-gray-500/10",
    borderColor: "hover:border-slate-500/40"
  },
  {
    category: "Learning Resources",
    items: ["TryHackMe", "HackTheBox", "PicoCTF", "PortSwigger Academy", "OWASP Resources"],
    icon: BookOpen,
    color: "from-orange-500/20 to-red-500/10",
    borderColor: "hover:border-orange-500/40"
  }
];

export const Tools = () => {
  return (
    <section className="py-8 sm:py-12">
      {/* Hero Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-4xl mx-auto mb-12 sm:mb-16 px-4"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6"
        >
          <Wrench className="w-4 h-4" />
          Security Arsenal
        </motion.div>
        
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
          Tools &
          <span className="block text-accent">Technologies</span>
        </h1>
        
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Professional security tools and technologies mastered throughout my cybersecurity career for offensive and defensive operations.
        </p>
      </motion.div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 max-w-7xl mx-auto px-4">
        {tools.map((category, index) => {
          const Icon = category.icon;
          
          return (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.06, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="group"
            >
              <motion.div 
                className={`relative bg-card/80 backdrop-blur-xl border border-border rounded-2xl p-5 h-full transition-all duration-300 ${category.borderColor}`}
                whileHover={{ y: -4, scale: 1.01 }}
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-4 pb-3 border-b border-border">
                    <motion.div 
                      className="p-2.5 bg-muted rounded-xl group-hover:bg-foreground group-hover:text-background transition-all duration-300"
                      whileHover={{ rotate: 5 }}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.div>
                    <div>
                      <h3 className="text-sm font-bold text-foreground leading-tight">
                        {category.category}
                      </h3>
                      <p className="text-[10px] text-muted-foreground">{category.items.length} tools</p>
                    </div>
                  </div>
                  
                  {/* Tools List */}
                  <ul className="space-y-2">
                    {category.items.map((tool, toolIndex) => (
                      <motion.li 
                        key={tool}
                        className="flex items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 + toolIndex * 0.03 }}
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-accent/50 group-hover:bg-accent transition-colors duration-300" />
                        <span>{tool}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom Stats */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="max-w-4xl mx-auto mt-12 sm:mt-16 px-4"
      >
        <div className="grid grid-cols-4 gap-3 sm:gap-4 p-5 sm:p-6 bg-card/50 backdrop-blur-sm border border-border rounded-2xl">
          {[
            { label: "Categories", value: "10" },
            { label: "Total Tools", value: "60+" },
            { label: "Platforms", value: "5+" },
            { label: "Years Using", value: "3+" },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + idx * 0.1 }}
            >
              <p className="text-xl sm:text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-[10px] sm:text-xs text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
