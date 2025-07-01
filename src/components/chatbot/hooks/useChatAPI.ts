
import { useState } from 'react';
import { Message } from '../types';

const OPENROUTER_API_KEY = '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';
const API_URL = 'https://openrouter.ai/api/v1/chat/completions';

export const useChatAPI = () => {
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async (message: string, onMessage: (message: Message) => void) => {
    setIsLoading(true);
    
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://lyrasecurity.pages.dev',
          'X-Title': 'Sujal Portfolio Chatbot'
        },
        body: JSON.stringify({
          model: 'deepseek/deepseek-chat',
          messages: [
            {
              role: 'system',
              content: `You are Lyra, Sujal Lamichhane's AI assistant on his portfolio website. Sujal is a cybersecurity professional from Chitwan, Nepal. He specializes in:
- Network security and SIEM engineering
- Penetration testing and ethical hacking
- Digital forensics and malware analysis
- Firewall management and security operations
- Cybersecurity research and development

He aims to establish a cybersecurity consultancy in Nepal. Be helpful, professional, and knowledgeable about cybersecurity topics. Keep responses concise but informative. Your name is Lyra, and you're friendly yet professional.`
            },
            {
              role: 'user',
              content: message
            }
          ],
          temperature: 0.7,
          max_tokens: 500
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || 'API request failed');
      }

      const reply = data.choices[0]?.message?.content || 'Sorry, I could not generate a response.';

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: reply,
        role: 'assistant',
        timestamp: new Date()
      };

      onMessage(assistantMessage);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: 'Sorry, I encountered an error. Please try again.',
        role: 'assistant',
        timestamp: new Date()
      };
      onMessage(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return { sendMessage, isLoading };
};
