
import React from "react";
import { CommandHandler, AsyncCommandHandler } from "../types";

export const createNetworkSecurityCommands = (): Record<string, CommandHandler | AsyncCommandHandler> => {
  const commands: Record<string, CommandHandler | AsyncCommandHandler> = {
    nmap: (args: string) => {
      if (!args) {
        return (
          <div className="my-2 space-y-2">
            <p className="text-red-400">Error: No target specified.</p>
            <p className="text-gray-400">Usage: nmap [options] target</p>
            <p className="text-gray-400">Example: nmap 192.168.1.1</p>
          </div>
        );
      }

      return (
        <div className="my-2 space-y-1 font-mono">
          <p className="text-cyber-gold">Starting Nmap scan for {args}...</p>
          <p className="text-cyber-light">Scanning {args} [1000 ports]</p>
          <div className="text-gray-400 my-1">
            <p>PORT     STATE SERVICE</p>
            <p>22/tcp   open  ssh</p>
            <p>80/tcp   open  http</p>
            <p>443/tcp  open  https</p>
            <p>3306/tcp open  mysql</p>
            <p>5432/tcp open  postgresql</p>
          </div>
          <p className="text-green-400 mt-2">Nmap scan completed in 0.45s</p>
        </div>
      );
    },

    "nmap me": () => {
      return (
        <div className="my-2 space-y-1 font-mono">
          <p className="text-cyber-gold">Starting Nmap scan for portfolio.local...</p>
          <p className="text-cyber-light">Scanning portfolio.local [1000 ports]</p>
          <div className="text-gray-400 my-1">
            <p>PORT     STATE SERVICE</p>
            <p>22/tcp   open  ssh</p>
            <p>80/tcp   open  http</p>
            <p>443/tcp  open  https</p>
            <p>8080/tcp open  http-alt</p>
            <p>9000/tcp open  cslistener</p>
          </div>
          <p className="text-green-400 mt-2">Nmap scan completed in 0.38s</p>
          <p className="text-cyan-300 mt-1">Host seems to be running a web server. Try command: scanme</p>
        </div>
      );
    },

    scanme: () => {
      return (
        <div className="my-2 space-y-2">
          <p className="text-cyber-gold">Scanning website vulnerability analysis:</p>
          <div className="border border-gray-700 p-2 rounded">
            <p className="text-green-400">Server: Nginx/1.21.0</p>
            <p className="text-green-400">PHP version: 8.1.2</p>
            <p className="text-yellow-400">WordPress version: 6.0.1 (potentially outdated)</p>
            <p className="text-red-400">Potential vulnerability: Cross-Site Scripting in contact form</p>
            <p className="text-red-400">Open directory listing: /assets/backup/</p>
          </div>
          <p className="text-gray-400 mt-1 text-xs">This is a simulated scan for educational purposes only.</p>
        </div>
      );
    },

    ping: (args: string) => {
      if (!args) {
        return <p className="text-red-400">Usage: ping [host]</p>;
      }

      return (
        <div className="my-2 space-y-1 font-mono">
          <p>PING {args} ({args.includes(".") ? "192.168.1." + Math.floor(Math.random() * 255) : args}) 56(84) bytes of data.</p>
          <p>64 bytes from {args}: icmp_seq=1 ttl=64 time=0.{Math.floor(Math.random() * 999)} ms</p>
          <p>64 bytes from {args}: icmp_seq=2 ttl=64 time=0.{Math.floor(Math.random() * 999)} ms</p>
          <p>64 bytes from {args}: icmp_seq=3 ttl=64 time=0.{Math.floor(Math.random() * 999)} ms</p>
          <p>64 bytes from {args}: icmp_seq=4 ttl=64 time=0.{Math.floor(Math.random() * 999)} ms</p>
          <p className="mt-1">--- {args} ping statistics ---</p>
          <p>4 packets transmitted, 4 received, 0% packet loss, time 3ms</p>
          <p>rtt min/avg/max/mdev = 0.{Math.floor(Math.random() * 100)}/0.{Math.floor(Math.random() * 200)}/0.{Math.floor(Math.random() * 300)}/0.{Math.floor(Math.random() * 100)} ms</p>
        </div>
      );
    }
  };

  return commands;
};
