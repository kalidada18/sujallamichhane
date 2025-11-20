import { useState } from 'react';
import { Message } from '../types';
import { findBestMatch } from '../utils/portfolioKnowledge';

const OPENROUTER_API_KEY = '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';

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
      // Direct API call to OpenRouter
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://sujalamichhane.com.np',
          'X-Title': 'Sujal Lamichhane Portfolio'
        },
        body: JSON.stringify({
          model: 'deepseek/deepseek-r1:free',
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
          stream: true
        })
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullContent = '';

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split('\n');

          for (const line of lines) {
            if (line.startsWith('data: ') && line !== 'data: [DONE]') {
              try {
                const data = JSON.parse(line.slice(6));
                const content = data.choices?.[0]?.delta?.content;
                
                if (content) {
                  fullContent += content;
                  
                  const assistantMessage: Message = {
                    id: (Date.now() + 1).toString(),
                    content: fullContent,
                    role: 'assistant',
                    timestamp: new Date()
                  };
                  onMessage(assistantMessage);
                }
              } catch (e) {
                // Skip malformed JSON
              }
            }
          }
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
