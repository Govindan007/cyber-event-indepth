
import React from 'react';

interface EventCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  fullWidth?: boolean;
}

const EventCard: React.FC<EventCardProps> = ({ icon, label, value, fullWidth }) => {
  return (
    <div className={`glass-panel p-4 rounded-xl flex items-center gap-4 hover:border-neon-cyan/40 transition-all group ${fullWidth ? 'md:col-span-2' : ''}`}>
      <div className="w-10 h-10 rounded-lg bg-surface-dark flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-cyber-black transition-all">
        {icon}
      </div>
      <div>
        <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-0.5">{label}</p>
        <p className="text-white font-bold text-lg leading-tight">{value}</p>
      </div>
    </div>
  );
};

export default EventCard;
