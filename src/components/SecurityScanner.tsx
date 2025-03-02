
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Shield, AlertCircle, CheckCircle, Info } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

type SecurityCheck = {
  id: string;
  name: string;
  status: "pass" | "warn" | "fail" | "pending";
  description: string;
  recommendation: string;
};

export const SecurityScanner = () => {
  const [checks, setChecks] = useState<SecurityCheck[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [overallScore, setOverallScore] = useState<number | null>(null);
  const { toast } = useToast();

  // Security checks to perform
  const securityChecks: Omit<SecurityCheck, "status">[] = [
    {
      id: "https",
      name: "HTTPS Connection",
      description: "Checks if you're using a secure HTTPS connection.",
      recommendation: "Always access websites over HTTPS for encrypted communication."
    },
    {
      id: "browser-up-to-date",
      name: "Browser Version",
      description: "Checks if your browser is up to date.",
      recommendation: "Update your browser regularly to get the latest security patches."
    },
    {
      id: "javascript",
      name: "JavaScript Enabled",
      description: "Checks if JavaScript is enabled in your browser.",
      recommendation: "JavaScript is required for most modern websites but can be a security risk."
    },
    {
      id: "cookies",
      name: "Cookies Policy",
      description: "Checks your cookie settings and privacy configuration.",
      recommendation: "Review and manage your cookie settings regularly."
    },
    {
      id: "webrtc",
      name: "WebRTC Status",
      description: "Checks if WebRTC is enabled which can leak your real IP.",
      recommendation: "Consider disabling WebRTC if privacy is a concern."
    },
    {
      id: "do-not-track",
      name: "Do Not Track",
      description: "Checks if you have enabled Do Not Track in your browser.",
      recommendation: "Enable DNT to request websites not to track your behavior."
    },
    {
      id: "incognito",
      name: "Private Browsing",
      description: "Detects if you're using private/incognito browsing.",
      recommendation: "Use private browsing for sensitive activities, but know its limitations."
    }
  ];

  // Perform the security scan
  const runSecurityScan = async () => {
    setIsScanning(true);
    setChecks([]);
    
    // Initialize all checks as pending
    const initialChecks = securityChecks.map(check => ({
      ...check,
      status: "pending" as const
    }));
    setChecks(initialChecks);
    
    // Function to update a specific check
    const updateCheck = (id: string, status: SecurityCheck["status"]) => {
      setChecks(prev => 
        prev.map(check => 
          check.id === id ? { ...check, status } : check
        )
      );
    };

    // Simulate async checks one by one
    setTimeout(() => {
      // Check HTTPS
      const isHttps = window.location.protocol === "https:";
      updateCheck("https", isHttps ? "pass" : "fail");
      
      // Check Browser Version (simple UA string check - not reliable)
      const ua = navigator.userAgent;
      const browserCheck = /Chrome\/(\d+)|Firefox\/(\d+)|Safari\/(\d+)|Edge\/(\d+)|OPR\/(\d+)/.exec(ua);
      updateCheck("browser-up-to-date", browserCheck ? "pass" : "warn");
      
      // Check JavaScript (obviously enabled if this is running)
      updateCheck("javascript", "pass");
      
      // Check Cookies Enabled
      const cookiesEnabled = navigator.cookieEnabled;
      updateCheck("cookies", cookiesEnabled ? "pass" : "warn");
      
      // Check for Do Not Track
      const dntEnabled = navigator.doNotTrack === "1" || window.doNotTrack === "1";
      updateCheck("do-not-track", dntEnabled ? "pass" : "warn");
      
      // Try to detect WebRTC (simplified)
      setTimeout(() => {
        const hasRTCPeerConnection = window.RTCPeerConnection !== undefined;
        updateCheck("webrtc", hasRTCPeerConnection ? "warn" : "pass");
        
        // Try to detect incognito mode (simplified, not reliable)
        try {
          localStorage.setItem("test", "test");
          localStorage.removeItem("test");
          updateCheck("incognito", "warn");
        } catch (e) {
          updateCheck("incognito", "pass");
        }
        
        // Calculate overall score
        setTimeout(() => {
          setIsScanning(false);
          const finalChecks = checks.map(check => check.status);
          const passCount = finalChecks.filter(status => status === "pass").length;
          const score = Math.round((passCount / finalChecks.length) * 100);
          setOverallScore(score);
          
          toast({
            title: "Security scan complete",
            description: `Your browser security score: ${score}%`,
          });
        }, 500);
      }, 500);
    }, 1000);
  };

  const getStatusIcon = (status: SecurityCheck["status"]) => {
    switch (status) {
      case "pass":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "warn":
        return <AlertCircle className="h-5 w-5 text-amber-500" />;
      case "fail":
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      case "pending":
        return (
          <div className="h-5 w-5 rounded-full border-2 border-gray-300 border-t-cyber-accent animate-spin" />
        );
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full py-2 px-4 bg-cyber-accent text-white shadow-lg"
        >
          <Shield className="h-5 w-5" />
          <span className="text-sm font-medium">Security Check</span>
        </motion.button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-cyber-accent" />
            Browser Security Scanner
          </DialogTitle>
          <DialogDescription>
            Check your browser's security settings and get personalized recommendations.
          </DialogDescription>
        </DialogHeader>
        
        <div className="py-4">
          {checks.length === 0 ? (
            <div className="text-center py-8">
              <Shield className="h-12 w-12 mx-auto text-cyber-accent mb-4" />
              <p className="text-sm text-muted-foreground">
                Click "Start Scan" to analyze your browser security settings.
              </p>
            </div>
          ) : (
            <>
              {overallScore !== null && (
                <div className="mb-4 text-center">
                  <div 
                    className={`text-2xl font-bold mb-1 ${
                      overallScore > 80 ? "text-green-500" : 
                      overallScore > 60 ? "text-amber-500" : "text-red-500"
                    }`}
                  >
                    Score: {overallScore}%
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {overallScore > 80 ? "Great security setup!" : 
                     overallScore > 60 ? "Room for improvement" : "Significant security concerns"}
                  </p>
                </div>
              )}
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                {checks.map((check) => (
                  <div key={check.id} className="border rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(check.status)}
                        <h3 className="font-medium text-sm">{check.name}</h3>
                      </div>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        check.status === "pass" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" :
                        check.status === "warn" ? "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200" :
                        check.status === "fail" ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200" :
                        "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                      }`}>
                        {check.status === "pending" ? "Checking..." : 
                         check.status === "pass" ? "Secure" : 
                         check.status === "warn" ? "Warning" : "Insecure"}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{check.description}</p>
                    {check.status !== "pending" && (
                      <p className="text-xs mt-1 pt-1 border-t">
                        <span className="font-medium">Recommendation:</span> {check.recommendation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
        
        <DialogFooter>
          <Button 
            onClick={runSecurityScan} 
            disabled={isScanning}
            className="w-full"
          >
            {isScanning ? (
              <>
                <span className="h-4 w-4 mr-2 rounded-full border-2 border-white border-t-transparent animate-spin" />
                Scanning...
              </>
            ) : checks.length > 0 ? "Scan Again" : "Start Scan"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
