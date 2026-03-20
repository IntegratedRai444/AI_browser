import { useState } from 'react';
import { SearchBox } from './components/SearchBox';
import { RAGSearchResults } from './components/RAGSearchResults';
import { StreamingViewer } from './components/StreamingViewer';
import { useRAGSearch } from './hooks/useRAGSearch';
import { useAgenticBrowsing } from './hooks/useAgenticBrowsing';
import { WebSocketManager } from './services/WebSocketManager';
import './styles/nova-theme.css';

function App() {
  const [activeMode, setActiveMode] = useState<'search' | 'agent'>('search');
  const [showResults, setShowResults] = useState(false);
  const [currentJobId, setCurrentJobId] = useState<string | null>(null);
  
  const { isSearching, searchResults, performRAGSearch } = useRAGSearch();
  const { currentTask, isExecuting, executeTask } = useAgenticBrowsing();
  const wsManager = new WebSocketManager();

  const handleSearch = async (query: string) => {
    setShowResults(true);
    await performRAGSearch(query);
  };

  const handleAgentTask = async (task: string) => {
    // Create browser automation job
    const response = await fetch('http://localhost:8000/job', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: task,
        format: 'txt',
        headless: false,
        enable_streaming: true
      })
    });
    
    const job = await response.json();
    setCurrentJobId(job.job_id);
    executeTask(task);
  };

  return (
    <div className="h-screen bg-[#0A0A0A] text-gray-100 font-['Inter'] text-sm">
      {/* Perplexity Comet-style Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/80 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold text-white">BrowserPilot</h1>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setActiveMode('search')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeMode === 'search' 
                    ? 'bg-white/10 text-white' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                Search
              </button>
              <button 
                onClick={() => setActiveMode('agent')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeMode === 'agent' 
                    ? 'bg-white/10 text-white' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                Agent
              </button>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Connected</span>
            </div>
            <button className="p-2 text-gray-400 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20 h-screen overflow-y-auto">
        <div className="max-w-4xl mx-auto px-6 py-8">
          {/* Search Interface */}
          {activeMode === 'search' && (
            <div className="space-y-8">
              <SearchBox 
                onSearch={handleSearch}
                agentMode={false}
              />
              
              {showResults && (
                <RAGSearchResults
                  results={searchResults}
                  isSearching={isSearching}
                  onClose={() => setShowResults(false)}
                />
              )}
            </div>
          )}

          {/* Agent Mode */}
          {activeMode === 'agent' && (
            <div className="space-y-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-white mb-4">Agent Mode</h2>
                <p className="text-gray-400">Automated browser tasks with real-time streaming</p>
              </div>
              
              <SearchBox 
                onSearch={handleAgentTask}
                agentMode={true}
              />

              {/* Task Execution Display */}
              {currentTask && (
                <div className="glass-panel rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    {currentTask.description}
                  </h3>
                  <div className="space-y-3">
                    {currentTask.steps.map((step) => (
                      <div key={step.id} className="flex items-center gap-4">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                          step.status === 'completed' ? 'bg-green-500' :
                          step.status === 'in_progress' ? 'bg-blue-500 animate-pulse' :
                          step.status === 'failed' ? 'bg-red-500' : 'bg-gray-600'
                        }`}>
                          {step.status === 'completed' && (
                            <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                        <div className="flex-1">
                          <p className={`text-sm ${
                            step.status === 'completed' ? 'text-white' :
                            step.status === 'in_progress' ? 'text-blue-400' :
                            step.status === 'failed' ? 'text-red-400' : 'text-gray-400'
                          }`}>
                            {step.description}
                          </p>
                          {step.result && (
                            <p className="text-xs text-gray-500 mt-1">{String(step.result)}</p>
                          )}
                          {step.error && (
                            <p className="text-xs text-red-400 mt-1">{step.error}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex gap-4 mt-6">
                    {isExecuting && (
                      <button 
                        onClick={() => {/* Cancel logic */}}
                        className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
                      >
                        Cancel Task
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Browser Streaming */}
              {currentJobId && (
                <StreamingViewer 
                  wsManager={wsManager}
                  jobId={currentJobId}
                  autoConnect={true}
                />
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;