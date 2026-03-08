
export type SpeciesCategory = 'plant' | 'animal' | 'unknown';

export interface SpeciesInfo {
  id: string;
  name: string;
  scientificName: string;
  category: SpeciesCategory;
  family: string;
  description: string;
  safetyLevel: 'safe' | 'caution' | 'danger' | 'unknown';
  safetyDetails: string;
  funFacts: string[];
  careTips?: string[];
  habitat?: string;
  confidence: number;
  timestamp: number;
  imageUrl?: string;
}

export type AppView = 'dashboard' | 'camera' | 'history' | 'detail';

export interface ScanResult {
  species: SpeciesInfo;
  image: string;
}
