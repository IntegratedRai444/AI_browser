import { useState } from 'react';
import { Plus, Search, Settings, FileText, Sparkles, Bell, User, ChevronLeft, ChevronRight } from 'lucide-react';

interface SidebarProps {
  onNewChat?: () => void;
  agentMode?: boolean;
  onToggleAgent?: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export function Sidebar({ 
  onNewChat, 
  agentMode = false, 
  onToggleAgent,
  isCollapsed = false,
  onToggleCollapse 
}: SidebarProps) {
  const [activeItem, setActiveItem] = useState('home');
  
  const menuItems = [
    { id: 'home', icon: Plus, label: 'New Chat' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'agent', icon: Sparkles, label: 'Agent Mode', special: true },
    { id: 'settings', icon: Settings, label: 'Settings' },
    { id: 'documents', icon: FileText, label: 'Documents' },
  ];

  const handleItemClick = (itemId: string, label: string) => {
    setActiveItem(itemId);
    
    if (label === 'New Chat' && onNewChat) {
      onNewChat();
    }
    
    if (label === 'Agent Mode' && onToggleAgent) {
      onToggleAgent();
    }
  };

  return (
    <aside className={`
      fixed left-0 top-0 h-full z-30 transition-all duration-300
      ${isCollapsed ? 'w-16' : 'w-64'}
      glass border-r border-white/10
    `}>
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-white/10">
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center glow-blue">
              <Sparkles size={16} className="text-white" />
            </div>
            <span className="text-lg font-semibold gradient-text">Nova</span>
          </div>
        )}
        
        {/* Collapse Toggle */}
        <button
          onClick={onToggleCollapse}
          className="p-2 text-gray-400 hover:text-white glass glass-hover rounded-lg transition-all duration-300"
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 flex flex-col p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleItemClick(item.id, item.label)}
            className={`
              w-full flex items-center px-3 py-3 rounded-xl transition-all duration-300
              ${activeItem === item.id 
                ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 glow-blue' 
                : 'text-gray-400 hover:text-white hover:bg-white/10'
              }
              ${item.special && agentMode ? 'ring-2 ring-blue-500/50' : ''}
            `}
          >
            <item.icon size={20} className="flex-shrink-0" />
            {!isCollapsed && (
              <span className="ml-3 font-medium">{item.label}</span>
            )}
            
            {/* Agent Mode Indicator */}
            {!isCollapsed && item.special && agentMode && (
              <div className="ml-auto w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            )}
          </button>
        ))}
      </nav>

      {/* Bottom Items */}
      <div className="p-4 space-y-2 border-t border-white/10">
        <button className="relative w-full flex items-center px-3 py-3 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300">
          <Bell size={20} className="flex-shrink-0" />
          {!isCollapsed && (
            <>
              <span className="ml-3">Notifications</span>
              <div className="ml-auto w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                3
              </div>
            </>
          )}
        </button>
        
        <button className="w-full flex items-center px-3 py-3 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300">
          <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center flex-shrink-0">
            <User size={14} className="text-white" />
          </div>
          {!isCollapsed && <span className="ml-3">Profile</span>}
        </button>
      </div>
    </aside>
  );
}
