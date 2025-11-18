
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Minimize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChatMessage } from './chatbot/components/ChatMessage';
import { TypingIndicator } from './chatbot/components/TypingIndicator';
import { ChatInput } from './chatbot/components/ChatInput';
import { useChatAPI } from './chatbot/hooks/useChatAPI';
import { useDebounce } from './chatbot/hooks/useDebounce';
import { saveChatHistory, loadChatHistory, clearChatHistory } from './chatbot/utils/chatStorage';
import { Message } from './chatbot/types';

export const EnhancedChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [hasNewMessage, setHasNewMessage] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { sendMessage, isLoading, isOnline } = useChatAPI();

  // Initialize with welcome message and load history
  useEffect(() => {
    const savedMessages = loadChatHistory();
    if (savedMessages.length > 0) {
      setMessages(savedMessages);
    } else {
      const welcomeMessage: Message = {
        id: 'welcome',
        content: "Hi there! I'm Lyra, Sujal's AI assistant. I can help you learn about his cybersecurity expertise, projects, and experience. How can I help you today?",
        role: 'assistant',
        timestamp: new Date()
      };
      setMessages([welcomeMessage]);
    }
  }, []);

  // Save messages to localStorage whenever they change
  useEffect(() => {
    if (messages.length > 0) {
      saveChatHistory(messages);
    }
  }, [messages]);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(scrollToBottom, 100);
    }
  }, [messages, isOpen, isLoading]);

  // Debounced send message
  const debouncedSendMessage = useDebounce(async (messageContent: string) => {
    await sendMessage(messageContent, (assistantMessage: Message) => {
      setMessages(prev => [...prev, assistantMessage]);
      if (!isOpen) {
        setHasNewMessage(true);
      }
    });
  }, 300);

  const handleSendMessage = (messageContent: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      content: messageContent,
      role: 'user',
      timestamp: new Date()
    };

    // Add user message immediately for instant feedback
    setMessages(prev => [...prev, userMessage]);
    
    // Send to API with debounce
    debouncedSendMessage(messageContent);
  };

  const handleClearHistory = () => {
    clearChatHistory();
    const welcomeMessage: Message = {
      id: 'welcome-' + Date.now(),
      content: "Chat cleared! Hi there! I'm Lyra, Sujal's AI assistant. How can I help you today?",
      role: 'assistant',
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
  };

  const handleOpenChat = () => {
    setIsOpen(true);
    setHasNewMessage(false);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 100 }}
      >
        <div className="relative">
          <Button
            onClick={handleOpenChat}
            className="rounded-full w-14 h-14 bg-gradient-to-r from-cyber-purple to-cyber-blue hover:from-cyber-blue hover:to-cyber-purple shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 text-cyber-light"
          >
            <MessageCircle className="h-6 w-6" />
          </Button>
          
          {/* Notification Badge */}
          {hasNewMessage && !isOpen && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 w-4 h-4 bg-cyber-gold rounded-full border-2 border-cyber-light"
            />
          )}
        </div>
      </motion.div>

      {/* Chat Interface */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-2rem)] h-[600px] max-h-[calc(100vh-3rem)] bg-gradient-to-br from-cyber-dark via-cyber-navy to-cyber-deepnavy border border-cyber-light/10 rounded-2xl shadow-2xl backdrop-blur-lg overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-cyber-light/10 bg-gradient-to-r from-cyber-dark to-cyber-navy">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyber-purple to-cyber-blue flex items-center justify-center">
                    <span className="text-cyber-light font-semibold text-sm">L</span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-cyber-green rounded-full border-2 border-cyber-dark"></div>
                </div>
                <div>
                  <h3 className="text-cyber-light font-semibold">Lyra</h3>
                  <div className="flex items-center gap-1.5">
                    <div className={`w-1.5 h-1.5 rounded-full ${isOnline ? 'bg-green-400' : 'bg-red-400'} animate-pulse`} />
                    <p className="text-cyber-accent text-xs">{isOnline ? 'Online' : 'Maintenance'}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="text-cyber-muted hover:text-cyber-light hover:bg-cyber-light/10 rounded-full w-8 h-8 p-0"
                >
                  <Minimize2 className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="text-cyber-muted hover:text-cyber-light hover:bg-cyber-light/10 rounded-full w-8 h-8 p-0"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 h-[calc(100%-140px)]">
              <div className="p-4 space-y-4">
                {messages.map((message, index) => (
                  <ChatMessage key={`${message.id}-${index}`} message={message} />
                ))}
                
                {isLoading && <TypingIndicator />}
                
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Input */}
            <ChatInput
              onSendMessage={handleSendMessage}
              onClearHistory={handleClearHistory}
              disabled={isLoading}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
