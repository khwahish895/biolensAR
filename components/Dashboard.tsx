
import React from 'react';
import { ScanResult } from '../types';

interface DashboardProps {
  history: ScanResult[];
  onStartScan: () => void;
  onViewHistory: () => void;
  onSelectSpecies: (s: ScanResult) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ history, onStartScan, onViewHistory, onSelectSpecies }) => {
  const recent = history.slice(0, 3);
  const animalCount = history.filter(h => h.species.category === 'animal').length;
  const plantCount = history.filter(h => h.species.category === 'plant').length;

  return (
    <div className="p-6 pt-12 space-y-8 animate-in fade-in duration-700">
      <header className="space-y-2">
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent">
          BioLens
        </h1>
        <p className="text-zinc-400">Unlock the secrets of the natural world.</p>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass p-4 rounded-2xl flex flex-col items-center justify-center text-center">
          <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center mb-2">
            <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="text-2xl font-bold">{plantCount}</span>
          <span className="text-xs text-zinc-500">Plants Found</span>
        </div>
        <div className="glass p-4 rounded-2xl flex flex-col items-center justify-center text-center">
          <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center mb-2">
            <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M20.62 8.45l-8.62-4.94a1.002 1.002 0 00-1 0L2.38 8.45a.999.999 0 000 1.73l8.62 4.94a1.002 1.002 0 001 0l8.62-4.94a.999.999 0 000-1.73zM12 18.89a.998.998 0 00-1 0l-6.52 3.73a.999.999 0 001 1.73L12 20.62l6.52 3.73a.999.999 0 001-1.73l-6.52-3.73z" />
            </svg>
          </div>
          <span className="text-2xl font-bold">{animalCount}</span>
          <span className="text-xs text-zinc-500">Animals Found</span>
        </div>
      </div>

      {/* Action Prompt */}
      <button 
        onClick={onStartScan}
        className="w-full bg-gradient-to-br from-green-500 to-emerald-700 p-6 rounded-3xl relative overflow-hidden group active:scale-[0.98] transition-all"
      >
        <div className="relative z-10 flex items-center justify-between">
          <div className="text-left">
            <h3 className="text-xl font-bold text-white mb-1">Start Identifying</h3>
            <p className="text-green-100 text-sm opacity-80">Point your camera to begin discovery</p>
          </div>
          <div className="bg-white/20 p-3 rounded-full">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
        </div>
        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform"></div>
      </button>

      {/* Recent Activity */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold">Recent Discoveries</h2>
          <button onClick={onViewHistory} className="text-sm text-green-400">View All</button>
        </div>
        {recent.length === 0 ? (
          <div className="glass p-8 rounded-3xl border-dashed border-white/5 text-center">
            <p className="text-zinc-500 text-sm">No scans yet. Start exploring nature!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {recent.map((item, idx) => (
              <button 
                key={item.species.id}
                onClick={() => onSelectSpecies(item)}
                className="glass p-3 rounded-2xl flex items-center gap-4 text-left active:scale-95 transition-transform"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-zinc-800 flex-shrink-0">
                  <img src={item.image} alt={item.species.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <h4 className="font-bold truncate">{item.species.name}</h4>
                  <p className="text-xs text-zinc-400 truncate italic">{item.species.scientificName}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`px-2 py-0.5 rounded-full text-[9px] uppercase font-bold tracking-wider ${
                      item.species.category === 'plant' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {item.species.category}
                    </span>
                  </div>
                </div>
                <svg className="w-5 h-5 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
