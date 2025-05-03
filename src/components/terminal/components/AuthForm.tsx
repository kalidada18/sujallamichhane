
import React from "react";

interface AuthFormProps {
  authPassword: string;
  setAuthPassword: (password: string) => void;
  handleAuth: (e: React.FormEvent) => void;
}

export const AuthForm: React.FC<AuthFormProps> = ({
  authPassword,
  setAuthPassword,
  handleAuth,
}) => {
  return (
    <form onSubmit={handleAuth} className="flex items-center gap-2">
      <span className="text-cyber-accent">[sudo] password for kali:</span>
      <div className="relative flex-1">
        <input
          type="password"
          value={authPassword}
          onChange={(e) => setAuthPassword(e.target.value)}
          className="w-full bg-transparent outline-none text-cyber-light"
          autoFocus
        />
      </div>
    </form>
  );
};
