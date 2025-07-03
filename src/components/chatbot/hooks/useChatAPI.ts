
import { useState } from 'react';
import { Message } from '../types';

const cleanAndFormatResponse = (text: string): string => {
  return text
    // Remove excessive emojis and symbols
    .replace(/[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/gu, '')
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
