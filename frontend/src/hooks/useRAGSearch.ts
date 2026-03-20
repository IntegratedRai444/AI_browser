import { useState, useCallback } from 'react';

export interface RAGDocument {
  id: string;
  title: string;
  content: string;
  url: string;
  relevanceScore: number;
  timestamp: Date;
}

export interface RAGSearchResult {
  query: string;
  documents: RAGDocument[];
  answer: string;
  sources: string[];
  confidence: number;
  processingTime: number;
}

interface UseRAGSearchReturn {
  isSearching: boolean;
  searchResults: RAGSearchResult | null;
  searchHistory: string[];
  performRAGSearch: (query: string) => Promise<RAGSearchResult>;
  clearResults: () => void;
  addToKnowledgeBase: (document: Omit<RAGDocument, 'id' | 'timestamp' | 'relevanceScore'>) => void;
}

export function useRAGSearch(): UseRAGSearchReturn {
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<RAGSearchResult | null>(null);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [knowledgeBase, setKnowledgeBase] = useState<RAGDocument[]>([]);

  // Mock knowledge base with some initial documents
  useState(() => {
    const mockDocuments: RAGDocument[] = [
      {
        id: '1',
        title: 'Zentra AI Browser Overview',
        content: 'Zentra is an AI-powered browser that combines web browsing with advanced RAG capabilities. It can understand context, summarize pages, and provide intelligent responses based on web content.',
        url: 'https://zentra.ai/overview',
        relevanceScore: 0.95,
        timestamp: new Date()
      },
      {
        id: '2', 
        title: 'RAG Technology Explained',
        content: 'Retrieval-Augmented Generation (RAG) combines the power of large language models with knowledge retrieval. It allows AI systems to access and reason over external knowledge bases in real-time.',
        url: 'https://zentra.ai/rag-technology',
        relevanceScore: 0.92,
        timestamp: new Date()
      },
      {
        id: '3',
        title: 'AI Browser Security Features',
        content: 'Zentra includes advanced security features like real-time threat detection, privacy protection, and secure browsing. All AI processing happens locally when possible to protect user privacy.',
        url: 'https://zentra.ai/security',
        relevanceScore: 0.88,
        timestamp: new Date()
      }
    ];
    setKnowledgeBase(mockDocuments);
  });

  const performRAGSearch = useCallback(async (query: string): Promise<RAGSearchResult> => {
    setIsSearching(true);
    const startTime = Date.now();

    try {
      // Call the new Perplexity-style search endpoint
      const response = await fetch('http://localhost:8000/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          sources: [],
          include_images: false,
          max_results: 10
        })
      });
      
      if (!response.ok) {
        throw new Error('Search request failed');
      }
      
      const data = await response.json();
      
      // Convert backend response to RAGSearchResult format
      const result: RAGSearchResult = {
        query: data.query,
        documents: data.sources.map((source: {
          title: string;
          url: string;
          snippet: string;
          relevance_score: number;
          timestamp: number;
        }, index: number) => ({
          id: index.toString(),
          title: source.title,
          content: source.snippet,
          url: source.url,
          relevanceScore: source.relevance_score,
          timestamp: new Date(source.timestamp * 1000)
        })),
        answer: data.answer,
        sources: data.sources.map((s: { url: string }) => s.url),
        confidence: data.confidence,
        processingTime: data.processing_time_ms
      };

      setSearchResults(result);
      setSearchHistory(prev => [query, ...prev.slice(0, 9)]); // Keep last 10 searches
      
      return result;
    } catch (error) {
      console.error('RAG search failed:', error);
      
      // Fallback to mock data
      const relevantDocuments = knowledgeBase
        .filter(doc => 
          doc.title.toLowerCase().includes(query.toLowerCase()) ||
          doc.content.toLowerCase().includes(query.toLowerCase())
        )
        .map(doc => ({
          ...doc,
          relevanceScore: Math.random() * 0.3 + 0.7
        }))
        .sort((a, b) => b.relevanceScore - a.relevanceScore)
        .slice(0, 3);

      let answer = '';
      if (relevantDocuments.length > 0) {
        answer = `Based on the available information, ${query} relates to ${relevantDocuments[0].title.toLowerCase()}. `;
        answer += relevantDocuments[0].content.substring(0, 200) + '...';
      } else {
        answer = `I couldn't find specific information about "${query}" in the current knowledge base. However, I can help you search the web or process this request using general AI capabilities.`;
      }

      const fallbackResult: RAGSearchResult = {
        query,
        documents: relevantDocuments,
        answer,
        sources: relevantDocuments.map(doc => doc.url),
        confidence: relevantDocuments.length > 0 ? 0.85 : 0.3,
        processingTime: Date.now() - startTime
      };

      setSearchResults(fallbackResult);
      setSearchHistory(prev => [query, ...prev.slice(0, 9)]);
      
      return fallbackResult;
    } finally {
      setIsSearching(false);
    }
  }, [knowledgeBase]);

  const clearResults = useCallback(() => {
    setSearchResults(null);
  }, []);

  const addToKnowledgeBase = useCallback((document: Omit<RAGDocument, 'id' | 'timestamp' | 'relevanceScore'>) => {
    const newDoc: RAGDocument = {
      ...document,
      id: Date.now().toString(),
      timestamp: new Date(),
      relevanceScore: 1.0
    };
    
    setKnowledgeBase(prev => [...prev, newDoc]);
  }, []);

  return {
    isSearching,
    searchResults,
    searchHistory,
    performRAGSearch,
    clearResults,
    addToKnowledgeBase
  };
}
