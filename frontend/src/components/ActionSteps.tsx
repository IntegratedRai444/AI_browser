import { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle, Clock, Circle, Settings } from 'lucide-react';

interface Action {
  step: string;
  status: 'completed' | 'in-progress' | 'pending';
}

interface ActionStepsProps {
  actions: Action[];
}

export function ActionSteps({ actions }: ActionStepsProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusIcon = (status: Action['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle size={16} className="text-green-500" />;
      case 'in-progress':
        return <Clock size={16} className="text-yellow-500 animate-pulse" />;
      case 'pending':
        return <Circle size={16} className="text-gray-500" />;
    }
  };

  const completedCount = actions.filter(a => a.status === 'completed').length;
  const totalCount = actions.length;

  return (
    <div className="border border-white/10 rounded-lg overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center space-x-2">
          <Settings size={16} className="text-gray-400" />
          <span className="text-sm font-medium text-gray-300">
            Actions ({completedCount}/{totalCount} completed)
          </span>
        </div>
        {isExpanded ? (
          <ChevronUp size={16} className="text-gray-500" />
        ) : (
          <ChevronDown size={16} className="text-gray-500" />
        )}
      </button>

      {/* Action Steps */}
      {isExpanded && (
        <div className="border-t border-white/10 px-4 py-3 space-y-2">
          {actions.map((action, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="mt-0.5">
                {getStatusIcon(action.status)}
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-300">{action.step}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
