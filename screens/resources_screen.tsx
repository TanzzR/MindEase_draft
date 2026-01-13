
import React from 'react';

const ResourcesScreen: React.FC = () => {
  return (
    <div className="flex flex-col gap-8 py-4">
      <header>
        <h2 className="text-3xl font-bold text-slate-800">Support</h2>
        <p className="text-slate-500">You don't have to carry it all alone.</p>
      </header>

      <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 mb-2">
        <h3 className="text-blue-800 font-bold mb-2">Feeling overwhelmed?</h3>
        <p className="text-blue-700 text-sm leading-relaxed">
          It's okay to reach out. Sometimes just talking to another person can make the world of difference.
        </p>
      </div>

      <section className="flex flex-col gap-4">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Trusted Contacts</h3>
        <ResourceItem 
          title="Talk to someone trusted" 
          desc="Think of a friend, family member, or mentor who listens well."
          icon="👥"
        />
        <ResourceItem 
          title="Crisis Text Line" 
          desc="Text HOME to 741741 to connect with a crisis counselor."
          icon="💬"
        />
        <ResourceItem 
          title="Professional Support" 
          desc="Finding a therapist can be a long-term way to build resilience."
          icon="🏥"
        />
      </section>

      <div className="mt-4 p-6 bg-slate-50 rounded-3xl border border-slate-100">
        <h4 className="font-bold text-slate-800 mb-2 text-sm">Emergency Info</h4>
        <p className="text-xs text-slate-500 leading-relaxed">
          MindEase is a self-care tool and not a replacement for medical advice or professional therapy. In case of immediate emergency, please call your local emergency services (e.g., 911 or 988).
        </p>
      </div>
    </div>
  );
};

const ResourceItem: React.FC<{ title: string; desc: string; icon: string }> = ({ title, desc, icon }) => (
  <div className="flex gap-4 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
    <div className="text-2xl bg-slate-50 p-3 rounded-xl h-fit">{icon}</div>
    <div>
      <h4 className="font-bold text-slate-800">{title}</h4>
      <p className="text-sm text-slate-500">{desc}</p>
    </div>
  </div>
);

export default ResourcesScreen;
