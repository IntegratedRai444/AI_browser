import { useState, useRef, useEffect } from 'react';
import { MessageBubble } from './MessageBubble';
import { ChatInput } from './ChatInput';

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

interface ChatLayoutProps {
  messages: Message[];
  isLoading: boolean;
  onSendMessage: (query: string, model?: string, tools?: string[]) => Promise<void>;
}

export function ChatLayout({ messages, isLoading, onSendMessage }: ChatLayoutProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [selectedModel, setSelectedModel] = useState('nvidia-nemotron');

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (query: string) => {
    await onSendMessage(query, selectedModel, ['Computer']);
  };

  return (
    <div className="flex flex-col h-screen pt-16 pl-16">
      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-8 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Welcome message if no messages */}
          {messages.length === 0 && (
            <div className="text-center py-12">
              <h1 className="text-3xl font-light text-gray-300 mb-4">
                Welcome to Comet
              </h1>
              <p className="text-gray-500 text-lg">
                Your AI-powered browser assistant
              </p>
            </div>
          )}

          {/* Messages */}
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}

          {/* Loading indicator */}
          {isLoading && (
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">C</span>
              </div>
              <div className="message-ai">
                <div className="flex items-center space-x-2">
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                </div>
                <p className="text-gray-400 text-sm mt-2">Thinking...</p>
              </div>
            </div>
          )}

          {/* Scroll anchor */}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Chat Input */}
      <div className="border-t border-white/10 glass">
        <ChatInput
          onSendMessage={handleSendMessage}
          disabled={isLoading}
          selectedModel={selectedModel}
          onModelChange={setSelectedModel}
        />
      </div>
    </div>
  );
}
