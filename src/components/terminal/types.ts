
import React from "react";

export type CommandHistory = {
  command: string;
  output: React.ReactNode;
  isError?: boolean;
};

export type BrowserFingerprint = {
  os: string;
  browser: string;
  screenSize: string;
  timezone: string;
  language: string;
  deviceType: string;
  colorDepth: number;
  pixelRatio: number;
  userAgent: string;
  ip?: string;
  location?: string;
  ipInfo?: {
    ip: string;
    city?: string;
    region?: string;
    country?: string;
    loc?: string;
    org?: string;
    postal?: string;
    timezone?: string;
  };
  dorks?: string[];
};

export type TerminalState = "closed" | "booting" | "open";

export type DorkResult = {
  platform: string;
  url: string;
  username: string;
  description?: string;
};

// Command handler types
export type CommandHandler = (args?: string) => React.ReactNode;
export type AsyncCommandHandler = (args?: string) => Promise<React.ReactNode>;
