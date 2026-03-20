import React, { useState, useRef } from 'react';
import { Send, Mic, Monitor, Plus } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (query: string) => Promise<void>;
  disabled: boolean;
  selectedModel: string;
  onModelChange: (model: string) => void;
}

export function ChatInput({ onSendMessage, disabled, selectedModel, onModelChange }: ChatInputProps) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const models = [
    { value: 'nvidia-nemotron', label: 'NVIDIA Nemotron' },
    { value: 'nvidia-llama', label: 'NVIDIA Llama' },
    { value: 'gpt-4', label: 'GPT-4' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !disabled) {
      await onSendMessage(query.trim());
      setQuery('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleMicClick = () => {
    setIsRecording(!isRecording);
    // TODO: Implement voice recording
  };

  // Auto-resize textarea
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setQuery(e.target.value);
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = `${Math.min(inputRef.current.scrollHeight, 120)}px`;
    }
  };

  return (
    <div className="px-8 py-4">
      <div className="max-w-4xl mx-auto">
        <div
          className={`
            relative rounded-2xl glass border border-white/10 
            transition-all duration-300
            ${isFocused ? 'neon-glow scale-[1.01]' : 'hover:border-white/20'}
            ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          <form onSubmit={handleSubmit} className="flex items-end p-4">
            {/* Plus Button */}
            <button
              type="button"
              className="btn-icon mb-2"
              disabled={disabled}
              onClick={() => setQuery('')}
            >
              <Plus size={20} />
            </button>

            {/* Textarea */}
            <div className="flex-1 mx-4 mb-2">
              <textarea
                ref={inputRef}
                value={query}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Ask anything..."
                disabled={disabled}
                className="w-full bg-transparent text-white placeholder-gray-400 outline-none resize-none text-lg leading-relaxed"
                rows={1}
                style={{ minHeight: '24px', maxHeight: '120px' }}
              />
            </div>

            {/* Right Controls */}
            <div className="flex items-center space-x-2 mb-2">
              {/* Model Selector */}
              <select
                value={selectedModel}
                onChange={(e) => onModelChange(e.target.value)}
                disabled={disabled}
                className="bg-transparent text-gray-300 text-sm px-3 py-2 rounded-lg border border-white/10 focus:border-blue-500 outline-none cursor-pointer"
              >
                {models.map((model) => (
                  <option key={model.value} value={model.value} className="bg-gray-800">
                    {model.label}
                  </option>
                ))}
              </select>

              {/* Tool Indicator */}
              <div className="flex items-center space-x-1 px-3 py-2 rounded-lg border border-white/10">
                <Monitor size={16} className="text-gray-400" />
                <span className="text-sm text-gray-400 ml-1">Computer</span>
              </div>

              {/* Mic Button */}
              <button
                type="button"
                onClick={handleMicClick}
                disabled={disabled}
                className={`
                  btn-icon ${isRecording ? 'text-red-500 animate-pulse' : ''}
                  ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
                `}
              >
                <Mic size={20} />
              </button>

              {/* Send Button */}
              <button
                type="submit"
                disabled={!query.trim() || disabled}
                className={`
                  btn-send transition-all duration-200
                  ${query.trim() && !disabled ? 'opacity-100' : 'opacity-50 cursor-not-allowed'}
                `}
              >
                <Send size={18} />
              </button>
            </div>
          </form>
        </div>

        {/* Quick Actions */}
        <div className="flex justify-center mt-3 space-x-3">
          <button
            className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
            disabled={disabled}
          >
            ⌘K for shortcuts
          </button>
          <span className="text-xs text-gray-600">•</span>
          <button
            className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
            disabled={disabled}
          >
            Attach files
          </button>
        </div>
      </div>
    </div>
  );
}
