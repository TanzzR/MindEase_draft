
import React, { useState } from 'react';
import { useAppContext } from '../providers/AppContext';

const SettingsScreen: React.FC = () => {
  const { clearAllData } = useAppContext();
  const [showConfirm, setShowConfirm] = useState(false);

  const handleClearData = () => {
    clearAllData();
    window.location.reload();
  };

  return (
    <div className="flex flex-col gap-8 py-4">
      <header>
        <h2 className="text-3xl font-bold text-slate-800">Settings</h2>
        <p className="text-slate-500">Manage your preferences and data privacy.</p>
      </header>

      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-2">Privacy & Control</h3>
        
        <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm">
          <SettingsItem 
            label="Local Data Store" 
            value="Active" 
            desc="Your data is saved locally on this browser."
          />
          <SettingsItem 
            label="Anonymity" 
            value="Enabled" 
            desc="No personal IDs or accounts are required."
          />
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Danger Zone</h3>
        {!showConfirm ? (
          <button 
            onClick={() => setShowConfirm(true)}
            className="w-full bg-rose-50 text-rose-600 font-bold py-4 rounded-2xl border border-rose-100 hover:bg-rose-100 transition-colors"
          >
            Delete All My Data
          </button>
        ) : (
          <div className="bg-rose-600 p-6 rounded-3xl text-white shadow-lg animate-pulse">
            <p className="font-bold mb-4">Are you absolutely sure?</p>
            <p className="text-sm opacity-90 mb-6">This action cannot be undone. All your history and journals will be permanently wiped.</p>
            <div className="flex gap-3">
              <button 
                onClick={handleClearData}
                className="flex-1 bg-white text-rose-600 py-3 rounded-xl font-bold shadow-md"
              >
                Yes, Delete
              </button>
              <button 
                onClick={() => setShowConfirm(false)}
                className="flex-1 bg-rose-700 text-white py-3 rounded-xl font-bold"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="text-center mt-auto py-8">
        <p className="text-xs text-slate-400">MindEase v1.0.0 (MVP)</p>
        <p className="text-xs text-slate-300 italic mt-1">Peace of mind, one day at a time.</p>
      </div>
    </div>
  );
};

const SettingsItem: React.FC<{ label: string; value: string; desc: string }> = ({ label, value, desc }) => (
  <div className="p-5 border-b border-slate-50 last:border-0">
    <div className="flex justify-between items-center mb-1">
      <span className="font-bold text-slate-800">{label}</span>
      <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded-md">{value}</span>
    </div>
    <p className="text-xs text-slate-400">{desc}</p>
  </div>
);

export default SettingsScreen;
