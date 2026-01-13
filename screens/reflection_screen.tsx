
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../providers/AppContext';

const ReflectionScreen: React.FC = () => {
  const { addReflectionEntry } = useAppContext();
  const navigate = useNavigate();
  const [text, setText] = useState('');

  const handleSave = () => {
    if (text.trim()) {
      addReflectionEntry({
        date: new Date().toISOString(),
        text: text,
      });
      navigate('/history');
    }
  };

  const prompts = [
    "What's one thing you're proud of today?",
    "What made you smile lately?",
    "What's something you want to let go of?",
    "Describe your mood in colors.",
    "If you could say anything to your future self, what would it be?"
  ];
  
  const [randomPrompt] = useState(() => prompts[Math.floor(Math.random() * prompts.length)]);

  return (
    <div className="flex flex-col h-full gap-6 py-4">
      <header>
        <h2 className="text-3xl font-bold text-slate-800">Journal</h2>
        <p className="text-slate-500">Reflect on your day, or just dump your thoughts.</p>
      </header>

      <div className="flex-1 flex flex-col gap-4">
        <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100">
          <p className="text-amber-800 text-sm italic font-medium">"{randomPrompt}"</p>
        </div>
        
        <textarea
          autoFocus
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start writing here..."
          className="flex-1 w-full bg-slate-50 border border-slate-200 rounded-3xl p-6 text-slate-700 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none resize-none text-lg transition-all"
        />
      </div>

      <div className="flex flex-col gap-3">
        <button
          disabled={!text.trim()}
          onClick={handleSave}
          className={`w-full py-4 rounded-2xl font-bold text-lg shadow-lg transition-all ${
            text.trim() 
              ? 'bg-teal-600 text-white hover:bg-teal-700' 
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          Save Reflection
        </button>
        <button 
          onClick={() => navigate('/mood-checkin')}
          className="text-slate-400 font-bold py-2 hover:text-slate-600"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default ReflectionScreen;
