import React from "react";
import { CommandHistory, CommandHandler } from "../types";
import { playClickSound } from "../utils/terminalCommands";

// Split system commands into logical groupings
export const createSystemCommands = (
  setCommandHistory: React.Dispatch<React.SetStateAction<CommandHistory[]>>,
  setMatrixMode: React.Dispatch<React.SetStateAction<boolean>>,
  matrixMode: boolean,
  terminalRef: React.RefObject<HTMLDivElement>,
  setTerminalTheme: React.Dispatch<React.SetStateAction<"cyber" | "matrix" | "alert">>,
  terminalTheme: string,
  setAlertMode: React.Dispatch<React.SetStateAction<boolean>>,
  navigate: (path: string) => void,
  // New parameters for root user functionality
  setIsRoot?: React.Dispatch<React.SetStateAction<boolean>>,
  isRoot?: boolean
): Record<string, CommandHandler> => {
  // Information commands
  const infoCommands: Record<string, CommandHandler> = {
    sysinfo: () => (
      <div className="space-y-1 my-1">
        <p><span className="text-blue-400">OS:</span> Kali Linux 2023.1</p>
        <p><span className="text-blue-400">Kernel:</span> 6.1.0-kali5-amd64</p>
        <p><span className="text-blue-400">Shell:</span> bash 5.2.15</p>
        <p><span className="text-blue-400">RAM:</span> 16.0 GB</p>
        <p><span className="text-blue-400">GPU:</span> NVIDIA RTX 3060</p>
        <p><span className="text-blue-400">CPU:</span> AMD Ryzen 7 5800X (16) @ 3.800GHz</p>
      </div>
    ),

    uptime: () => {
      const now = new Date();
      const hours = Math.floor(Math.random() * 720);
      const minutes = Math.floor(Math.random() * 60);
      const seconds = Math.floor(Math.random() * 60);
      const load = [(Math.random() * 2).toFixed(2), (Math.random() * 1.5).toFixed(2), (Math.random() * 1).toFixed(2)];
      
      return (
        <div className="my-2 font-mono">
          <p>{now.toLocaleTimeString()} up {hours}:{minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}, 1 user, load average: {load.join(', ')}</p>
        </div>
      );
    },

    uname: (args: string) => {
      if (args === "-a") {
        return (
          <p className="my-2 font-mono">
            Linux portfolio 6.1.0-kali5-amd64 #1 SMP PREEMPT_DYNAMIC Debian 6.1.27-1kali1 (2023-05-08) x86_64 GNU/Linux
          </p>
        );
      }
      return <p className="my-2 font-mono">Linux</p>;
    },

    df: (args: string) => {
      return (
        <div className="my-2 space-y-1 font-mono text-xs sm:text-sm">
          <p>Filesystem     1K-blocks      Used Available Use% Mounted on</p>
          <p>/dev/sda1      103079200  51288080  46540692  53% /</p>
          <p>/dev/sda2      524288000 103125032 420915564  20% /data</p>
          <p>tmpfs            8192000     12800   8179200   1% /tmp</p>
        </div>
      );
    },

    ps: (args: string) => {
      if (args === "aux") {
        return (
          <div className="my-2 space-y-1 font-mono text-xs">
            <p>USER        PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND</p>
            <p>root          1  0.0  0.1 169520 11260 ?        Ss   May20   0:02 /sbin/init</p>
            <p>root         41  0.0  0.0      0     0 ?        I    May20   0:00 [kworker/0:1]</p>
            <p>root        567  0.0  0.2 241644 23112 ?        Ss   May20   0:00 /usr/sbin/sshd</p>
            <p>root        642  0.0  0.2 618540 22856 ?        Ssl  May20   0:02 /usr/sbin/nginx</p>
            <p>kali       1024  0.0  0.3 722140 31552 tty1     Ss   May20   0:00 -bash</p>
          </div>
        );
      }
      return (
        <div className="my-2 space-y-1 font-mono">
          <p>  PID TTY          TIME CMD</p>
          <p>  983 pts/0    00:00:00 bash</p>
          <p> 1250 pts/0    00:00:00 ps</p>
        </div>
      );
    },
  };

  // System management commands
  const managementCommands: Record<string, CommandHandler> = {
    reboot: () => {
      playClickSound();
      setCommandHistory(prev => [...prev, { 
        command: "",
        output: <p className="text-yellow-400">System rebooting in 3 seconds...</p>
      }]);
      
      setTimeout(() => {
        setCommandHistory([{ 
          command: "",
          output: (
            <>
              <p className="text-cyber-accent mb-2">System rebooted successfully!</p>
              <p className="text-cyber-accent mb-2">
                Welcome to the Terminal. Type <span className="text-cyber-gold font-mono">help</span> to see available commands.
              </p>
            </>
          )
        }]);
      }, 3000);
      
      return <p className="blinking text-red-500">REBOOT INITIATED</p>;
    },

    boot: () => {
      playClickSound();
      const bootSequence = [
        { text: "Initializing system...", delay: 500 },
        { text: "BIOS Version 2.5.3 detected", delay: 400 },
        { text: "CPU: AMD Ryzen 7 5800X @ 3.8GHz", delay: 300 },
        { text: "Memory check: 16384MB OK", delay: 400 },
        { text: "Loading kernel...", delay: 600 },
        { text: "Starting services...", delay: 500 },
        { text: "Network interfaces... OK", delay: 300 },
        { text: "Security modules... OK", delay: 300 },
        { text: "Login services... OK", delay: 300 },
        { text: "System ready!", delay: 400 }
      ];
      
      setCommandHistory([]);
      let totalDelay = 0;
      
      bootSequence.forEach((item, index) => {
        totalDelay += item.delay;
        setTimeout(() => {
          setCommandHistory(prev => [...prev, { 
            command: "", 
            output: <p className="text-green-400">{item.text}</p> 
          }]);
        }, totalDelay);
      });
      
      setTimeout(() => {
        setCommandHistory(prev => [...prev, { 
          command: "",
          output: (
            <>
              <p className="text-cyber-accent mb-2">Welcome to the Terminal. Type <span className="text-cyber-gold font-mono">help</span> to see available commands.</p>
            </>
          )
        }]);
      }, totalDelay + 800);
      
      return <p className="blinking text-green-500">SYSTEM BOOTING...</p>;
    },

    "sudo apt update": () => {
      playClickSound();
      
      const updateSequence = [
        { text: "Reading package lists... Done", delay: 500 },
        { text: "Building dependency tree... Done", delay: 400 },
        { text: "Reading state information... Done", delay: 300 },
        { text: "Hit:1 http://kali.mirror.cyber.test/kali kali-rolling InRelease", delay: 200 },
        { text: "Get:2 http://security.kali.org/kali-security kali-security InRelease [30.6 kB]", delay: 300 },
        { text: "Get:3 http://packages.kali.org/kali main Release [35.4 kB]", delay: 200 },
        { text: "Fetched 66.0 kB in 2s (33.0 kB/s)", delay: 300 },
        { text: "Reading package lists... Done", delay: 200 },
        { text: "Building dependency tree... Done", delay: 300 },
        { text: "Reading state information... Done", delay: 200 },
        { text: "All packages are up to date.", delay: 400 }
      ];
      
      let totalDelay = 0;
      
      updateSequence.forEach((item, index) => {
        totalDelay += item.delay;
        setTimeout(() => {
          setCommandHistory(prev => [...prev, { 
            command: "", 
            output: <p className="text-cyber-light font-mono">{item.text}</p> 
          }]);
        }, totalDelay);
      });
      
      return <p className="text-cyber-accent">Starting package updates...</p>;
    },
  };

  // Visualization/theme commands
  const visualCommands: Record<string, CommandHandler> = {
    decrypt: () => {
      playClickSound();
      setTerminalTheme(terminalTheme === "cyber" ? "matrix" : "cyber");
      return <p>Terminal decryption {terminalTheme === "cyber" ? "enabled" : "disabled"}</p>;
    },

    "code red": () => {
      playClickSound();
      setTerminalTheme("alert");
      setAlertMode(true);
      
      setTimeout(() => {
        setTerminalTheme("cyber");
        setAlertMode(false);
      }, 5000);
      
      return (
        <div className="space-y-1 my-2">
          <p className="text-red-500 font-bold text-lg blinking">⚠️ ALERT MODE ACTIVATED ⚠️</p>
          <p className="text-red-300">Security breach detected! Countermeasures engaged.</p>
          <p className="text-gray-300 text-sm">(Alert mode will deactivate in 5 seconds)</p>
        </div>
      );
    },

    matrix: () => {
      playClickSound();
      setMatrixMode(!matrixMode);
      return <p className="text-green-400">Matrix mode {matrixMode ? "deactivated" : "activated"}</p>;
    },
  };

  // Destructive commands
  const destructiveCommands: Record<string, CommandHandler> = {
    "rm -rf /": () => {
      playClickSound();
      setTimeout(() => {
        navigate("/*");
      }, 2000);
      
      return (
        <div>
          <p className="text-red-500 font-bold">DANGER: System self-destruct initiated!</p>
          <p className="text-red-300">Deleting system files...</p>
          <p className="text-red-300 blinking">Critical error! System destabilizing...</p>
        </div>
      );
    },

    selfdestruct: () => {
      playClickSound();
      const countdownMessages = [
        { text: "⚠️ SELF-DESTRUCT SEQUENCE INITIATED ⚠️", delay: 500 },
        { text: "Countdown: 5...", delay: 1000 },
        { text: "Countdown: 4...", delay: 1000 },
        { text: "Countdown: 3...", delay: 1000 },
        { text: "Countdown: 2...", delay: 1000 },
        { text: "Countdown: 1...", delay: 1000 },
        { text: "🔥 BOOM! 🔥", delay: 500 }
      ];
      
      let totalDelay = 0;
      
      countdownMessages.forEach((item, index) => {
        totalDelay += item.delay;
        setTimeout(() => {
          setCommandHistory(prev => [...prev, { 
            command: "", 
            output: <p className="text-red-500 font-bold">{item.text}</p> 
          }]);
          
          if (terminalRef.current) {
            terminalRef.current.style.transform = `translate(${Math.random() * 10 - 5}px, ${Math.random() * 10 - 5}px)`;
            setTimeout(() => {
              if (terminalRef.current) {
                terminalRef.current.style.transform = 'none';
              }
            }, 100);
          }
        }, totalDelay);
      });
      
      setTimeout(() => {
        window.location.reload();
      }, totalDelay + 1000);
      
      return <p className="blinking text-red-500 font-bold">⚠️ WARNING: SELF-DESTRUCT INITIATED ⚠️</p>;
    },
  };

  // New file management commands
  const fileCommands: Record<string, CommandHandler> = {
    ls: (args: string) => {
      // Different directory listings based on arguments
      if (args === "-la") {
        return (
          <div className="my-2 space-y-1 font-mono text-xs sm:text-sm">
            <p>total 32</p>
            <p>drwxr-xr-x  5 kali kali 4096 May 20 10:24 .</p>
            <p>drwxr-xr-x 22 kali kali 4096 May 20 09:15 ..</p>
            <p>-rw-------  1 kali kali  168 May 20 10:22 .bash_history</p>
            <p>-rw-r--r--  1 kali kali  220 May 20 09:15 .bash_logout</p>
            <p>-rw-r--r--  1 kali kali 3526 May 20 09:15 .bashrc</p>
            <p>drwxr-xr-x  3 kali kali 4096 May 20 09:15 .config</p>
            <p>-rw-r--r--  1 kali kali   73 May 20 10:24 flag.txt</p>
            <p>drwx------  3 kali kali 4096 May 20 09:15 .gnupg</p>
            <p>drwxr-xr-x  2 kali kali 4096 May 20 09:15 projects</p>
          </div>
        );
      }
      return (
        <div className="my-2 grid grid-cols-3 sm:grid-cols-4 gap-x-4 gap-y-1 font-mono text-xs sm:text-sm">
          <span className="text-blue-400">projects</span>
          <span className="text-gray-300">docs</span>
          <span className="text-gray-300">tools</span>
          <span className="text-cyan-300">flag.txt</span>
          <span className="text-gray-300">scripts</span>
          <span className="text-gray-300">backups</span>
          <span className="text-gray-300">logs</span>
          <span className="text-gray-300">data</span>
        </div>
      );
    },
    
    cat: (args: string) => {
      const files: Record<string, React.ReactNode> = {
        "flag.txt": (
          <p className="text-cyber-gold">
            Congratulations! You found the flag: KALI_CTF{"h4ck3r_pr0f3ss10n4l"}
          </p>
        ),
        "/etc/passwd": (
          <div className="text-xs overflow-x-auto whitespace-pre">
            <p>root:x:0:0:root:/root:/bin/bash</p>
            <p>daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin</p>
            <p>bin:x:2:2:bin:/bin:/usr/sbin/nologin</p>
            <p>sys:x:3:3:sys:/dev:/usr/sbin/nologin</p>
            <p>sync:x:4:65534:sync:/bin:/bin/sync</p>
            <p>games:x:5:60:games:/usr/games:/usr/sbin/nologin</p>
            <p>man:x:6:12:man:/var/cache/man:/usr/sbin/nologin</p>
            <p>kali:x:1000:1000:Kali,,,:/home/kali:/bin/bash</p>
          </div>
        ),
        "/etc/hosts": (
          <div className="text-xs overflow-x-auto whitespace-pre">
            <p>127.0.0.1    localhost</p>
            <p>::1          localhost ip6-localhost ip6-loopback</p>
            <p>fe00::0      ip6-localnet</p>
            <p>ff00::0      ip6-mcastprefix</p>
            <p>ff02::1      ip6-allnodes</p>
            <p>ff02::2      ip6-allrouters</p>
            <p>192.168.1.100 portfolio.local</p>
          </div>
        ),
        "README.md": (
          <div className="text-xs overflow-x-auto whitespace-pre">
            <p># Kali Linux Terminal</p>
            <p></p>
            <p>This is an interactive terminal simulation for demonstration and educational purposes.</p>
            <p></p>
            <p>## Available Commands</p>
            <p>- Type `help` to see available commands</p>
            <p>- Try `sudo su` to gain root privileges</p>
          </div>
        ),
      };

      if (args && files[args]) {
        return files[args];
      } else if (args) {
        return <p className="text-red-400">cat: {args}: No such file or directory</p>;
      } else {
        return <p className="text-red-400">Usage: cat [file]</p>;
      }
    },
    
    touch: (args: string) => {
      if (!args) {
        return <p className="text-red-400">Usage: touch [filename]</p>;
      }
      return <p>Created file: {args}</p>;
    },
    
    mkdir: (args: string) => {
      if (!args) {
        return <p className="text-red-400">Usage: mkdir [directory]</p>;
      }
      return <p>Created directory: {args}</p>;
    },
  };

  // New sudo/user management commands 
  const userCommands: Record<string, CommandHandler> = {
    "sudo su": () => {
      if (setIsRoot) {
        setIsRoot(true);
      }
      return (
        <p className="text-green-500">
          Switched to root user. You now have full system privileges.
        </p>
      );
    },
    
    exit: () => {
      if (isRoot && setIsRoot) {
        setIsRoot(false);
        return <p className="text-cyber-light">Logged out from root. Back to regular user.</p>;
      }
      return <p className="text-red-400">Not in a subshell or logged in as another user.</p>;
    },
    
    passwd: () => {
      return (
        <div className="space-y-1 my-2">
          <p>Changing password for kali.</p>
          <p className="text-yellow-400">Current password: [Hidden for security]</p>
          <p className="text-yellow-400">New password: [Hidden for security]</p>
          <p className="text-yellow-400">Retype new password: [Hidden for security]</p>
          <p className="text-green-500">passwd: password updated successfully</p>
        </div>
      );
    },
    
    "sudo -i": () => {
      return userCommands["sudo su"]();
    },
  };

  // Combine all command categories
  return {
    ...infoCommands,
    ...managementCommands,
    ...visualCommands,
    ...destructiveCommands,
    ...fileCommands,
    ...userCommands
  };
};
