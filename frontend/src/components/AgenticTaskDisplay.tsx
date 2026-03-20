import { CheckCircle2, Circle, XCircle, Loader2, Bot, Clock, Square } from 'lucide-react';
import { AgenticTask } from '../hooks/useAgenticBrowsing';

interface AgenticTaskDisplayProps {
  task: AgenticTask | null;
  isExecuting: boolean;
  onCancel: () => void;
}

export function AgenticTaskDisplay({ task, isExecuting, onCancel }: AgenticTaskDisplayProps) {
  if (!task) return null;

  const getStepIcon = (status: AgenticTask['steps'][0]['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 size={16} className="text-green-500" />;
      case 'in_progress':
        return <Loader2 size={16} className="text-cyan-500 animate-spin" />;
      case 'failed':
        return <XCircle size={16} className="text-red-500" />;
      case 'pending':
        return <Circle size={16} className="text-gray-500" />;
    }
  };

  const getTaskStatusColor = (status: AgenticTask['status']) => {
    switch (status) {
      case 'completed':
        return 'text-green-400 border-green-500/30';
      case 'in_progress':
        return 'text-cyan-400 border-cyan-500/30';
      case 'failed':
        return 'text-red-400 border-red-500/30';
      case 'pending':
        return 'text-gray-400 border-gray-500/30';
    }
  };

  const progressPercentage = (task.steps.filter(step => step.status === 'completed').length / task.steps.length) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Task Header */}
      <div className={`p-4 border rounded-lg ${getTaskStatusColor(task.status)} bg-gray-900/50 backdrop-blur-sm`}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <Bot size={20} />
            <div>
              <h3 className="font-medium">AI Assistant Task</h3>
              <p className="text-sm opacity-80">{task.description}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {isExecuting && (
              <button
                onClick={onCancel}
                className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
                title="Cancel task"
              >
                <Square size={16} />
              </button>
            )}
            <div className={`px-2 py-1 rounded-full text-xs font-medium ${getTaskStatusColor(task.status)}`}>
              {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-800 rounded-full h-2 mb-3">
          <div 
            className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Steps */}
        <div className="space-y-2">
          {task.steps.map((step, index) => (
            <div key={step.id} className="flex items-center space-x-3 p-2 rounded-lg bg-gray-800/50">
              <div className="flex-shrink-0">
                {getStepIcon(step.status)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className={`text-sm ${step.status === 'completed' ? 'text-gray-300 line-through' : 'text-gray-200'}`}>
                    {step.description}
                  </p>
                  <span className="text-xs text-gray-500">Step {index + 1}/{task.steps.length}</span>
                </div>
                
                {step.status === 'in_progress' && (
                  <div className="flex items-center space-x-2 mt-1">
                    <Loader2 size={12} className="text-cyan-500 animate-spin" />
                    <span className="text-xs text-cyan-400">Executing...</span>
                  </div>
                )}
                
                {step.status === 'completed' && step.result && (
                  <div className="mt-1 text-xs text-gray-400">
                    ✓ {typeof step.result === 'string' ? step.result : JSON.stringify(step.result)}
                  </div>
                )}
                
                {step.status === 'failed' && step.error && (
                  <div className="mt-1 text-xs text-red-400">
                    ✗ {step.error}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Task Timing */}
        <div className="flex items-center space-x-2 mt-3 pt-3 border-t border-gray-700">
          <Clock size={14} className="text-gray-500" />
          <span className="text-xs text-gray-500">
            Started {task.createdAt.toLocaleTimeString()}
          </span>
        </div>
      </div>
    </div>
  );
}
