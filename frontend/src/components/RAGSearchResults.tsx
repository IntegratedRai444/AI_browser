import { FileText, ExternalLink, Clock, TrendingUp, X } from 'lucide-react';
import { RAGSearchResult } from '../hooks/useRAGSearch';

interface RAGSearchResultsProps {
  results: RAGSearchResult | null;
  isSearching: boolean;
  onClose: () => void;
}

export function RAGSearchResults({ results, isSearching, onClose }: RAGSearchResultsProps) {
  if (isSearching) {
    return (
      <div className="w-full max-w-4xl mx-auto">
        <div className="glass-panel rounded-2xl p-8">
          <div className="flex items-center justify-center space-y-4">
            <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
            <div className="text-center">
              <p className="text-gray-300 font-medium">Searching the web...</p>
              <p className="text-gray-500 text-sm mt-2">Analyzing sources and generating response</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!results) {
    return null;
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Answer Section */}
      <div className="glass-panel rounded-2xl p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
              <FileText size={20} className="text-blue-400" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-200">Answer</h3>
              <p className="text-sm text-gray-500">
                Based on {results.documents.length} sources • {(results.confidence * 100).toFixed(0)}% confidence
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-200 hover:bg-gray-800 rounded-xl transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="prose prose-invert max-w-none">
          <p className="text-gray-200 leading-relaxed text-lg">{results.answer}</p>
        </div>

        {/* Follow-up Questions */}
        <div className="mt-8 pt-6 border-t border-gray-800">
          <p className="text-sm font-medium text-gray-400 mb-4">Follow-up Questions</p>
          <div className="flex flex-wrap gap-2">
            <button className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm text-gray-300 transition-colors">
              What are the key implications?
            </button>
            <button className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm text-gray-300 transition-colors">
              Can you explain this in simpler terms?
            </button>
            <button className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm text-gray-300 transition-colors">
              What evidence supports this?
            </button>
          </div>
        </div>
      </div>

      {/* Sources Section */}
      {results.documents.length > 0 && (
        <div className="glass-panel rounded-2xl p-8">
          <h4 className="text-lg font-medium text-gray-200 mb-6 flex items-center space-x-2">
            <FileText size={20} />
            <span>Sources ({results.documents.length})</span>
          </h4>
          
          <div className="space-y-4">
            {results.documents.map((doc) => (
              <div key={doc.id} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h5 className="font-medium text-gray-200 text-lg mb-2">{doc.title}</h5>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-2">
                        <TrendingUp size={16} />
                        <span>{(doc.relevanceScore * 100).toFixed(0)}% relevant</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock size={16} />
                        <span>{doc.timestamp.toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <ExternalLink size={16} />
                        <span className="truncate max-w-[200px]">{new URL(doc.url).hostname}</span>
                      </div>
                    </div>
                  </div>
                  <a
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 transition-colors p-2 hover:bg-gray-700 rounded-lg"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
                
                <p className="text-gray-400 leading-relaxed line-clamp-3">
                  {doc.content}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex gap-2">
                    <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-xs">
                      Source
                    </span>
                    <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs">
                      Verified
                    </span>
                  </div>
                  <button className="text-sm text-blue-400 hover:text-blue-300 transition-colors">
                    Cite source
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Processing Info */}
      <div className="flex items-center justify-between text-xs text-gray-500 px-4">
        <span>Processed in {results.processingTime}ms</span>
        <span>Query: "{results.query}"</span>
      </div>
    </div>
  );
}
