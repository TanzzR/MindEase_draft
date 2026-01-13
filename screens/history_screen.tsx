
import React from 'react';
import { useAppContext } from '../providers/AppContext';
import { MoodType } from '../types';
import InsightCard from '../components/InsightCard';

const HistoryScreen: React.FC = () => {
  const { state } = useAppContext();
  const recentMoods = state.moodEntries.slice(0, 10);
  const recentReflections = state.reflectionEntries.slice(0, 5);

  const getInsight = () => {
    if (state.moodEntries.length === 0) return {
      title: "Welcome",
      desc: "Start checking in to see patterns in your emotional health!",
      icon: "🌱",
      color: "bg-indigo-600"
    };
    
    const lastThree = state.moodEntries.slice(0, 3);
    const anxiousCount = state.moodEntries.filter(e => e.mood === MoodType.ANXIOUS).length;
    
    if (anxiousCount >= 2) return {
      title: "Anxiety Pattern",
      desc: "You've been feeling anxious lately. Consider setting aside 5 minutes for breathing today.",
      icon: "🌬️",
      color: "bg-blue-600"
    };
    
    if (lastThree.every(m => m.mood === MoodType.HAPPY)) return {
      title: "Positive Streak",
      desc: "You're on a roll! Take a moment to note what's bringing you this joy.",
      icon: "✨",
      color: "bg-teal-600"
    };
    
    if (lastThree.some(m => m.mood === MoodType.TIRED)) return {
      title: "Rest Needed",
      desc: "Energy seems low. Small rests throughout the day could help recharge you.",
      icon: "😴",
      color: "bg-amber-600"
    };
    
    return {
      title: "Keep Growing",
      desc: "Consistent tracking helps build emotional intelligence. Great job staying mindful!",
      icon: "📊",
      color: "bg-teal-600"
    };
  };

  const insight = getInsight();

  return (
    <div className="flex flex-col gap-8 py-4">
      <header>
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Your Journey</h2>
        <p className="text-slate-500 font-medium">Progress you can be proud of.</p>
      </header>

      <InsightCard 
        title={insight.title}
        description={insight.desc}
        icon={insight.icon}
        colorClass={insight.color}
      />

      <section>
        <div className="flex justify-between items-end mb-4 px-1">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Recent Moods</h3>
        </div>
        
        {recentMoods.length === 0 ? (
          <div className="text-center py-10 bg-slate-50 rounded-3xl text-slate-400 border border-dashed border-slate-200">
            <span className="text-2xl block mb-2">📊</span>
            No history yet.
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {recentMoods.map((entry) => (
              <div key={entry.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between transition-transform active:scale-[0.98]">
                <div className="flex items-center gap-4">
                  <span className="text-3xl filter drop-shadow-sm">{getMoodEmoji(entry.mood)}</span>
                  <div>
                    <h4 className="font-bold text-slate-800">{entry.mood}</h4>
                    <p className="text-[11px] text-slate-400 font-medium uppercase tracking-tighter">
                      {new Date(entry.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} • {entry.energy} Energy
                    </p>
                  </div>
                </div>
                <div className="w-2 h-2 rounded-full bg-teal-400"></div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 px-1">Recent Reflections</h3>
        {recentReflections.length === 0 ? (
          <div className="text-center py-10 bg-slate-50 rounded-3xl text-slate-400 border border-dashed border-slate-200">
             <span className="text-2xl block mb-2">✍️</span>
            No journals yet.
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {recentReflections.map((entry) => (
              <div key={entry.id} className="bg-amber-50/40 p-5 rounded-3xl border border-amber-100/50">
                <p className="text-[10px] text-amber-700 font-black uppercase tracking-widest mb-2">
                  {new Date(entry.date).toLocaleDateString()}
                </p>
                <p className="text-slate-700 text-sm italic leading-relaxed line-clamp-3">"{entry.text}"</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

const getMoodEmoji = (mood: MoodType) => {
  switch (mood) {
    case MoodType.HAPPY: return '😊';
    case MoodType.CALM: return '🧘';
    case MoodType.ANXIOUS: return '😰';
    case MoodType.SAD: return '😢';
    case MoodType.ANGRY: return '😡';
    case MoodType.TIRED: return '😴';
  }
};

export default HistoryScreen;
