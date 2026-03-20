import { ExternalLink, Globe } from 'lucide-react';

interface Source {
  title: string;
  url: string;
  snippet: string;
}

interface SourcesListProps {
  sources: Source[];
}

export function SourcesList({ sources }: SourcesListProps) {
  return (
    <div className="space-y-3">
      <h4 className="text-sm font-medium text-gray-400 flex items-center">
        <Globe size={16} className="mr-2" />
        Sources
      </h4>
      
      <div className="space-y-2">
        {sources.map((source, index) => (
          <a
            key={index}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="source-card block group"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <h5 className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors line-clamp-2">
                  {source.title}
                </h5>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                  {source.snippet}
                </p>
                <div className="flex items-center mt-2 text-xs text-gray-600">
                  <ExternalLink size={12} className="mr-1" />
                  {new URL(source.url).hostname}
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
