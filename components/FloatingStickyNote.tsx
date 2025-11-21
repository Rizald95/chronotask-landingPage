import React from 'react';
import { Pin } from 'lucide-react';

interface Props {
  className?: string;
}

const FloatingStickyNote: React.FC<Props> = ({ className = "" }) => {
  return (
    <div className={`relative group ${className}`}>
        {/* Red Pin */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 drop-shadow-md">
             <div className="w-3 h-3 rounded-full bg-red-500 border border-red-600"></div>
             <div className="w-[2px] h-2 bg-gray-400 mx-auto mt-[1px]"></div>
        </div>

        <div className="w-64 h-64 bg-[#FFF8A5] shadow-soft-xl rotate-[-6deg] p-6 rounded-sm transform transition-transform duration-500 hover:rotate-0">
            <p className="font-hand text-2xl text-slate-800 leading-relaxed">
                Take notes to keep track of crucial details, and accomplish more tasks with ease.
            </p>
            {/* Folded corner effect */}
            <div className="absolute bottom-0 right-0 border-t-[20px] border-t-[rgba(0,0,0,0.05)] border-l-[20px] border-l-transparent border-r-[20px] border-r-[#FFF8A5] border-b-[20px] border-b-transparent rotate-180 opacity-50"></div>
        </div>
    </div>
  );
};

export default FloatingStickyNote;