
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
    <div className="p-4 border-t border-white/10 bg-gradient-to-r from-[#0A1020] to-[#0c1428]">
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message... (or /clear to reset)"
            className="bg-white/5 border-white/10 text-white placeholder-gray-400 rounded-full pr-12 focus:ring-2 focus:ring-cyan-500/50 transition-all"
            disabled={disabled}
          />
          {inputValue.trim() && (
            <Button
              onClick={handleSend}
              disabled={disabled}
              size="sm"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 p-0"
            >
              <Send className="h-3 w-3" />
            </Button>
          )}
        </div>
        
        <Button
          onClick={onClearHistory}
          variant="ghost"
          size="sm"
          className="text-gray-400 hover:text-white hover:bg-white/10 rounded-full w-10 h-10 p-0"
          title="Clear chat history"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};
