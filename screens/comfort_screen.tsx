
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MoodType } from '../types';

const ComfortScreen: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const mood = location.state?.mood as MoodType;

  const getComfortMessage = (m: MoodType) => {
    switch (m) {
      case MoodType.ANXIOUS:
        return {
          title: "It's okay to feel overwhelmed.",
          body: "Take a second to feel your feet on the floor. Anxiety is just your body trying to protect you, but right now, you are safe. You don't have to figure it all out today.",
          tip: "Focus on 3 things you can see right now."
        };
      case MoodType.SAD:
        return {
          title: "Your feelings are valid.",
          body: "Sadness is like rain—it can feel heavy and gray, but it passes and helps things grow. Be gentle with yourself today. You are doing enough just by being here.",
          tip: "Maybe drink a warm cup of tea soon."
        };
      case MoodType.HAPPY:
        return {
          title: "Soak in this moment.",
          body: "Joy is precious. Notice where you feel this warmth in your body. It's wonderful that you're recognizing this brightness today!",
          tip: "Remember this feeling for tomorrow."
        };
      case MoodType.TIRED:
        return {
          title: "Rest is productive.",
          body: "You've been carrying a lot. It's okay to slow down, to do less, and to just 'be'. Your worth isn't tied to your energy level.",
          tip: "Close your eyes for 2 minutes."
        };
      case MoodType.ANGRY:
        return {
          title: "Anger is an advocate.",
          body: "It shows you what you value. It's okay to feel this heat. Try to let the intensity flow through you without letting it take the wheel.",
          tip: "Try tensing and releasing your fists."
        };
      default:
        return {
          title: "You are here, and that's enough.",
          body: "Whatever you're carrying right now, know that it doesn't define you. You have navigated 100% of your hardest days so far.",
          tip: "Take one deep breath with us."
        };
    }
  };

  const message = getComfortMessage(mood);

  return (
    <div className="flex flex-col min-h-full py-4 text-center">
      <div className="flex-1 flex flex-col items-center justify-center gap-8">
        <div className="text-6xl animate-pulse">✨</div>
        <h2 className="text-3xl font-bold text-slate-800 leading-tight">{message.title}</h2>
        <p className="text-slate-600 text-lg leading-relaxed">{message.body}</p>
        
        <div className="bg-teal-50 border border-teal-100 p-4 rounded-2xl w-full">
          <p className="text-teal-700 font-medium italic">"{message.tip}"</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 mt-12">
        <button 
          onClick={() => navigate('/breathing')}
          className="bg-teal-600 text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-teal-700 transition-colors"
        >
          Try a breathing exercise
        </button>
        <button 
          onClick={() => navigate('/mood-checkin')}
          className="text-slate-400 font-bold py-3 hover:text-slate-600"
        >
          Back to home
        </button>
      </div>
    </div>
  );
};

export default ComfortScreen;
