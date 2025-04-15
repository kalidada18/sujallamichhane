
import { DorkResult, BrowserFingerprint } from "../types";
import { simulateDorkResults } from "./webScraper";
import { getBrowserFingerprint } from "./fingerprintUtils";

// Random OSINT data generator - now enhanced with more realistic data
export const generateOsintData = async (target: string) => {
  // Generate simulated OSINT results
  const socialResults = simulateDorkResults(target);
  
  // Get browser fingerprint
  const fingerprint = await getBrowserFingerprint();
  
  // Random breaches
  const breaches = [
    "HaveIBeenPwned", "Collection1", "Exploit.in", "LinkedIn2021", 
    "Adobe", "Dropbox", "Yahoo", "MyFitnessPal", "Canva"
  ];
  
  const numBreaches = Math.floor(Math.random() * 3) + 1; // 1-3 breaches
  const selectedBreaches = [];
  
  for (let i = 0; i < numBreaches; i++) {
    const randomIndex = Math.floor(Math.random() * breaches.length);
    selectedBreaches.push(breaches[randomIndex]);
    breaches.splice(randomIndex, 1);
  }

  // Locations (randomized or use real if available)
  let location = "Unknown";
  
  if (fingerprint.ipInfo?.city && fingerprint.ipInfo?.country) {
    location = `${fingerprint.ipInfo.city}, ${fingerprint.ipInfo.country}`;
  } else {
    const locations = [
      "New York, USA", "London, UK", "Tokyo, Japan", "Kathmandu, Nepal", 
      "Sydney, Australia", "Berlin, Germany", "San Francisco, USA", 
      "Toronto, Canada", "Mumbai, India", "Singapore"
    ];
    location = locations[Math.floor(Math.random() * locations.length)];
  }

  return {
    target,
    socials: socialResults,
    email: `${target}@example.com`,
    breaches: selectedBreaches,
    location,
    fingerprint
  };
};
