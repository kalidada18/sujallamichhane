
import { useState } from 'react';
import { Message } from '../types';
import { findBestMatch } from '../utils/portfolioKnowledge';

const cleanAndFormatResponse = (text: string): string => {
  return text
    // Remove excessive symbols but keep emojis
    .replace(/[#$%&*+\-=@\\^_`|~<>{}[\]]/g, '')
    // Remove excessive punctuation
    .replace(/[!]{2,}/g, '!')
    .replace(/[?]{2,}/g, '?')
    .replace(/[.]{3,}/g, '...')
    // Clean up whitespace
    .replace(/\s+/g, ' ')
    .replace(/\n\s*\n\s*\n/g, '\n\n')
    // Remove markdown-style formatting that might look messy
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    // Ensure proper sentence structure
    .replace(/([.!?])\s*([a-z])/g, '$1 $2')
    .trim();
};

const OPENROUTER_API_KEY = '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';
const API_URL = 'https://openrouter.ai/api/v1/chat/completions';

export const useChatAPI = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  const sendMessage = async (message: string, onMessage: (message: Message) => void) => {
    setIsLoading(true);
    
    // Try to find a local match first
    const localResponse = findBestMatch(message);
    if (localResponse) {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: localResponse,
        role: 'assistant',
        timestamp: new Date()
      };
      setIsOnline(true);
      onMessage(assistantMessage);
      setIsLoading(false);
      return;
    }
    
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
              content: `You are Lyra, Sujal Lamichhane's AI assistant. Sujal is a cybersecurity professional from Nepal specializing in network security, penetration testing, digital forensics, and security operations. Be helpful, professional, and concise. Avoid unnecessary symbols, emojis, or formatting. Provide clear, well-structured responses.`
            },
            {
              role: 'user',
              content: message
            }
          ],
          temperature: 0.3,
          max_tokens: 300,
          top_p: 0.9
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || 'API request failed');
      }

      const rawReply = data.choices[0]?.message?.content || 'Sorry, I could not generate a response.';
      const cleanReply = cleanAndFormatResponse(rawReply);

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: cleanReply,
        role: 'assistant',
        timestamp: new Date()
      };

      setIsOnline(true);
      onMessage(assistantMessage);
    } catch (error) {
      console.error('Chat error:', error);
      setIsOnline(false);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: '🔧 Lyra is currently under maintenance. Please check back later. Sorry for the inconvenience!',
        role: 'assistant',
        timestamp: new Date()
      };
      onMessage(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return { sendMessage, isLoading, isOnline };
};
