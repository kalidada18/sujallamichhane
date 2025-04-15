
import { BrowserFingerprint } from "../types";
import { simulateGoogleDorks } from "./webScraper";

// Helper to get browser fingerprint information
export const getBrowserFingerprint = async (): Promise<BrowserFingerprint> => {
  const userAgent = navigator.userAgent;
  
  // OS detection
  let os = "Unknown OS";
  if (userAgent.indexOf("Windows") !== -1) os = "Windows";
  else if (userAgent.indexOf("Mac") !== -1) os = "macOS";
  else if (userAgent.indexOf("Linux") !== -1) os = "Linux";
  else if (userAgent.indexOf("Android") !== -1) os = "Android";
  else if (userAgent.indexOf("iOS") !== -1 || userAgent.indexOf("iPhone") !== -1 || userAgent.indexOf("iPad") !== -1) os = "iOS";
  
  // More detailed OS version detection
  let osVersion = "";
  if (os === "Windows") {
    const winMatch = userAgent.match(/Windows NT (\d+\.\d+)/);
    if (winMatch) {
      const ntVersion = parseFloat(winMatch[1]);
      if (ntVersion === 10.0) osVersion = "10/11";
      else if (ntVersion === 6.3) osVersion = "8.1";
      else if (ntVersion === 6.2) osVersion = "8";
      else if (ntVersion === 6.1) osVersion = "7";
      else osVersion = winMatch[1];
    }
  } else if (os === "macOS") {
    const macMatch = userAgent.match(/Mac OS X (\d+[._]\d+)/);
    if (macMatch) {
      osVersion = macMatch[1].replace("_", ".");
    }
  } else if (os === "Android") {
    const androidMatch = userAgent.match(/Android (\d+(\.\d+)+)/);
    if (androidMatch) {
      osVersion = androidMatch[1];
    }
  } else if (os === "iOS") {
    const iosMatch = userAgent.match(/OS (\d+[._]\d+)/);
    if (iosMatch) {
      osVersion = iosMatch[1].replace("_", ".");
    }
  }
  
  // Browser detection with more precise versioning
  let browser = "Unknown Browser";
  let browserVersion = "";
  
  if (userAgent.indexOf("Firefox") !== -1) {
    browser = "Firefox";
    const match = userAgent.match(/Firefox\/([\d.]+)/);
    if (match) browserVersion = match[1];
  } else if (userAgent.indexOf("Edge") !== -1 || userAgent.indexOf("Edg") !== -1) {
    browser = "Edge";
    const match = userAgent.match(/Edge\/([\d.]+)/) || userAgent.match(/Edg\/([\d.]+)/);
    if (match) browserVersion = match[1];
  } else if (userAgent.indexOf("Chrome") !== -1) {
    browser = "Chrome";
    const match = userAgent.match(/Chrome\/([\d.]+)/);
    if (match) browserVersion = match[1];
  } else if (userAgent.indexOf("Safari") !== -1) {
    browser = "Safari";
    const match = userAgent.match(/Version\/([\d.]+)/);
    if (match) browserVersion = match[1];
  } else if (userAgent.indexOf("Opera") !== -1 || userAgent.indexOf("OPR") !== -1) {
    browser = "Opera";
    const match = userAgent.match(/OPR\/([\d.]+)/) || userAgent.match(/Opera\/([\d.]+)/);
    if (match) browserVersion = match[1];
  }
  
  // Screen size
  const screenSize = `${window.screen.width}x${window.screen.height}`;
  
  // Timezone
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  
  // Language
  const language = navigator.language || "en-US";
  
  // Device Type
  let deviceType = "Desktop";
  if (/Mobi|Android|iPhone|iPad|iPod/i.test(userAgent)) {
    deviceType = /iPad/i.test(userAgent) ? "Tablet" : "Mobile";
  }
  
  // Get Google Dork search terms
  const dorks = simulateGoogleDorks("admin");

  try {
    // Try to get IP information
    const ipInfo = await getIpInfo();
    
    return {
      os: osVersion ? `${os} ${osVersion}` : os,
      browser: `${browser}/${browserVersion}`,
      screenSize,
      timezone,
      language,
      deviceType,
      colorDepth: window.screen.colorDepth,
      pixelRatio: window.devicePixelRatio || 1,
      userAgent: navigator.userAgent,
      ipInfo,
      dorks
    };
  } catch (error) {
    console.error("Error getting IP info:", error);
    
    return {
      os: osVersion ? `${os} ${osVersion}` : os,
      browser: `${browser}/${browserVersion}`,
      screenSize,
      timezone,
      language,
      deviceType,
      colorDepth: window.screen.colorDepth,
      pixelRatio: window.devicePixelRatio || 1,
      userAgent: navigator.userAgent,
      dorks
    };
  }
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
