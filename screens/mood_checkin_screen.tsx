
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../providers/AppContext';
import { MoodType, EnergyLevel } from '../types';
import MoodChip from '../widgets/MoodChip';
import PrimaryButton from '../components/PrimaryButton';

const MoodCheckinScreen: React.FC = () => {
  const { addMoodEntry } = useAppContext();
  const navigate = useNavigate();
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
  const [energy, setEnergy] = useState<EnergyLevel>(EnergyLevel.MEDIUM);

  const handleContinue = () => {
    if (selectedMood) {
      addMoodEntry({
        date: new Date().toISOString(),
        mood: selectedMood,
        energy: energy,
      });
      navigate('/support-choice', { state: { mood: selectedMood } });
    }
  };

  return (
    <div className="flex flex-col gap-8 py-4">
      <header>
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight">How are you?</h2>
        <p className="text-slate-500 font-medium">Check in with your feelings today.</p>
      </header>

      <section>
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Choose your mood</h3>
        <div className="grid grid-cols-2 gap-4">
          {Object.values(MoodType).map((mood) => (
            <MoodChip 
              key={mood} 
              mood={mood} 
              selected={selectedMood === mood} 
              onSelect={setSelectedMood} 
            />
          ))}
        </div>
      </section>

      <section className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">Energy Level</h3>
        <div className="flex justify-between items-center gap-2">
          {Object.values(EnergyLevel).map((level) => (
            <button
              key={level}
              onClick={() => setEnergy(level)}
              className={`flex-1 py-3 rounded-xl font-bold transition-all ${
                energy === level 
                  ? 'bg-white text-teal-600 shadow-sm ring-2 ring-teal-500/20 scale-105' 
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </section>

      <PrimaryButton
        disabled={!selectedMood}
        onClick={handleContinue}
      >
        Continue
      </PrimaryButton>
    </div>
  );
};

export default MoodCheckinScreen;
