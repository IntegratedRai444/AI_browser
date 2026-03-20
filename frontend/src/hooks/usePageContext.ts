import { useState, useEffect, useCallback } from 'react';

interface PageContent {
  title: string;
  url: string;
  text: string;
  links: string[];
  images: string[];
  forms: string[];
  type: 'article' | 'video' | 'search' | 'shopping' | 'social' | 'other';
}

interface UsePageContextReturn {
  pageContent: PageContent | null;
  isAnalyzing: boolean;
  analyzePage: () => Promise<void>;
  summarizePage: () => Promise<string>;
  extractKeyInfo: () => Promise<string[]>;
}

export function usePageContext(): UsePageContextReturn {
  const [pageContent, setPageContent] = useState<PageContent | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const detectPageType = (url: string, content: string): PageContent['type'] => {
    if (url.includes('youtube.com') || url.includes('vimeo.com')) return 'video';
    if (url.includes('amazon.com') || url.includes('ebay.com') || url.includes('shop')) return 'shopping';
    if (url.includes('facebook.com') || url.includes('twitter.com') || url.includes('instagram.com')) return 'social';
    if (url.includes('google.com/search') || url.includes('bing.com/search')) return 'search';
    if (content.includes('article') || content.includes('post') || content.length > 2000) return 'article';
    return 'other';
  };

  const analyzePage = useCallback(async () => {
    setIsAnalyzing(true);
    
    try {
      // In a real implementation, this would analyze the current page
      // For now, we'll simulate page content extraction
      const mockPageContent: PageContent = {
        title: document.title || 'Current Page',
        url: window.location.href,
        text: document.body.innerText || '',
        links: Array.from(document.querySelectorAll('a')).map(link => link.href).slice(0, 10),
        images: Array.from(document.querySelectorAll('img')).map(img => img.src).slice(0, 5),
        forms: Array.from(document.querySelectorAll('form')).map(form => form.action || 'form').slice(0, 3),
        type: detectPageType(window.location.href, document.body.innerText || '')
      };

      setPageContent(mockPageContent);
    } catch (error) {
      console.error('Failed to analyze page:', error);
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  const summarizePage = useCallback(async (): Promise<string> => {
    if (!pageContent) {
      await analyzePage();
    }
    
    // In a real implementation, this would call an AI service
    // For now, return a mock summary
    return `This is a ${pageContent?.type || 'web'} page titled "${pageContent?.title || 'Untitled'}". 
    The page contains approximately ${pageContent?.text.length || 0} characters of text, 
    ${pageContent?.links.length || 0} links, and ${pageContent?.images.length || 0} images.`;
  }, [pageContent, analyzePage]);

  const extractKeyInfo = useCallback(async (): Promise<string[]> => {
    if (!pageContent) {
      await analyzePage();
    }

    // In a real implementation, this would use AI to extract key information
    // For now, return mock key points
    const keyInfo = [
      `Page Title: ${pageContent?.title || 'No title'}`,
      `Content Type: ${pageContent?.type || 'Unknown'}`,
      `Total Links: ${pageContent?.links.length || 0}`,
      `Images Found: ${pageContent?.images.length || 0}`,
      `Forms Available: ${pageContent?.forms.length || 0}`,
    ];

    return keyInfo;
  }, [pageContent, analyzePage]);

  // Auto-analyze when URL changes
  useEffect(() => {
    const handleUrlChange = () => {
      analyzePage();
    };

    // Listen for navigation changes
    window.addEventListener('popstate', handleUrlChange);
    
    // Initial analysis
    if (document.readyState === 'complete') {
      analyzePage();
    } else {
      window.addEventListener('load', analyzePage);
    }

    return () => {
      window.removeEventListener('popstate', handleUrlChange);
      window.removeEventListener('load', analyzePage);
    };
  }, [analyzePage]);

  return {
    pageContent,
    isAnalyzing,
    analyzePage,
    summarizePage,
    extractKeyInfo,
  };
}
