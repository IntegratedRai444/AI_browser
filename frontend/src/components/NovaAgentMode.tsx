import React, { useState, useEffect } from 'react';
import { useWebSocket } from '../hooks/useWebSocket';

interface Step {
  id: string;
  status: 'completed' | 'active' | 'pending';
  title: string;
  description: string;
  timestamp?: string;
}

interface Metrics {
  sourcesScanned: string;
  tokenDepth: string;
  inferenceLatency: string;
  trustScore: string;
}

interface WebSource {
  url: string;
  domain: string;
  status: 'PARSING' | 'INDEXED' | 'READING';
}

export function NovaAgentMode() {
  const [steps, setSteps] = useState<Step[]>([
    {
      id: '1',
      status: 'completed',
      title: 'Deconstructing Query Architecture',
      description: 'Identified primary vectors: Shor\'s Algorithm, Elliptic Curve Cryptography, and post-quantum mitigation strategies.'
    },
    {
      id: '2', 
      status: 'completed',
      title: 'Broad Spectrum Source Acquisition',
      description: 'Indexed 14 whitepapers from IEEE, Nature Physics, and NIST PQC competition archives.'
    },
    {
      id: '3',
      status: 'active',
      title: 'Synthesizing Comparative Analysis',
      description: 'Comparing RSA-2048 vulnerability vs Lattice-based algorithms...'
    },
    {
      id: '4',
      status: 'pending',
      title: 'Final Intelligence Synthesis',
      description: ''
    }
  ]);

  const [metrics] = useState<Metrics>({
    sourcesScanned: '1.2K+',
    tokenDepth: '128K',
    inferenceLatency: '42ms',
    trustScore: '98.4%'
  });

  const [webSources] = useState<WebSource[]>([
    { url: 'arxiv.org/abs/2205.XXXX', domain: 'arXiv.org/abs/2205.XXXX', status: 'PARSING' },
    { url: 'nist.gov/pqc-standards', domain: 'nist.gov/pqc-standards', status: 'INDEXED' },
    { url: 'ethereum.org/roadmap/pqc', domain: 'ethereum.org/roadmap/pqc', status: 'INDEXED' }
  ]);

  const getStepIcon = (status: Step['status']) => {
    switch (status) {
      case 'completed':
        return <span className="material-symbols-outlined text-on-secondary text-xs font-bold">check</span>;
      case 'active':
        return <span className="material-symbols-outlined text-secondary text-xs font-bold animate-spin">sync</span>;
      case 'pending':
        return <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>;
    }
  };

  const getStepStyles = (status: Step['status'], isLast: boolean) => {
    const baseClasses = "relative flex gap-6";
    const lineClass = isLast ? "step-line-last" : "step-line";
    return `${baseClasses} ${lineClass}`;
  };

  const getStatusColor = (status: WebSource['status']) => {
    switch (status) {
      case 'PARSING': return 'text-secondary font-bold';
      case 'INDEXED': return 'text-primary font-bold';
      case 'READING': return 'text-primary font-bold';
      default: return 'text-white/60';
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-12 py-12">
      {/* Hero Heading */}
      <div className="mb-12">
        <h2 className="text-4xl font-extrabold text-on-surface tracking-tight mb-3">
          Analyze the impact of <span className="text-secondary">quantum decryption</span> on blockchain security
        </h2>
        <div className="flex items-center gap-4">
          <span className="px-3 py-1 bg-secondary/10 border border-secondary/20 rounded-full text-secondary text-xs font-bold tracking-wider">AGENT MODE</span>
          <span className="text-white/30 text-sm font-medium">Requested 2 minutes ago</span>
        </div>
      </div>

      {/* Bento Layout for Agent Activity */}
      <div className="grid grid-cols-12 gap-6">
        {/* Thinking Logs (Primary Column) */}
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-6">
          <div className="glass-panel agent-glow rounded-3xl p-8 border border-white/5">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-sm font-bold uppercase tracking-widest text-secondary flex items-center gap-2">
                <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
                  psychology
                </span>
                Cognitive Process
              </h3>
              <div className="flex gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-secondary/60 animate-pulse delay-75"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-secondary/30 animate-pulse delay-150"></span>
              </div>
            </div>

            {/* Step-by-Step Logs */}
            <div className="space-y-8">
              {steps.map((step, index) => (
                <div key={step.id} className={getStepStyles(step.status, index === steps.length - 1)}>
                  <div className="z-10 w-6 h-6 rounded-full bg-secondary flex items-center justify-center shadow-lg shadow-secondary/20">
                    {getStepIcon(step.status)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <p className={`text-on-surface font-semibold text-sm mb-1 ${
                        step.status === 'active' ? 'text-secondary font-bold' : ''
                      }`}>
                        {step.title}
                      </p>
                      {step.status === 'active' && (
                        <span className="text-[10px] bg-secondary/20 text-secondary px-2 py-0.5 rounded-full font-bold">
                          ANALYZING...
                        </span>
                      )}
                    </div>
                    <p className="text-white/40 text-xs leading-relaxed">{step.description}</p>
                    
                    {step.status === 'active' && (
                      <div className="mt-2 bg-white/5 rounded-xl p-4 border border-white/5 font-mono text-[11px] text-white/50 leading-relaxed overflow-hidden">
                        <div className="flex gap-2">
                          <span className="text-secondary/50">0.824s</span>
                          <span>&gt; Comparing RSA-2048 vulnerability vs Lattice-based algorithms...</span>
                        </div>
                        <div className="flex gap-2">
                          <span className="text-secondary/50">0.951s</span>
                          <span>&gt; Calculating entropy shifts in hybrid signature schemes...</span>
                        </div>
                        <div className="mt-2 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-secondary to-primary w-2/3"></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Secondary Intelligence Column */}
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
          {/* Real-time Metrics Card */}
          <div className="glass-panel rounded-3xl p-6 border border-white/5">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 mb-6">Execution Metrics</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface-container-high/40 rounded-2xl p-4 border border-white/5">
                <p className="text-white/30 text-[10px] font-bold uppercase mb-1">Sources Scanned</p>
                <p className="text-2xl font-black text-on-surface">{metrics.sourcesScanned}</p>
              </div>
              <div className="bg-surface-container-high/40 rounded-2xl p-4 border border-white/5">
                <p className="text-white/30 text-[10px] font-bold uppercase mb-1">Token Depth</p>
                <p className="text-2xl font-black text-on-surface">{metrics.tokenDepth}</p>
              </div>
              <div className="bg-surface-container-high/40 rounded-2xl p-4 border border-white/5">
                <p className="text-white/30 text-[10px] font-bold uppercase mb-1">Inference Latency</p>
                <p className="text-2xl font-black text-secondary">{metrics.inferenceLatency}</p>
              </div>
              <div className="bg-surface-container-high/40 rounded-2xl p-4 border border-white/5">
                <p className="text-white/30 text-[10px] font-bold uppercase mb-1">Trust Score</p>
                <p className="text-2xl font-black text-primary">{metrics.trustScore}</p>
              </div>
            </div>
          </div>

          {/* Web Browsing Status */}
          <div className="glass-panel rounded-3xl p-6 border border-white/5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary">language</span>
              <span className="text-sm font-bold text-on-surface">Active Browsing</span>
            </div>
            <div className="space-y-3">
              {webSources.map((source, index) => (
                <div key={index} className="flex items-center justify-between text-[11px] bg-white/5 rounded-lg px-3 py-2 border border-white/5">
                  <span className="text-white/60">{source.domain}</span>
                  <span className={getStatusColor(source.status)}>{source.status}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Knowledge Graph Visual Stub */}
          <div className="glass-panel rounded-3xl p-6 border border-white/5 flex-grow relative overflow-hidden min-h-[160px]">
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-secondary/40 animate-ping"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-primary/40"></div>
              <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-secondary shadow-[0_0_10px_rgba(208,188,255,1)]"></div>
              <div className="absolute bottom-1/3 right-1/4 w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(173,198,255,1)]"></div>
            </div>
            <div className="relative z-10">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 mb-2">Neural Mapping</h4>
              <p className="text-xs text-white/60 leading-relaxed">Connecting concepts: ECDSA → Quantum Supremacy → Lattice Cryptography</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contextual Intelligence Card */}
      <div className="mt-8 glass-panel rounded-3xl p-8 border border-white/5 bg-gradient-to-br from-secondary/5 to-transparent">
        <div className="flex items-start gap-6">
          <div className="w-12 h-12 rounded-2xl bg-secondary/20 flex items-center justify-center shrink-0 border border-secondary/30">
            <span className="material-symbols-outlined text-secondary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              lightbulb
            </span>
          </div>
          <div>
            <h3 className="text-lg font-bold text-on-surface mb-2">Preliminary Intelligence Insight</h3>
            <p className="text-white/60 leading-relaxed mb-6">
              Current data suggests that while Shor's algorithm theoretically compromises RSA and ECC, the hardware requirements for attacking modern 256-bit elliptic curves remain 5-10 years from viability. However, "Store Now, Decrypt Later" threats make immediate migration to NIST-approved PQC algorithms critical for long-term state actors.
            </p>
            <div className="flex gap-4">
              <button className="px-5 py-2.5 bg-secondary text-on-secondary rounded-xl text-sm font-bold flex items-center gap-2 hover:brightness-110 transition-all active:scale-95">
                <span className="material-symbols-outlined text-sm">auto_awesome</span>
                Generate Full Report
              </button>
              <button className="px-5 py-2.5 bg-white/5 text-on-surface border border-white/10 rounded-xl text-sm font-bold hover:bg-white/10 transition-all">
                Refine Query
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
