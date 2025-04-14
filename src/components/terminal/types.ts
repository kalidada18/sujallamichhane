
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
};

export type TerminalState = "closed" | "booting" | "open";

