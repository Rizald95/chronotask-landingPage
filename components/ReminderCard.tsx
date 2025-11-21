import React from 'react';
import { Clock } from 'lucide-react';

interface Props {
  className?: string;
}

const ReminderCard: React.FC<Props> = ({ className = "" }) => {
  return (
    <div className={`relative group ${className}`}>
      {/* Floating Clock Icon (positioned absolutely relative to this card wrapper) */}
      <div className="absolute -top-8 -left-8 z-20 bg-white p-3 rounded-2xl shadow-float rotate-[-10deg]">
        <Clock className="w-8 h-8 text-slate-800" strokeWidth={2} />
        <div className="absolute top-2 right-3 w-1.5 h-1.5 bg-red-500 rounded-full"></div>
      </div>

      {/* Main Card */}
      <div className="w-72 bg-white rounded-[2.5rem] p-6 shadow-soft-2xl border border-white/60 rotate-[-3deg]">
        <div className="flex justify-between items-center mb-6 pl-4">
            <h3 className="text-lg font-bold text-slate-800">Reminders</h3>
            <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Meetings</span>
        </div>

        <div className="bg-slate-50 rounded-3xl p-5 border border-slate-100">
            <h4 className="text-slate-800 font-semibold text-sm mb-1">Today's Meeting</h4>
            <p className="text-slate-400 text-xs mb-4">Call with marketing team</p>
            
            <div className="bg-white rounded-xl px-3 py-2 flex items-center gap-2 w-max shadow-sm border border-slate-100">
                <Clock className="w-3 h-3 text-blue-500" />
                <span className="text-xs font-medium text-blue-500">13:00 - 13:45</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ReminderCard;