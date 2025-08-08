
import { motion } from 'framer-motion';
import { Bot, User } from 'lucide-react';
import { Message } from '../types';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage = ({ message }: ChatMessageProps) => {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-cyber-purple to-cyber-blue flex items-center justify-center">
          <Bot className="w-4 h-4 text-cyber-light" />
        </div>
      )}
      
      <div
        className={`max-w-[85%] p-3 rounded-2xl ${
          isUser
            ? 'bg-gradient-to-r from-cyber-purple to-cyber-blue text-cyber-light rounded-br-md'
            : 'bg-cyber-light/5 border border-cyber-light/10 text-cyber-light rounded-bl-md'
        }`}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
        <span className={`text-xs mt-1 block ${isUser ? 'text-cyber-light/70' : 'text-cyber-muted'}`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>

      {isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-cyber-light/5 border border-cyber-light/20 flex items-center justify-center">
          <User className="w-4 h-4 text-cyber-light" />
        </div>
      )}
    </motion.div>
  );
};
