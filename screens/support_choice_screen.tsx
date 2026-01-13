
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const SupportChoiceScreen: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const mood = location.state?.mood || 'Feeling';

  return (
    <div className="flex flex-col gap-6 py-4">
      <header className="mb-4">
        <h2 className="text-3xl font-bold text-slate-800">Hi there.</h2>
        <p className="text-slate-500">You're feeling <span className="text-teal-600 font-bold">{mood}</span>. How can we support you right now?</p>
      </header>

      <div className="flex flex-col gap-4">
        <ChoiceCard 
          icon="✨" 
          title="Comfort Me" 
          desc="Gentle validation and kind words for how you're feeling."
          onClick={() => navigate('/comfort', { state: { mood } })}
          color="bg-rose-50"
        />
        <ChoiceCard 
          icon="🌬️" 
          title="Guided Breathing" 
          desc="A quick grounding exercise to regulate your nervous system."
          onClick={() => navigate('/breathing')}
          color="bg-blue-50"
        />
        <ChoiceCard 
          icon="✍️" 
          title="Reflect & Journal" 
          desc="Process your thoughts and feelings in your private diary."
          onClick={() => navigate('/reflection')}
          color="bg-amber-50"
        />
      </div>

      <button 
        onClick={() => navigate('/mood-checkin')}
        className="mt-4 text-slate-400 font-bold hover:text-slate-600 text-sm"
      >
        Maybe later
      </button>
    </div>
  );
};

const ChoiceCard: React.FC<{ icon: string; title: string; desc: string; color: string; onClick: () => void }> = ({ icon, title, desc, color, onClick }) => (
  <button
    onClick={onClick}
    className={`${color} p-6 rounded-3xl text-left border border-white shadow-sm transition-transform active:scale-95 hover:shadow-md group`}
  >
    <div className="flex items-center gap-4 mb-2">
      <span className="text-3xl bg-white p-3 rounded-2xl shadow-sm">{icon}</span>
      <h3 className="text-xl font-bold text-slate-800">{title}</h3>
    </div>
    <p className="text-slate-600 text-sm leading-relaxed pl-1">{desc}</p>
  </button>
);

export default SupportChoiceScreen;
