import React, { useState, useRef, useEffect } from 'react';
import { Search, Mic, Send, Sparkles, Brain, Lightbulb } from 'lucide-react';

interface SearchBoxProps {
  onSearch: (query: string) => void;
  agentMode?: boolean;
}

export function SearchBox({ onSearch, agentMode = false }: SearchBoxProps) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestionChips = [
    'Summarize this page',
    'Compare with similar sources', 
    'What am I missing here?',
    'Explain like I\'m new',
    'Find actionable insights',
    'Explore connections'
  ];

  const thinkingPrompts = [
    { icon: Brain, text: 'Analyze the argument' },
    { icon: Lightbulb, text: 'Generate new ideas' },
    { icon: Search, text: 'Find supporting evidence' },
    { icon: Sparkles, text: 'Simplify complex concepts' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      if (!agentMode) {
        setQuery(''); // Clear for search mode, keep for agent mode
      }
    }
  };

  const handleMicClick = () => {
    setIsRecording(!isRecording);
    // Voice input logic would go here
  };

  const handlePromptClick = (prompt: string) => {
    setQuery(prompt);
    inputRef.current?.focus();
  };

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="w-full max-w-3xl mx-auto px-8 animate-fade-in">
      {/* Main Search Section */}
      <div className="mb-12">
        {/* AI Status with Comet-style thinking prompts */}
        <div className="mb-8 flex flex-col items-center space-y-4">
          <div className="flex items-center space-x-3 px-4 py-2 glass rounded-full">
            <Sparkles size={20} className="text-blue-400 animate-pulse" />
            <span className="text-sm font-medium text-blue-300">
              {agentMode ? 'Think together with Nova' : 'Ask anything...'}
            </span>
          </div>
          
          {/* Comet-style thinking prompts */}
          {isFocused && (
            <div className="flex flex-wrap justify-center gap-2 animate-slide-up">
              {thinkingPrompts.map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => handlePromptClick(prompt.text)}
                  className="flex items-center space-x-2 px-3 py-2 glass glass-hover rounded-lg text-xs text-gray-400 hover:text-blue-300 transition-all duration-300 interactive-scale"
                >
                  <prompt.icon size={12} />
                  <span>{prompt.text}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Large Search Input with Comet-style enhancements */}
        <form onSubmit={handleSubmit} className="relative">
          <div className={`
            relative h-20 rounded-3xl glass transition-all duration-500
            ${isFocused ? 'glow-border-focus glow-blue scale-[1.02]' : 'glow-border hover:border-gray-700'}
          `}>
            <div className="absolute inset-0 flex items-center px-8">
              {/* Search Icon */}
              <Search size={24} className="text-gray-400 mr-4" />
              
              {/* Input Field */}
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => {
                  setIsFocused(true);
                }}
                onBlur={() => {
                  setIsFocused(false);
                }}
                placeholder={agentMode ? "Think out loud... I'll help you explore" : "Ask anything… research, compare, explore"}
                className="search-input text-xl font-light"
              />
              
              {/* Right Controls */}
              <div className="flex items-center space-x-3 ml-auto">
                {/* Voice Input */}
                <button
                  type="button"
                  onClick={handleMicClick}
                  className={`
                    p-3 rounded-xl transition-all duration-300
                    ${isRecording 
                      ? 'bg-red-500/20 text-red-400 animate-pulse' 
                      : 'text-gray-400 hover:text-white glass glass-hover'
                    }
                  `}
                >
                  <Mic size={20} />
                </button>
                
                {/* Send Button */}
                <button
                  type="submit"
                  disabled={!query.trim()}
                  className={`
                    p-3 rounded-xl transition-all duration-300
                    ${query.trim() 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white glow-blue hover:scale-110' 
                      : 'text-gray-600 cursor-not-allowed'
                    }
                  `}
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* Comet-style Contextual Suggestions */}
      <div className="flex flex-wrap justify-center gap-3 animate-slide-up stagger-1">
        {suggestionChips.map((chip, index) => (
          <button
            key={index}
            onClick={() => setQuery(chip)}
            className={`suggestion-chip interactive-scale stagger-${index + 1}`}
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
}
