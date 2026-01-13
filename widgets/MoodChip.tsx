
import React from 'react';
import { MoodType } from '../types';

interface MoodChipProps {
  mood: MoodType;
  selected: boolean;
  onSelect: (mood: MoodType) => void;
}

const getEmoji = (mood: MoodType) => {
  switch (mood) {
    case MoodType.HAPPY: return '😊';
    case MoodType.CALM: return '🧘';
    case MoodType.ANXIOUS: return '😰';
    case MoodType.SAD: return '😢';
    case MoodType.ANGRY: return '😡';
    case MoodType.TIRED: return '😴';
  }
};

const MoodChip: React.FC<MoodChipProps> = ({ mood, selected, onSelect }) => {
  return (
    <button
      onClick={() => onSelect(mood)}
      className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-300 ${
        selected 
          ? 'bg-teal-50 border-teal-500 scale-105 shadow-md' 
          : 'bg-slate-50 border-transparent hover:border-slate-200'
      }`}
    >
      <span className="text-3xl mb-2">{getEmoji(mood)}</span>
      <span className={`text-sm font-semibold ${selected ? 'text-teal-700' : 'text-slate-600'}`}>
        {mood}
      </span>
    </button>
  );
};

export default MoodChip;
