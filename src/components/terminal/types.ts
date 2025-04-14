
import React from "react";

export type CommandHistory = {
  command: string;
  output: React.ReactNode;
  isError?: boolean;
};
