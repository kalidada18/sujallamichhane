import { useState } from 'react';
import { Message } from '../types';

export const useChatAPI = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  const fetchWithRetry = async (url: string, options: RequestInit, maxRetries = 3): Promise<Response> => {
    let lastError: Error | null = null;
    
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        const response = await fetch(url, options);
        
        // If successful or client error (4xx), return immediately
        if (response.ok || (response.status >= 400 && response.status < 500)) {
          return response;
        }
        
        // Server error (5xx) - retry
        if (attempt < maxRetries) {
          const delay = Math.min(1000 * Math.pow(2, attempt), 10000); // Max 10s delay
          console.log(`API request failed (attempt ${attempt + 1}/${maxRetries + 1}), retrying in ${delay}ms...`);
          await new Promise(resolve => setTimeout(resolve, delay));
          continue;
        }
        
        return response;
      } catch (error) {
        lastError = error as Error;
        
        if (attempt < maxRetries) {
          const delay = Math.min(1000 * Math.pow(2, attempt), 10000);
          console.log(`Network error (attempt ${attempt + 1}/${maxRetries + 1}), retrying in ${delay}ms...`);
          await new Promise(resolve => setTimeout(resolve, delay));
        }
      }
    }
    
    throw lastError || new Error('Max retries exceeded');
  };

  const sendMessage = async (message: string, onMessage: (message: Message) => void) => {
    setIsLoading(true);
    
    try {
      // Call Cloudflare Worker with retry logic
      const response = await fetchWithRetry('https://sujallamichhane18.workers.dev', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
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
          ]
        })
      });

      console.log('API response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('API error response:', errorText);
        throw new Error(`API error: ${response.status} - ${errorText}`);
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
      console.error('Chat API error:', error);
      console.error('Error details:', error instanceof Error ? error.message : 'Unknown error');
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
