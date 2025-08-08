
import { useState, KeyboardEvent } from 'react';
import { Send, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  onClearHistory: () => void;
  disabled: boolean;
}

export const ChatInput = ({ onSendMessage, onClearHistory, disabled }: ChatInputProps) => {
  const [inputValue, setInputValue] = useState('');

  const handleSend = () => {
    if (!inputValue.trim() || disabled) return;
    
    if (inputValue.trim() === '/clear') {
      onClearHistory();
      setInputValue('');
      return;
    }
    
    onSendMessage(inputValue.trim());
    setInputValue('');
  };

  const handleKeyPress = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="p-4 border-t border-cyber-light/10 bg-gradient-to-r from-cyber-dark to-cyber-navy">
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message... (or /clear to reset)"
            className="bg-cyber-light/5 border-cyber-light/10 text-cyber-light placeholder-cyber-muted rounded-full pr-12 focus:ring-2 focus:ring-cyber-accent/50 transition-all"
            disabled={disabled}
          />
          {inputValue.trim() && (
            <Button
              onClick={handleSend}
              disabled={disabled}
              size="sm"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-gradient-to-r from-cyber-purple to-cyber-blue hover:from-cyber-blue hover:to-cyber-purple p-0"
            >
              <Send className="h-3 w-3" />
            </Button>
          )}
        </div>
        
        <Button
          onClick={onClearHistory}
          variant="ghost"
          size="sm"
          className="text-cyber-muted hover:text-cyber-light hover:bg-cyber-light/10 rounded-full w-10 h-10 p-0"
          title="Clear chat history"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};
