
import React from 'react';
import { NavLink } from 'react-router-dom';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-white shadow-xl relative overflow-hidden">
      <main className="flex-1 overflow-y-auto pb-20 p-6">
        {children}
      </main>
      
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/80 backdrop-blur-md border-t border-slate-100 flex justify-around py-3 px-2 z-50">
        <NavItem to="/mood-checkin" icon="🏠" label="Home" />
        <NavItem to="/history" icon="📊" label="Insights" />
        <NavItem to="/resources" icon="🌿" label="Support" />
        <NavItem to="/settings" icon="⚙️" label="Settings" />
      </nav>
    </div>
  );
};

const NavItem: React.FC<{ to: string; icon: string; label: string }> = ({ to, icon, label }) => (
  <NavLink 
    to={to} 
    className={({ isActive }) => 
      `flex flex-col items-center gap-1 transition-all ${isActive ? 'text-teal-600 scale-110' : 'text-slate-400 opacity-70'}`
    }
  >
    <span className="text-xl">{icon}</span>
    <span className="text-[10px] font-medium uppercase tracking-wider">{label}</span>
  </NavLink>
);

export default Layout;
