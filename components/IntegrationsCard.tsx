import React from 'react';

interface Props {
  className?: string;
}

const IntegrationsCard: React.FC<Props> = ({ className = "" }) => {
  return (
    <div className={`w-80 bg-white rounded-[2rem] p-6 shadow-soft-2xl border border-white/60 rotate-6 ${className}`}>
      <h3 className="text-sm font-bold text-slate-800 mb-4 pl-1">100+ Integrations</h3>
      
      <div className="flex justify-between items-center gap-3">
        <div className="w-20 h-20 bg-white rounded-2xl shadow-md flex items-center justify-center border border-slate-50 transform -rotate-3 hover:rotate-0 transition-all">
            <img 
                src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg" 
                alt="Gmail" 
                className="w-10 h-10"
            />
        </div>
        <div className="w-20 h-20 bg-white rounded-2xl shadow-md flex items-center justify-center border border-slate-50 z-10 transform scale-110">
            <img 
                src="https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg" 
                alt="Slack" 
                className="w-10 h-10"
            />
        </div>
        <div className="w-20 h-20 bg-white rounded-2xl shadow-md flex items-center justify-center border border-slate-50 transform rotate-3 hover:rotate-0 transition-all">
            <img 
                src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Google_Calendar_icon_%282020%29.svg" 
                alt="Google Calendar" 
                className="w-10 h-10"
            />
        </div>
      </div>
    </div>
  );
};

export default IntegrationsCard;