import { useState, useCallback } from 'react';
import { apiService, ChatRequest } from '../services/api';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  sources?: Array<{
    title: string;
    url: string;
    snippet: string;
  }>;
  actions?: Array<{
    step: string;
    status: 'completed' | 'in-progress' | 'pending';
  }>;
}

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(async (query: string, model?: string, tools?: string[]) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: query,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Create job request
      const request: ChatRequest = {
        query,
        model: model || 'nvidia-nemotron',
        tools: tools || ['Computer'],
        format: 'txt',
        headless: true,
        enable_streaming: false,
      };

      // Send to backend
      const jobStatus = await apiService.ask(request);
      
      // Poll for completion (simplified - in production use WebSocket)
      let finalStatus = jobStatus;
      while (finalStatus.status === 'pending' || finalStatus.status === 'running') {
        await new Promise(resolve => setTimeout(resolve, 1000));
        finalStatus = await apiService.getJobStatus(jobStatus.id);
      }

      if (finalStatus.status === 'failed' || finalStatus.error) {
        throw new Error(finalStatus.error || 'Job failed');
      }

      // Add AI response
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: finalStatus.result?.answer || 'I apologize, but I encountered an error processing your request.',
        timestamp: new Date(),
        sources: finalStatus.result?.sources || [],
        actions: finalStatus.result?.actions || [],
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      
      // Add error message
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: `Sorry, I encountered an error: ${error instanceof Error ? error.message : 'Unknown error'}. Please try again.`,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearChat = useCallback(() => {
    setMessages([]);
    setIsLoading(false);
  }, []);

  return {
    messages,
    isLoading,
    sendMessage,
    clearChat,
  };
}
