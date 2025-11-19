export interface KnowledgeEntry {
  keywords: string[];
  response: string;
  category: string;
}

export const portfolioKnowledge: KnowledgeEntry[] = [
  {
    keywords: ['who', 'you', 'name', 'introduce'],
    response: "I'm Sujal Lamichhane, a Certified Ethical Hacker v13 and cybersecurity professional from Nepal. I specialize in network security, penetration testing, digital forensics, and security operations.",
    category: 'introduction'
  },
  {
    keywords: ['skills', 'expertise', 'specialize', 'good at'],
    response: "My core skills include:\n• Network Security (pfSense, Suricata, OPNSense)\n• SIEM platforms (Wazuh, Splunk)\n• SOAR automation (Shuffle SOAR)\n• Penetration Testing & Ethical Hacking\n• Digital Forensics & Malware Analysis\n• Threat Intelligence & Incident Response",
    category: 'skills'
  },
  {
    keywords: ['certifications', 'certified', 'ceh', 'credentials'],
    response: "I hold the Certified Ethical Hacker v13 (CEH) certification from EC-Council, which validates my expertise in ethical hacking methodologies, penetration testing, and cybersecurity defense techniques.",
    category: 'certifications'
  },
  {
    keywords: ['education', 'study', 'college', 'university', 'degree'],
    response: "I studied at Forbes College, which is affiliated with Asia Pacific University (APU). My education focused on cybersecurity, network security, and information technology.",
    category: 'education'
  },
  {
    keywords: ['project', 'work', 'soc', 'framework'],
    response: "My major project is the 'Integration of Open-Source and Enterprise Security Tools for a Unified SOC Framework'. This includes integrating pfSense, Suricata, Wazuh, Shuffle SOAR, TheHive, and Cortex to create an automated security operations center with real-time threat intelligence and automated incident response.",
    category: 'projects'
  },
  {
    keywords: ['tools', 'technology', 'tech stack'],
    response: "I work with:\n• Firewalls: pfSense, Fortinet, OPNSense\n• SIEM: Wazuh, Splunk\n• SOAR: Shuffle SOAR\n• IDS/IPS: Suricata\n• Threat Intelligence: TheHive, Cortex, AlienVault OTX, VirusTotal\n• Programming: Python, REST APIs",
    category: 'tools'
  },
  {
    keywords: ['contact', 'email', 'reach', 'hire'],
    response: "You can contact me at lamichhanesujal18@gmail.com or connect with me on LinkedIn at https://www.linkedin.com/in/sujal-lamichhane/",
    category: 'contact'
  },
  {
    keywords: ['location', 'where', 'from', 'live'],
    response: "I'm based in Chitwan, Bagmati, Nepal.",
    category: 'location'
  },
  {
    keywords: ['experience', 'background', 'career'],
    response: "I have hands-on experience in designing secure network architectures, performing vulnerability assessments, and executing cyber threat investigations. I specialize in penetration testing within isolated environments, malware analysis, network traffic inspection, and incident response.",
    category: 'experience'
  },
  {
    keywords: ['goal', 'future', 'vision', 'plan'],
    response: "My vision is to establish a specialized cybersecurity and digital forensics consultancy to strengthen organizational digital resilience, advance cybercrime investigation capabilities, and contribute to Nepal's evolving cybersecurity landscape.",
    category: 'goals'
  },
  {
    keywords: ['hello', 'hi', 'hey', 'greetings'],
    response: "Hello! I'm Lyra, Sujal Lamichhane's AI assistant. I can help you learn about Sujal's cybersecurity expertise, projects, skills, and professional background. What would you like to know?",
    category: 'greeting'
  },
  {
    keywords: ['help', 'what can you'],
    response: "I can help you learn about:\n• Sujal's skills and expertise\n• His certifications (CEH v13)\n• His projects and work\n• His education and background\n• How to contact him\n\nFeel free to ask me anything!",
    category: 'help'
  },
  {
    keywords: ['network security', 'firewall', 'pfsense'],
    response: "Sujal has extensive experience in network security, including designing and implementing secure network architectures using pfSense, Fortinet, and OPNSense firewalls. He specializes in IDS/IPS configuration with Suricata and automated threat blocking.",
    category: 'network_security'
  },
  {
    keywords: ['siem', 'wazuh', 'splunk', 'monitoring'],
    response: "Sujal works with SIEM platforms including Wazuh and Splunk for security monitoring, log analysis, and threat detection. He has implemented comprehensive security operations centers with real-time alerting and automated incident response.",
    category: 'siem'
  },
  {
    keywords: ['automation', 'soar', 'shuffle'],
    response: "Sujal specializes in SOAR automation using Shuffle SOAR to create automated security playbooks. His implementations have reduced manual alert handling by approximately 60% through automated threat intelligence integration and real-time IP blocking.",
    category: 'soar'
  }
];

export const findBestMatch = (userMessage: string): string | null => {
  const message = userMessage.toLowerCase();
  const words = message.split(/\s+/);
  
  let bestMatch: KnowledgeEntry | null = null;
  let maxMatches = 0;
  
  for (const entry of portfolioKnowledge) {
    let matches = 0;
    for (const keyword of entry.keywords) {
      if (message.includes(keyword.toLowerCase())) {
        matches++;
      }
    }
    
    // Check for word matches
    for (const word of words) {
      for (const keyword of entry.keywords) {
        if (word === keyword.toLowerCase()) {
          matches += 2; // Give more weight to exact word matches
        }
      }
    }
    
    if (matches > maxMatches && matches > 0) {
      maxMatches = matches;
      bestMatch = entry;
    }
  }
  
  return bestMatch ? bestMatch.response : null;
};
