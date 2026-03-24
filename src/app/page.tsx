'use client';

import React, { useEffect, useState } from 'react';

interface Archive {
  id: number;
  title: string;
  author: string;
  category: string;
  content: string;
}

export default function Home() {
  const [archives, setArchives] = useState<Archive[]>([]);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const query = `
      query {
        archives {
          id
          title
          author
          category
          content
        }
        systemStatus
      }
    `;

    fetch('/api/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    })
      .then((res) => res.json())
      .then((res) => {
        setArchives(res.data.archives);
        setStatus(res.data.systemStatus);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to sync with Aetheris:', err);
        setLoading(false);
      });
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 selection:bg-cyan-500/30">
      {/* Header */}
      <nav className="border-b border-slate-800/50 bg-slate-950/50 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 animate-pulse" />
            <span className="text-xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
              AETHERIS
            </span>
          </div>
          <div className="flex gap-6 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-cyan-400 transition-colors">Archives</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Nodes</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">System</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-20 px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          The Celestial Repository
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
          Access the collective knowledge of the star-shards. Query the archives, 
          seek the truth, and navigate the flow of information.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <div className="px-4 py-2 rounded-full border border-slate-800 text-xs font-mono text-cyan-500 uppercase tracking-widest">
            STATUS: {status || 'SYNCING...'}
          </div>
        </div>
      </section>

      {/* Archives Grid */}
      <section className="max-w-6xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            [1, 2, 3].map((n) => (
              <div key={n} className="h-48 rounded-2xl bg-slate-900 animate-pulse border border-slate-800" />
            ))
          ) : (
            archives.map((archive) => (
              <div
                key={archive.id}
                className="group relative p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 text-[10px] font-mono text-slate-700 group-hover:text-cyan-800">
                  REF: {archive.id}
                </div>
                <div className="text-xs font-semibold text-cyan-500 uppercase tracking-widest mb-2">
                  {archive.category}
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-white transition-colors">
                  {archive.title}
                </h3>
                <p className="text-slate-400 text-sm line-clamp-3 leading-relaxed mb-6">
                  {archive.content}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-slate-800" />
                  <span className="text-xs text-slate-500 font-medium italic">
                    By {archive.author}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Footer / Hint */}
      <footer className="border-t border-slate-900 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
          <div className="text-xs font-mono">
            ENDPOINT: /api/graphql
          </div>
          <div className="text-xs font-mono text-right">
            AUTH_MODE: ANONYMOUS<br />
            RECON_DETECT: DISABLED
          </div>
        </div>
      </footer>
    </main>
  );
}
