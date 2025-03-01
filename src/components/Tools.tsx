
import { motion } from "framer-motion";
import { 
  Network, Bug, Database, Shield, Cpu, 
  Wifi, Lock, Bot, Terminal, Binary, Webhook, Globe
} from "lucide-react";

const tools = [
  {
    category: "Web Security",
    items: ["Burp Suite Pro", "OWASP ZAP", "Nikto", "SQLMap", "Acunetix"],
    icon: Bug,
  },
  {
    category: "Network Analysis",
    items: ["Wireshark", "Nmap", "Metasploit", "Hping3", "NetworkMiner"],
    icon: Network,
  },
  {
    category: "Malware Analysis",
    items: ["IDA Pro", "Ghidra", "x64dbg", "Process Monitor", "VirusTotal API"],
    icon: Binary,
  },
  {
    category: "Password & Access",
    items: ["Hashcat", "John the Ripper", "Hydra", "CeWL", "Custom Scripts"],
    icon: Lock,
  },
  {
    category: "Wireless Security",
    items: ["Aircrack-ng", "Kismet", "Wifite", "WiFi Pineapple", "Airgeddon"],
    icon: Wifi,
  },
  {
    category: "Infrastructure",
    items: ["Docker Security", "Kubernetes Security", "AWS Security Hub", "Azure Sentinel"],
    icon: Shield,
  },
  {
    category: "Web Proxies",
    items: ["Burp Collaborator", "ModSecurity", "Charles Proxy", "Fiddler"],
    icon: Globe,
  },
  {
    category: "Automation",
    items: ["Custom Security Scripts", "AI-Enhanced Tools", "Automated Scanners"],
    icon: Bot,
  }
];

export const Tools = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-cyber-dark to-black">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Security Tools & Arsenal</h2>
          <p className="text-cyber-light/60 text-lg">Advanced security tools and technologies for comprehensive protection</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 rounded-lg hover:bg-cyber-accent/5 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <category.icon className="h-8 w-8 text-cyber-accent" />
                <h3 className="text-xl font-semibold text-white">{category.category}</h3>
              </div>
              <ul className="space-y-2">
                {category.items.map((tool) => (
                  <li key={tool} className="text-cyber-light/60 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-cyber-accent rounded-full" />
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
