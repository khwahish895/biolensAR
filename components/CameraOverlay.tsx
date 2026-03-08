
import React, { useRef, useState, useEffect, useCallback } from 'react';
import { identifySpecies } from '../services/gemini';
import { ScanResult } from '../types';

interface CameraOverlayProps {
  onIdentify: (result: ScanResult) => void;
  onBack: () => void;
}

export const CameraOverlay: React.FC<CameraOverlayProps> = ({ onIdentify, onBack }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'scanning' | 'processing'>('idle');

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment', width: { ideal: 1080 }, height: { ideal: 1920 } },
        audio: false 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access error:", err);
      setError("Unable to access camera. Please check permissions.");
    }
  }, []);

  useEffect(() => {
    startCamera();
    return () => {
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [startCamera]);

  const captureAndIdentify = async () => {
    if (!videoRef.current || !canvasRef.current || status !== 'idle') return;

    setStatus('processing');
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    if (context) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const imageData = canvas.toDataURL('image/jpeg', 0.8);

      try {
        const result = await identifySpecies(imageData);
        onIdentify({ species: result, image: imageData });
      } catch (err) {
        console.error("Identification error:", err);
        setError("AI Identification failed. Please try again.");
        setStatus('idle');
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-40 flex flex-col overflow-hidden">
      {/* Viewport */}
      <div className="relative flex-1 bg-zinc-900 overflow-hidden">
        <video 
          ref={videoRef}
          autoPlay 
          playsInline 
          muted 
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* AR Scan Line Overlay */}
        {status === 'processing' && <div className="ar-scanner-line" />}

        {/* Framing Guides */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-72 h-72 border-2 border-white/20 rounded-3xl relative">
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-green-500 rounded-tl-lg" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-green-500 rounded-tr-lg" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-green-500 rounded-bl-lg" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-green-500 rounded-br-lg" />
          </div>
        </div>

        {/* Back Button */}
        <button 
          onClick={onBack}
          className="absolute top-12 left-6 w-10 h-10 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 active:scale-90"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Status Overlay */}
        {status === 'processing' && (
          <div className="absolute top-24 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-lg px-6 py-2 rounded-full border border-green-500/50 flex items-center gap-3 animate-pulse">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span className="text-sm font-medium">Analyzing Species...</span>
          </div>
        )}

        {error && (
          <div className="absolute top-24 left-1/2 -translate-x-1/2 bg-red-500/90 text-white px-6 py-3 rounded-2xl border border-red-600 shadow-xl max-w-[80%] text-center">
            <p className="text-sm font-bold">{error}</p>
            <button onClick={() => setError(null)} className="text-[10px] mt-1 underline">Dismiss</button>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="h-48 glass border-t border-white/10 flex flex-col items-center justify-center px-12 gap-4">
        <p className="text-xs text-zinc-400 font-medium">Position object inside the frame</p>
        
        <button 
          onClick={captureAndIdentify}
          disabled={status !== 'idle'}
          className={`w-20 h-20 rounded-full border-4 flex items-center justify-center transition-all ${
            status !== 'idle' ? 'border-zinc-700 bg-zinc-800' : 'border-white active:scale-90'
          }`}
        >
          <div className={`w-14 h-14 rounded-full ${
            status !== 'idle' ? 'bg-zinc-600' : 'bg-green-500 shadow-lg shadow-green-500/20'
          }`} />
        </button>
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};
