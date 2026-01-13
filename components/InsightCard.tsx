
import React from 'react';

interface InsightCardProps {
  title: string;
  description: string;
  icon: string;
  colorClass?: string;
}

const InsightCard: React.FC<InsightCardProps> = ({ 
  title, 
  description, 
  icon, 
  colorClass = "bg-teal-600" 
}) => {
  return (
    <div className={`${colorClass} text-white p-6 rounded-3xl shadow-lg relative overflow-hidden transition-all hover:shadow-xl`}>
      <div className="relative z-10">
        <h3 className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">{title}</h3>
        <p className="text-lg font-medium leading-tight">{description}</p>
      </div>
      <div className="absolute -right-4 -bottom-4 text-8xl opacity-10 select-none">
        {icon}
      </div>
    </div>
  );
};

export default InsightCard;
