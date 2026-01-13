
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

enum BreathPhase {
  INHALE = 'Inhale...',
  HOLD = 'Hold...',
  EXHALE = 'Exhale...'
}

const BreathingScreen: React.FC = () => {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<BreathPhase>(BreathPhase.INHALE);
  const [progress, setProgress] = useState(0);
  const [cycles, setCycles] = useState(0);
  const maxCycles = 5;

  useEffect(() => {
    // Stop exercise if cycles are completed
    if (cycles >= maxCycles) return;

    // Fix: Use any or number instead of NodeJS.Timeout to resolve "Cannot find namespace 'NodeJS'" in browser environments
    let timer: any;
    const duration = 4000; // 4 seconds per phase
    const interval = 50;
    
    timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          setPhase(current => {
            if (current === BreathPhase.INHALE) return BreathPhase.HOLD;
            if (current === BreathPhase.HOLD) return BreathPhase.EXHALE;
            setCycles(c => c + 1);
            return BreathPhase.INHALE;
          });
          return 0;
        }
        return prev + (100 / (duration / interval));
      });
    }, interval);

    return () => clearInterval(timer);
  }, [cycles, maxCycles]);

  const circleScale = phase === BreathPhase.INHALE ? (1 + progress/100 * 0.5) : 
                       phase === BreathPhase.HOLD ? 1.5 : 
                       (1.5 - progress/100 * 0.5);

  return (
    <div className="flex flex-col h-full py-4 items-center justify-between">
      <header className="text-center">
        <h2 className="text-2xl font-bold text-slate-800">Breath Focus</h2>
        <p className="text-slate-500">Cycle {Math.min(cycles + 1, maxCycles)} of {maxCycles}</p>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center gap-12">
        <div className="relative flex items-center justify-center">
          {/* Pulsing ring background */}
          <div className="absolute w-64 h-64 bg-teal-100 rounded-full animate-ping opacity-20"></div>
          
          {/* Main Breathing Circle */}
          <div 
            className="w-48 h-48 bg-gradient-to-tr from-teal-400 to-emerald-400 rounded-full flex items-center justify-center shadow-2xl transition-transform duration-75"
            style={{ transform: `scale(${circleScale})` }}
          >
            <span className="text-white text-xl font-bold drop-shadow-sm">{phase}</span>
          </div>
        </div>

        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
          <div 
            className="bg-teal-500 h-full transition-all duration-75" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="w-full flex flex-col gap-3">
        {cycles >= maxCycles ? (
          <div className="text-center animate-bounce">
            <p className="text-teal-600 font-bold mb-4">Well done. You're grounded.</p>
            <button 
              onClick={() => navigate('/mood-checkin')}
              className="w-full bg-teal-600 text-white py-4 rounded-2xl font-bold shadow-lg"
            >
              Finish Exercise
            </button>
          </div>
        ) : (
          <button 
            onClick={() => navigate('/mood-checkin')}
            className="text-slate-400 font-bold py-3 hover:text-slate-600"
          >
            Stop Exercise
          </button>
        )}
      </div>
    </div>
  );
};

export default BreathingScreen;
