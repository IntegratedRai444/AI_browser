import { Sparkles, ExternalLink, Clock } from 'lucide-react';

interface Source {
  id: string;
  title: string;
  snippet: string;
  domain: string;
  url: string;
}

interface AIResponseProps {
  answer: string;
  sources: Source[];
  isLoading?: boolean;
}

export function AIResponse({ answer, sources, isLoading = false }: AIResponseProps) {
  if (isLoading) {
    return (
      <div className="w-full max-w-4xl mx-auto px-8 animate-fade-in">
        <div className="glass-card">
          {/* Loading State */}
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <Sparkles size={16} className="text-white" />
            </div>
            <div className="flex items-center space-x-2">
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
            </div>
          </div>
          
          {/* Skeleton Content */}
          <div className="space-y-4">
            <div className="skeleton h-4 w-3/4"></div>
            <div className="skeleton h-4 w-full"></div>
            <div className="skeleton h-4 w-5/6"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-8 animate-fade-in">
      {/* Answer Card */}
      <div className="glass-card mb-8 ai-response">
        <div className="flex items-start space-x-4 mb-6">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center glow-blue">
            <Sparkles size={16} className="text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-medium text-gray-200 mb-2">Answer</h3>
            <div className="text-gray-300 leading-relaxed space-y-4">
              {answer.split('\n').map((paragraph) => (
                <p key={paragraph} className="animate-slide-up stagger-1">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sources Section */}
      {sources.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-200 mb-4 flex items-center space-x-2">
            <span>Sources</span>
            <span className="text-sm text-gray-500">({sources.length})</span>
          </h3>
          
          <div className="grid gap-4">
            {sources.map((source, index) => (
              <div
                key={source.id}
                className="source-card animate-slide-up stagger-2"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-200 mb-2 hover:text-blue-400 transition-colors">
                      {source.title}
                    </h4>
                    <p className="text-sm text-gray-400 mb-3 line-clamp-2">
                      {source.snippet}
                    </p>
                    <div className="flex items-center space-x-3 text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Clock size={12} />
                        <span>{source.domain}</span>
                      </div>
                    </div>
                  </div>
                  
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-4 p-2 text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions Bar */}
      <div className="flex items-center justify-between glass-card">
        <div className="flex items-center space-x-4">
          <button className="action-btn">
            Follow-up
          </button>
          <button className="action-btn">
            Expand
          </button>
          <button className="btn-primary">
            Ask Agent
          </button>
        </div>
        
        <div className="text-xs text-gray-500">
          Generated in 1.2s
        </div>
      </div>
    </div>
  );
}
