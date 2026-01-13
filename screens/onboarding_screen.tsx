
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../providers/AppContext';

const OnboardingScreen: React.FC = () => {
  const { setOnboarded } = useAppContext();
  const navigate = useNavigate();

  const handleGetStarted = () => {
    setOnboarded();
    navigate('/mood-checkin');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-indigo-50 flex flex-col items-center justify-center p-8 text-center">
      <div className="w-24 h-24 bg-white rounded-3xl shadow-lg flex items-center justify-center mb-8 animate-bounce">
        <span className="text-5xl">🌿</span>
      </div>
      
      <h1 className="text-4xl font-bold text-slate-800 mb-4">MindEase</h1>
      <p className="text-lg text-slate-600 mb-2 font-medium">Your private space for mindfulness.</p>
      
      <div className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl mb-12 border border-white/50">
        <p className="text-sm text-slate-500 leading-relaxed">
          We believe in your privacy. Your data stays on your device—no accounts, no trackers, just you.
        </p>
      </div>

      <button 
        onClick={handleGetStarted}
        className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 px-8 rounded-2xl shadow-lg transform transition active:scale-95 duration-200"
      >
        Start My Journey
      </button>
      
      <p className="mt-6 text-xs text-slate-400 font-inter">Step by step, breath by breath.</p>
    </div>
  );
};

export default OnboardingScreen;
