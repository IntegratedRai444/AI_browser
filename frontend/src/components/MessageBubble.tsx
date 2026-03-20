import { SourcesList } from './SourcesList';
import { ActionSteps } from './ActionSteps';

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

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.type === 'user';

  return (
    <div className={`flex items-start space-x-4 animate-fade-in ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
      {/* Avatar */}
      <div className={`
        w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
        ${isUser ? 'bg-blue-500' : 'bg-gradient-to-br from-blue-500 to-purple-600'}
      `}>
        <span className="text-white text-sm font-bold">
          {isUser ? 'Y' : 'C'}
        </span>
      </div>

      {/* Message Content */}
      <div className={isUser ? 'message-user' : 'message-ai'}>
        {/* Text Content */}
        <div className="prose prose-invert max-w-none">
          {message.content.split('\n').map((paragraph, index) => (
            <p key={index} className="mb-3 last:mb-0">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Sources */}
        {message.sources && message.sources.length > 0 && (
          <div className="mt-6">
            <SourcesList sources={message.sources} />
          </div>
        )}

        {/* Action Steps */}
        {message.actions && message.actions.length > 0 && (
          <div className="mt-6">
            <ActionSteps actions={message.actions} />
          </div>
        )}

        {/* Timestamp */}
        <div className={`text-xs text-gray-500 mt-2 ${isUser ? 'text-right' : ''}`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
}
