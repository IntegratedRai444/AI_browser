import React, { useState } from 'react';
import { Brain, Lightbulb, Search, Sparkles, MessageSquare, X, Minimize2, Maximize2 } from 'lucide-react';

interface SidecarAssistantProps {
  isOpen: boolean;
  onToggle: () => void;
  currentContext?: string;
}

export function SidecarAssistant({ isOpen, onToggle, currentContext }: SidecarAssistantProps) {
  const [isMinimized, setIsMinimized] = useState(false);
  const [activeTab, setActiveTab] = useState<'think' | 'explore' | 'act'>('think');

  const thinkingActions = [
    { icon: Brain, text: 'Analyze', description: 'Break down complex concepts' },
    { icon: Lightbulb, text: 'Ideas', description: 'Generate new perspectives' },
    { icon: Search, text: 'Evidence', description: 'Find supporting data' },
    { icon: Sparkles, text: 'Simplify', description: 'Make it easy to understand' }
  ];

  const exploreActions = [
    { text: 'What are counterpoints?', description: 'Explore opposing views' },
    { text: 'What\'s the bigger picture?', description: 'Zoom out for context' },
    { text: 'Where does this lead?', description: 'Follow the chain of thought' },
    { text: 'What am I missing?', description: 'Identify blind spots' }
  ];

  const actActions = [
    { text: 'Summarize key points', description: 'Create a concise summary' },
    { text: 'Extract action items', description: 'Identify next steps' },
    { text: 'Create a comparison', description: 'Compare with alternatives' },
    { text: 'Draft a response', description: 'Generate a reply' }
  ];

  if (!isOpen) return null;

  return (
    <div className={`
      fixed right-0 top-16 h-[calc(100vh-4rem)] w-96 glass border-l border-white/10 z-30 transition-all duration-300
      ${isMinimized ? 'w-16' : 'w-96'}
    `}>
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-white/10">
        {!isMinimized && (
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center glow-blue">
              <Brain size={16} className="text-white" />
            </div>
            <span className="font-medium gradient-text">Nova Assistant</span>
          </div>
        )}
        
        <div className="flex items-center space-x-2">
          {/* Minimize/Maximize */}
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-2 text-gray-400 hover:text-white glass glass-hover rounded-lg transition-all duration-300"
          >
            {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
          </button>
          
          {/* Close */}
          <button
            onClick={onToggle}
            className="p-2 text-gray-400 hover:text-white glass glass-hover rounded-lg transition-all duration-300"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Context Display */}
          {currentContext && (
            <div className="p-4 border-b border-white/10">
              <div className="text-xs text-gray-500 mb-1">Current Context</div>
              <div className="text-sm text-gray-300 line-clamp-2">{currentContext}</div>
            </div>
          )}

          {/* Tab Navigation */}
          <div className="flex border-b border-white/10">
            {(['think', 'explore', 'act'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`
                  flex-1 px-4 py-3 text-sm font-medium transition-all duration-300
                  ${activeTab === tab 
                    ? 'text-blue-400 border-b-2 border-blue-400' 
                    : 'text-gray-400 hover:text-gray-200'
                  }
                `}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-4">
            {activeTab === 'think' && (
              <div className="space-y-3">
                <div className="text-sm font-medium text-gray-200 mb-4">How would you like to think about this?</div>
                {thinkingActions.map((action, index) => (
                  <button
                    key={index}
                    className="w-full glass glass-hover rounded-xl p-4 text-left transition-all duration-300 hover:scale-[1.02]"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <action.icon size={16} className="text-blue-400" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-200">{action.text}</div>
                        <div className="text-xs text-gray-400 mt-1">{action.description}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {activeTab === 'explore' && (
              <div className="space-y-3">
                <div className="text-sm font-medium text-gray-200 mb-4">Explore different angles</div>
                {exploreActions.map((action, index) => (
                  <button
                    key={index}
                    className="w-full glass glass-hover rounded-xl p-4 text-left transition-all duration-300 hover:scale-[1.02]"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Lightbulb size={16} className="text-purple-400" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-200">{action.text}</div>
                        <div className="text-xs text-gray-400 mt-1">{action.description}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {activeTab === 'act' && (
              <div className="space-y-3">
                <div className="text-sm font-medium text-gray-200 mb-4">Take action on this information</div>
                {actActions.map((action, index) => (
                  <button
                    key={index}
                    className="w-full glass glass-hover rounded-xl p-4 text-left transition-all duration-300 hover:scale-[1.02]"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Sparkles size={16} className="text-green-400" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-200">{action.text}</div>
                        <div className="text-xs text-gray-400 mt-1">{action.description}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick Input */}
          <div className="p-4 border-t border-white/10">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                placeholder="Ask Nova anything..."
                className="flex-1 px-3 py-2 glass border border-white/10 rounded-lg text-sm text-gray-200 placeholder-gray-400 focus:outline-none focus:border-blue-400 transition-colors"
              />
              <button className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:scale-110 transition-transform">
                <MessageSquare size={16} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
