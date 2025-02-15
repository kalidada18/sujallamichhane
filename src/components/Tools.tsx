
import { motion } from "framer-motion";
import { 
  Network, Bug, Database, Shield, Cpu, 
  Wifi, Lock, Bot, Terminal, Binary, Webhook
} from "lucide-react";

const tools = [
  {
    category: "Network Analysis",
    items: ["Wireshark", "Ethercap", "Nmap", "Tcpdump", "Hping3"],
    icon: Network,
  },
  {
    category: "Web Security",
    items: ["Burp Suite", "SQLMap", "Maltego", "Netcat"],
    icon: Bug,
  },
  {
    category: "Password & Access",
    items: ["Hydra", "John the Ripper", "Crunch", "Create Backdoor"],
    icon: Lock,
  },
  {
    category: "Wireless Security",
    items: ["Wifite", "Aircrack", "Mobile Development Kit"],
    icon: Wifi,
  },
  {
    category: "Infrastructure",
    items: ["Honeypot", "PRTG Monitoring", "Metasploit"],
    icon: Shield,
  },
  {
    category: "Advanced Tools",
    items: ["AI for Hacking", "Custom Security Scripts"],
    icon: Binary,
  },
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
          <p className="text-cyber-light/60">Professional security tools and technologies</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 rounded-lg"
            >
              <div className="flex items-center gap-4 mb-4">
                <category.icon className="h-8 w-8 text-cyber-accent" />
                <h3 className="text-xl font-semibold text-white">{category.category}</h3>
              </div>
              <ul className="space-y-2">
                {category.items.map((tool) => (
                  <li key={tool} className="text-cyber-light/60 flex items-center gap-2">
                    <span className="w-2 h-2 bg-cyber-accent rounded-full" />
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
