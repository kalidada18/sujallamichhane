
/**
 * Enhanced web scraping simulation for the terminal
 * For simulating Google dork results and online OSINT
 */

import { DorkResult } from "../types";

// Function to get simulated Google Dork results
export const simulateGoogleDorks = (username: string): string[] => {
  return [
    `site:github.com "${username}"`,
    `site:linkedin.com "people named ${username}"`,
    `site:twitter.com "@${username}"`,
    `site:instagram.com "${username}"`,
    `intext:"${username}" site:pastebin.com`,
    `intitle:"${username}" inurl:profile`,
    `"email" "${username}" filetype:pdf`,
    `"${username}" intitle:"curriculum vitae" OR intitle:"resume" filetype:pdf`,
    `site:stackoverflow.com user "${username}"`,
    `"${username}" site:facebook.com | site:twitter.com | site:instagram.com | site:linkedin.com`
  ];
};

// Simulate successful online OSINT results
export const simulateDorkResults = (username: string): DorkResult[] => {
  const platforms = [
    "github",
    "twitter",
    "linkedin",
    "instagram",
    "facebook",
    "reddit",
    "medium",
    "dev.to",
    "stackoverflow",
    "hackerone"
  ];
  
  // Shuffle and pick 3-5 platforms
  const shuffled = [...platforms].sort(() => 0.5 - Math.random());
  const selectedCount = Math.floor(Math.random() * 3) + 3; // 3-5 platforms
  const selectedPlatforms = shuffled.slice(0, selectedCount);
  
  return selectedPlatforms.map(platform => {
    let url = "";
    let description = "";
    
    switch(platform) {
      case "github":
        url = `https://github.com/${username}`;
        description = "Software repository and code sharing platform";
        break;
      case "twitter":
        url = `https://twitter.com/${username}`;
        description = "Social media platform for short messages";
        break;
      case "linkedin":
        url = `https://linkedin.com/in/${username}`;
        description = "Professional networking platform";
        break;
      case "instagram":
        url = `https://instagram.com/${username}`;
        description = "Photo and video sharing social network";
        break;
      case "facebook":
        url = `https://facebook.com/${username}`;
        description = "Social media and networking platform";
        break;
      case "reddit":
        url = `https://reddit.com/user/${username}`;
        description = "Discussion forums organized by topics";
        break;
      case "medium":
        url = `https://medium.com/@${username}`;
        description = "Online publishing platform for articles";
        break;
      case "dev.to":
        url = `https://dev.to/${username}`;
        description = "Community of software developers";
        break;
      case "stackoverflow":
        url = `https://stackoverflow.com/users/${Math.floor(Math.random() * 9999999)}/${username}`;
        description = "Q&A platform for programmers";
        break;
      case "hackerone":
        url = `https://hackerone.com/${username}`;
        description = "Security vulnerability coordination platform";
        break;
      default:
        url = `https://${platform}.com/${username}`;
    }
    
    return {
      platform,
      url,
      username: platform === "twitter" ? `@${username}` : username,
      description
    };
  });
};

// Get IP information using ipify and ipinfo.io APIs
export const getIpInfo = async () => {
  try {
    // First get the IP
    const ipResponse = await fetch('https://api.ipify.org?format=json');
    const ipData = await ipResponse.json();
    
    // Then get detailed info about the IP
    const infoResponse = await fetch(`https://ipinfo.io/${ipData.ip}/json`);
    const ipInfo = await infoResponse.json();
    
    return ipInfo;
  } catch (error) {
    console.error('Error fetching IP data:', error);
    return null;
  }
};
