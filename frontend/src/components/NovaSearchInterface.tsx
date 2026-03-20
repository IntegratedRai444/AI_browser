import React, { useState } from 'react';

interface Source {
  id: string;
  title: string;
  snippet: string;
  domain: string;
  timestamp: string;
  favicon?: string;
}

interface FollowUpQuestion {
  id: string;
  text: string;
}

export function NovaSearchInterface() {
  const [query, setQuery] = useState('The Future of Synthetic Biology');
  const [sources] = useState<Source[]>([
    {
      id: '1',
      title: 'CRISPR-Cas9: New Frontiers in Genetic Engineering',
      snippet: 'Recent breakthroughs in high-fidelity editing allow for unprecedented precision in cellular...',
      domain: 'Nature BioTech',
      timestamp: '2m ago',
      favicon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGHbhYm5zsp6DMir6c_fBAURcRPdteKRuQ7GYe2TDavKohtTIZjv2cUcNGzjlxT2qn1eqzbGzBOdCU6-rLFv2EfTaU6SSx1qXGv6XJROO1GKJE33m3tgSpr0d_HSnI3mm9F0tbnKPVQl-HbNo0a51u-SX6KuACVcP_kdUSKQ7JvGfPV2v5XUWlOf9AIG0WIzP7o2sgROy1WWQQsmfMWLxYPQUzaLBXDdcwWVIfFHs5qIcwQCbW1TfuSxdn8MGD_2ugKpnWTXFgaQg'
    },
    {
      id: '2',
      title: 'Programmable Cells as Manufacturing Hubs',
      snippet: 'Synthetic organisms are being re-engineered to produce sustainable polymers and medicines...',
      domain: 'MIT Tech Review',
      timestamp: '4m ago',
      favicon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzRRK1JhkKUy-K1lQn5KZm2Ok37lPpbL126QD_U98-w56rTueETm0mvKe4dKK0U3Z0EM6IkQ8v3TC5hDYpeu2hRAjgr4OkHQdBj3EjHy_YHyDGvTYR81y8Mr0nceuUncEC0Y9e-DHWXIn7qySleHNhGcLNGHCAwOf6XAGraE3JwxNGI4iENxllIuy1lwsi4AZME6X8UEgorv4CyPkal3b1-Zk_Py9PaBac0ysoKt7aCuTfiPJ8KvBJkuGH91LuSo8nQFFORKTDipM'
    },
    {
      id: '3',
      title: 'Regulatory Landscape for Bio-Innovation',
      snippet: 'International bodies are drafting new ethical guidelines for synthetic life-forms and gene-drive...',
      domain: 'Global Science',
      timestamp: '1h ago',
      favicon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCw5sgwwrqgukv9Ili-iAKMzdb4tdwc0JEfhUwy6HInBTJzGq1voRtFe0SV99M0VX0mjjMLn9183pv1IWOcxIJdPRwOq6AemkFOWFIovaA5rPKQKcFot2_ebIkpD8bLjK9JSpYCXKrFcAkXtAmyCK8p9Ew5X6S-EssaxEKaHEZjuwqY3bKJOUcHnqnop2xPQ1GeUXtiW8OzWIluUB07pNqlNnn8wZp9wzWP4OL63RfV61d-FAF8r3WYIMsKobm0m5S6QrBmmVBi_3Q'
    }
  ]);

  const [followUpQuestions] = useState<FollowUpQuestion[]>([
    { id: '1', text: 'What are the ethical concerns of synthetic life?' },
    { id: '2', text: 'Top startups in the bio-manufacturing field' },
    { id: '3', text: 'Environmental impact of mass-scale DNA synthesis' }
  ]);

  return (
    <main className="pt-24 pb-40 md:ml-64 min-h-screen">
      <div className="max-w-3xl mx-auto px-6">
        {/* Result Header */}
        <div className="mb-10">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-4">{query}</h2>
          <div className="flex items-center gap-2 text-white/40 text-sm">
            <span className="material-symbols-outlined text-sm">schedule</span>
            <span>Updated 2 mins ago</span>
          </div>
        </div>

        {/* Sources Section: Compact Horizontal */}
        <section className="mb-10 overflow-hidden">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-white/60 text-[18px]">list_alt</span>
            <h3 className="text-sm font-medium text-white/60">Sources</h3>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
            {sources.map((source) => (
              <div key={source.id} className="flex-none w-48 bg-surface-container hover:bg-white/5 p-3 rounded-lg border border-white/5 transition-all cursor-pointer">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-4 h-4 bg-white/10 rounded-sm flex items-center justify-center overflow-hidden">
                    <img alt="Source" className="w-full h-full object-cover grayscale" src={source.favicon} />
                  </div>
                  <span className="text-[10px] font-bold text-white/40 truncate uppercase">{source.domain}</span>
                </div>
                <h4 className="text-xs font-medium text-white/90 line-clamp-2">{source.title}</h4>
              </div>
            ))}
          </div>
        </section>

        {/* AI Generated Answer */}
        <article className="relative group">
          <div className="flex items-center gap-2 mb-6">
            <span className="material-symbols-outlined text-primary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              auto_awesome
            </span>
            <h3 className="text-lg font-semibold text-white">Answer</h3>
          </div>
          
          <div className="space-y-8 text-white/90 leading-[1.7] text-lg">
            <p>
              Synthetic biology is transitioning from a laboratory curiosity to a cornerstone of the industrial revolution. By leveraging digital blueprints to engineer biological systems, we are unlocking capabilities that mirror software development.
            </p>
            
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-white tracking-tight flex items-center gap-3">
                <span className="w-1 h-6 bg-primary rounded-full"></span>
                Key Technological Pillars
              </h4>
              
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></div>
                  <div>
                    <span className="font-bold text-white">DNA Synthesis at Scale.</span>
                    <span className="text-white/70"> The cost of reading and writing DNA is dropping faster than Moore's Law, enabling rapid prototyping of novel organisms.</span>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></div>
                  <div>
                    <span className="font-bold text-white">AI-Driven Protein Design.</span>
                    <span className="text-white/70"> Large Language Models for proteins allow for the creation of enzymes that do not exist in nature, optimized for specific industrial tasks.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 glass rounded-xl border border-white/5 bg-white/[0.02]">
              <h4 className="text-sm font-bold text-secondary uppercase tracking-wider mb-2">Synthesis</h4>
              <p className="text-white/80">
                The most profound shift is the decoupling of biological design from biological manufacturing. In the near future, <span className="text-white font-medium">"Bio-foundries"</span> will act as the data centers for physical matter, printing medicine and materials on demand.
              </p>
            </div>
          </div>

          <div className="mt-12 flex items-center justify-between border-t border-white/5 pt-6">
            <div className="flex gap-4">
              <button className="bg-white/5 hover:bg-white/10 text-white/70 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all">
                <span className="material-symbols-outlined text-sm">copy_all</span>
                Copy
              </button>
              <button className="bg-white/5 hover:bg-white/10 text-white/70 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all">
                <span className="material-symbols-outlined text-sm">edit</span>
                Edit
              </button>
            </div>
            <div className="flex items-center gap-3 text-white/30">
              <button className="hover:text-white transition-colors">
                <span className="material-symbols-outlined text-xl">thumb_up</span>
              </button>
              <button className="hover:text-white transition-colors">
                <span className="material-symbols-outlined text-xl">thumb_down</span>
              </button>
            </div>
          </div>
        </article>

        {/* Follow-up Questions */}
        <div className="mt-16 space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-widest text-white/30">Related</p>
          <div className="flex flex-col gap-2">
            {followUpQuestions.map((question) => (
              <button key={question.id} className="w-full text-left px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-sm text-white/80 transition-all flex items-center justify-between group">
                <span>{question.text}</span>
                <span className="material-symbols-outlined text-white/20 group-hover:text-primary transition-colors">add</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Search Bar: Minimal & Sticky */}
      <div className="fixed bottom-0 right-0 left-0 md:left-64 p-8 z-40 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A] to-transparent">
        <div className="max-w-2xl mx-auto relative">
          <div className="glass rounded-2xl p-1.5 flex items-center gap-1 border border-white/10 shadow-2xl">
            <input 
              className="bg-transparent border-none focus:ring-0 text-white placeholder:text-white/30 w-full px-4 py-3 text-sm font-medium" 
              placeholder="Ask a follow-up..." 
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="flex items-center gap-1 px-1">
              <button className="p-2.5 hover:bg-white/5 rounded-xl transition-colors text-white/30">
                <span className="material-symbols-outlined text-[22px]">mic</span>
              </button>
              <button className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-on-primary shadow-lg shadow-primary/20 hover:opacity-90 transition-all">
                <span className="material-symbols-outlined font-bold">arrow_upward</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
