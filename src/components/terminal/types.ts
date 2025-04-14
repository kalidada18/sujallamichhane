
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
  ip?: string;
  location?: string;
};
