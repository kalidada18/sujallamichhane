
import { motion } from "framer-motion";
import { 
  Network, Bug, BookOpen, ShieldCheck, 
  Wifi, KeyRound, TerminalSquare, SearchCode, ScanEye, Zap, Globe
} from "lucide-react";

const tools = [
  {
    category: "Scanning & Enumeration",
    items: ["Nmap", "Nikto", "Dirb", "Enum4linux", "WhoIs", "Netstat", "Traceroute"],
    icon: SearchCode,
  },
  {
    category: "Web Security",
    items: ["OWASP ZAP", "Burp Suite (Community)", "SQLMap", "Browser Dev Tools", "CookieEditor"],
    icon: Bug,
  },
  {
    category: "Network Tools",
    items: ["Wireshark", "Tcpdump", "Netcat", "Ettercap", "Angry IP Scanner", "PuTTY"],
    icon: Network,
  },
  {
    category: "Penetration Testing",
    items: ["Metasploit", "Hydra", "Searchsploit", "John the Ripper", "Hashcat", "ProxyChains"],
    icon: Zap,
  },
  {
    category: "System Tools",
    items: ["GnuPG", "OpenSSL", "Git", "PowerShell", "Bash Scripting"],
    icon: TerminalSquare,
  },
  {
    category: "Password & Auth",
    items: ["KeePass", "Hashcat", "John the Ripper", "Crunch", "2FA Apps"],
    icon: KeyRound,
  },
  {
    category: "Wireless Testing",
    items: ["Aircrack-ng", "Fluxion", "Wifite", "Wifi Analyzer", "NetworkManager"],
    icon: Wifi,
  },
  {
    category: "OSINT & Investigation",
    items: ["Maltego", "VirusTotal", "Sandbox Analysis", "Strings", "Process Explorer"],
    icon: ScanEye,
  },
  {
    category: "Anonymity & Privacy",
    items: ["Tor Browser", "ProxyChains", "VPN Tools", "Tails OS", "I2P"],
    icon: Globe,
  },
  {
    category: "Learning Resources",
    items: ["TryHackMe", "HackTheBox", "PicoCTF", "PortSwigger Academy", "OWASP Resources"],
    icon: BookOpen,
  }
];

export const Tools = () => {
  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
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
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6"
          >
            Security Tools I've Used
          </motion.h2>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-base sm:text-lg max-w-3xl mx-auto leading-relaxed"
          >
            Professional security tools and technologies I've mastered throughout my cybersecurity career
          </motion.p>
          <div className="w-24 h-1 bg-foreground mx-auto mt-6 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {tools.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group"
            >
              <div className="bg-card border border-border rounded-xl p-6 h-full hover:shadow-medium hover:border-foreground/20 transition-all duration-300">
                <div className="flex items-center gap-4 mb-6 pb-4 border-b border-border">
                  <div className="p-3 rounded-xl bg-muted group-hover:bg-foreground group-hover:text-background transition-all duration-300">
                    <category.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground">
                      {category.category}
                    </h3>
                    <div className="h-1 w-12 bg-foreground/20 rounded-full mt-2 group-hover:w-16 transition-all duration-300" />
                  </div>
                </div>
                
                <ul className="space-y-3">
                  {category.items.map((tool, toolIndex) => (
                    <motion.li 
                      key={tool} 
                      className="text-muted-foreground flex items-center gap-3 text-sm group-hover:text-foreground transition-colors duration-300"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + toolIndex * 0.05 }}
                    >
                      <div className="w-2 h-2 rounded-full bg-foreground/30 group-hover:bg-foreground transition-colors duration-300" />
                      <span>{tool}</span>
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
