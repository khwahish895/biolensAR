
import React from 'react';
import { ScanResult } from '../types';

interface SpeciesDetailProps {
  result: ScanResult;
  onBack: () => void;
}

export const SpeciesDetail: React.FC<SpeciesDetailProps> = ({ result, onBack }) => {
  const { species, image } = result;

  const safetyColors = {
    safe: 'bg-green-500/20 text-green-400 border-green-500/30',
    caution: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    danger: 'bg-red-500/20 text-red-400 border-red-500/30',
    unknown: 'bg-zinc-500/20 text-zinc-400 border-zinc-500/30'
  };

  return (
    <div className="relative animate-in slide-in-from-right duration-500 h-full overflow-y-auto">
      {/* Hero Image */}
      <div className="h-96 relative">
        <img src={image} alt={species.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        
        <button 
          onClick={onBack}
          className="absolute top-12 left-6 w-10 h-10 glass rounded-full flex items-center justify-center border border-white/20"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-widest ${
              species.category === 'plant' ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'
            }`}>
              {species.category}
            </span>
            <span className="text-zinc-300 text-xs font-medium">Confidence: {Math.round(species.confidence * 100)}%</span>
          </div>
          <h1 className="text-4xl font-extrabold text-white">{species.name}</h1>
          <p className="text-lg text-green-400 italic font-medium opacity-90">{species.scientificName}</p>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 space-y-8">
        {/* Quick Info Bar */}
        <div className="grid grid-cols-2 gap-3">
          <div className="glass p-4 rounded-2xl">
            <p className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1">Family</p>
            <p className="font-bold text-sm truncate">{species.family}</p>
          </div>
          <div className={`p-4 rounded-2xl border ${safetyColors[species.safetyLevel]}`}>
            <p className="text-[10px] uppercase tracking-wider opacity-60 mb-1">Safety</p>
            <p className="font-bold text-sm capitalize">{species.safetyLevel}</p>
          </div>
        </div>

        {/* Description */}
        <section className="space-y-3">
          <h3 className="text-xl font-bold border-l-4 border-green-500 pl-3">Description</h3>
          <p className="text-zinc-400 text-sm leading-relaxed">{species.description}</p>
        </section>

        {/* Safety Details */}
        <section className="bg-zinc-900/40 p-5 rounded-3xl space-y-2 border border-white/5">
          <div className="flex items-center gap-2 text-zinc-300 mb-2">
            <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <h3 className="font-bold">Safety Profile</h3>
          </div>
          <p className="text-sm text-zinc-400 italic">{species.safetyDetails}</p>
        </section>

        {/* Fun Facts */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold border-l-4 border-emerald-500 pl-3">Fascinating Facts</h3>
          <div className="space-y-3">
            {species.funFacts.map((fact, i) => (
              <div key={i} className="glass p-4 rounded-2xl flex gap-3 items-start">
                <span className="bg-emerald-500/20 text-emerald-400 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">{i+1}</span>
                <p className="text-sm text-zinc-300">{fact}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Category Specific (Care or Habitat) */}
        {species.category === 'plant' && species.careTips && (
          <section className="space-y-4">
            <h3 className="text-xl font-bold border-l-4 border-green-500 pl-3">Care Instructions</h3>
            <div className="grid grid-cols-1 gap-2">
              {species.careTips.map((tip, i) => (
                <div key={i} className="flex gap-2 items-center text-sm text-zinc-400">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                  {tip}
                </div>
              ))}
            </div>
          </section>
        )}

        {species.category === 'animal' && species.habitat && (
          <section className="space-y-4">
            <h3 className="text-xl font-bold border-l-4 border-blue-500 pl-3">Natural Habitat</h3>
            <div className="glass p-5 rounded-3xl flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
                </svg>
              </div>
              <p className="text-sm text-zinc-400">{species.habitat}</p>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
