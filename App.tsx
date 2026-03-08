
import React, { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { CameraOverlay } from './components/CameraOverlay';
import { DiscoveryHistory } from './components/DiscoveryHistory';
import { SpeciesDetail } from './components/SpeciesDetail';
import { AppView, SpeciesInfo, ScanResult } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('dashboard');
  const [history, setHistory] = useState<ScanResult[]>([]);
  const [selectedSpecies, setSelectedSpecies] = useState<ScanResult | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('biolens_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load history", e);
      }
    }
  }, []);

  const saveToHistory = (result: ScanResult) => {
    const newHistory = [result, ...history];
    setHistory(newHistory);
    localStorage.setItem('biolens_history', JSON.stringify(newHistory));
  };

  const handleIdentification = (result: ScanResult) => {
    saveToHistory(result);
    setSelectedSpecies(result);
    setCurrentView('detail');
  };

  const navigateTo = (view: AppView, species?: ScanResult) => {
    if (species) setSelectedSpecies(species);
    setCurrentView(view);
  };

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto relative overflow-hidden bg-black text-white">
      {/* Navigation Content */}
      <main className="flex-1 overflow-y-auto pb-24">
        {currentView === 'dashboard' && (
          <Dashboard 
            history={history} 
            onStartScan={() => navigateTo('camera')}
            onViewHistory={() => navigateTo('history')}
            onSelectSpecies={(s) => navigateTo('detail', s)}
          />
        )}
        {currentView === 'camera' && (
          <CameraOverlay 
            onIdentify={handleIdentification} 
            onBack={() => navigateTo('dashboard')} 
          />
        )}
        {currentView === 'history' && (
          <DiscoveryHistory 
            history={history} 
            onSelect={(s) => navigateTo('detail', s)}
            onBack={() => navigateTo('dashboard')}
          />
        )}
        {currentView === 'detail' && selectedSpecies && (
          <SpeciesDetail 
            result={selectedSpecies} 
            onBack={() => navigateTo('history')} 
          />
        )}
      </main>

      {/* Persistent Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto glass border-t border-white/10 px-6 py-4 flex justify-between items-center z-50">
        <button 
          onClick={() => setCurrentView('dashboard')}
          className={`flex flex-col items-center gap-1 transition-colors ${currentView === 'dashboard' ? 'text-green-400' : 'text-zinc-500'}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span className="text-[10px] font-medium">Home</span>
        </button>
        
        <button 
          onClick={() => setCurrentView('camera')}
          className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/20 active:scale-95 transition-transform"
        >
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>

        <button 
          onClick={() => setCurrentView('history')}
          className={`flex flex-col items-center gap-1 transition-colors ${currentView === 'history' ? 'text-green-400' : 'text-zinc-500'}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-[10px] font-medium">History</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
