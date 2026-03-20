import { useState } from 'react';
import { Settings, User, Brain } from 'lucide-react';

interface TopBarProps {
  agentMode?: boolean;
  onToggleAgent?: () => void;
  onToggleSidecar?: () => void;
}

export function TopBar({ agentMode = false, onToggleAgent, onToggleSidecar }: TopBarProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect
  useState(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  });

  return (
    <header className={`
      fixed top-0 left-16 right-0 z-40 transition-all duration-300
      ${isScrolled ? 'glass border-b border-white/10' : 'bg-transparent'}
    `}>
      <div className="h-16 flex items-center justify-between px-8">
        {/* Left - Empty (logo is in sidebar) */}
        <div className="flex-1"></div>

        {/* Center - Agent Mode Status */}
        <div className="flex items-center justify-center">
          {agentMode && (
            <div className="flex items-center space-x-2 px-3 py-1 glass rounded-full">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              <span className="text-xs text-blue-300 font-medium">Agent Mode Active</span>
            </div>
          )}
        </div>

        {/* Right - Profile & Settings */}
        <div className="flex items-center space-x-4">
          {/* Sidecar Assistant Toggle */}
          {onToggleSidecar && (
            <button
              onClick={onToggleSidecar}
              className="p-2 text-gray-400 hover:text-white glass glass-hover rounded-lg transition-all duration-300"
              title="Toggle Nova Assistant"
            >
              <Brain size={18} />
            </button>
          )}
          
          {/* Agent Mode Toggle */}
          {onToggleAgent && (
            <button
              onClick={onToggleAgent}
              className={`
                agent-toggle ${agentMode ? 'agent-toggle-active' : 'agent-toggle-inactive'}
              `}
            >
              <span className={`
                inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                ${agentMode ? 'translate-x-6' : 'translate-x-1'}
              `} />
            </button>
          )}
          
          {/* Settings */}
          <button className="p-2 text-gray-400 hover:text-white glass glass-hover rounded-lg transition-all duration-300">
            <Settings size={18} />
          </button>
          
          {/* Profile */}
          <button className="flex items-center space-x-2 px-3 py-2 glass glass-hover rounded-lg transition-all duration-300">
            <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center">
              <User size={14} className="text-white" />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
