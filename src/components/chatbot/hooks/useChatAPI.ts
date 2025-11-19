import { useState } from 'react';
import { OpenRouter } from '@openrouter/sdk';
import { Message } from '../types';
import { findBestMatch } from '../utils/portfolioKnowledge';

const OPENROUTER_API_KEY = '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';

const openRouter = new OpenRouter({
  apiKey: OPENROUTER_API_KEY,
});

export const useChatAPI = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  const sendMessage = async (message: string, onMessage: (message: Message) => void) => {
    setIsLoading(true);
    
    // Try to find a local match first for instant responses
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
      const stream = await openRouter.chat.send({
        model: 'openai/gpt-4o',
        messages: [
          {
            role: 'system',
            content: `You are Lyra, Sujal Lamichhane's AI assistant. Sujal is a Certified Ethical Hacker v13, cybersecurity professional from Nepal specializing in network security, penetration testing, digital forensics, threat intelligence analysis, and security operations. 

Key Skills: Network Security (pfSense, OPNSense, Fortinet), SIEM (Wazuh, Splunk), SOAR (Shuffle), Penetration Testing, Digital Forensics, Malware Analysis, Incident Response.

Education: Forbes College affiliated with Asia Pacific University (APU).

Major Project: Integration of Open-Source and Enterprise Security Tools for a Unified SOC Framework - featuring pfSense, Suricata, Wazuh, Shuffle SOAR, TheHive, Cortex, with automated threat response reducing manual alert handling by 60%.

Be helpful, professional, and concise. Provide clear, well-structured responses about Sujal's expertise and projects.`
          },
          {
            role: 'user',
            content: message
          }
        ],
        stream: true,
      });

      let fullContent = '';
      
      for await (const chunk of stream) {
        const content = chunk.choices?.[0]?.delta?.content;
        if (content) {
          fullContent += content;
          
          // Update message with streaming content
          const assistantMessage: Message = {
            id: (Date.now() + 1).toString(),
            content: fullContent,
            role: 'assistant',
            timestamp: new Date()
          };
          onMessage(assistantMessage);
        }
      }

      setIsOnline(true);
    } catch (error) {
      console.error('Chat error:', error);
      setIsOnline(false);
      
      // Fallback to generic error message
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: 'I apologize, but I\'m having trouble connecting right now. However, I can still answer basic questions about Sujal\'s portfolio! Try asking about his skills, projects, or experience.',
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
