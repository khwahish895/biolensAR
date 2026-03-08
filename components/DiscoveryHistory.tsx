
import React, { useState } from 'react';
import { ScanResult } from '../types';

interface DiscoveryHistoryProps {
  history: ScanResult[];
  onSelect: (s: ScanResult) => void;
  onBack: () => void;
}

export const DiscoveryHistory: React.FC<DiscoveryHistoryProps> = ({ history, onSelect, onBack }) => {
  const [filter, setFilter] = useState<'all' | 'plant' | 'animal'>('all');

  const filtered = history.filter(h => filter === 'all' || h.species.category === filter);

  return (
    <div className="p-6 pt-12 animate-in slide-in-from-bottom duration-500">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold">Nature Journal</h2>
          <p className="text-zinc-500 text-sm">Your discovery collection</p>
        </div>
        <div className="w-12 h-12 bg-zinc-800 rounded-2xl flex items-center justify-center">
          <span className="text-lg font-bold">{history.length}</span>
        </div>
      </header>

      {/* Filter Tabs */}
      <div className="flex bg-zinc-900/50 p-1 rounded-xl mb-6">
        {['all', 'plant', 'animal'].map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t as any)}
            className={`flex-1 py-2 text-xs font-bold uppercase tracking-widest rounded-lg transition-all ${
              filter === t ? 'bg-zinc-800 text-green-400 shadow-sm' : 'text-zinc-500'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 space-y-4 opacity-50">
          <div className="mx-auto w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <p className="text-zinc-400">No {filter !== 'all' ? filter : ''} discoveries found</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {filtered.map((item) => (
            <button
              key={item.species.id}
              onClick={() => onSelect(item)}
              className="group glass rounded-3xl overflow-hidden flex flex-col text-left active:scale-[0.97] transition-all"
            >
              <div className="aspect-square w-full relative">
                <img src={item.image} alt={item.species.name} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all" />
                <div className="absolute top-2 right-2">
                  <span className={`px-2 py-0.5 rounded-full text-[8px] uppercase font-black bg-black/60 backdrop-blur-sm ${
                    item.species.category === 'plant' ? 'text-green-400' : 'text-blue-400'
                  }`}>
                    {item.species.category}
                  </span>
                </div>
              </div>
              <div className="p-3">
                <h4 className="font-bold text-sm truncate">{item.species.name}</h4>
                <p className="text-[10px] text-zinc-500 italic truncate">{item.species.scientificName}</p>
                <div className="mt-2 flex items-center text-[10px] text-zinc-600 font-medium">
                  <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {new Date(item.species.timestamp).toLocaleDateString()}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
