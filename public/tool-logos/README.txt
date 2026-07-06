Drop tool logos here as .webp (square, transparent background, ~128x128 or larger).

Filenames must match exactly (used by src/components/Skills.tsx):

  nmap.webp
  wazuh.webp
  suricata.webp
  autopsy.webp
  volatility.webp
  logrhythm.webp
  logpoint.webp
  abuseipdb.webp
  shuffle.webp
  mitre.webp

Any file missing here falls back to a colored monogram automatically, so nothing
renders broken. Tools with an official Simple Icons logo (Python, Bash, Metasploit,
Burp Suite, VirusTotal, Wireshark, Docker, Kali, Splunk, Fortinet, pfSense) load
from the CDN and need no local file.
