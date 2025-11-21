import React from 'react';

interface Props {
  className?: string;
}

const TaskCard: React.FC<Props> = ({ className = "" }) => {
  return (
    <div className={`w-80 bg-white rounded-[2rem] p-5 shadow-soft-2xl border border-white/60 rotate-2 ${className}`}>
      <h3 className="text-lg font-bold text-slate-800 mb-4 ml-1">Today's tasks</h3>
      
      <div className="space-y-4">
        {/* Task 1 */}
        <div className="bg-gray-50 rounded-2xl p-3 border border-gray-100">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-red-100 text-red-500 flex items-center justify-center text-xs font-bold">B</div>
              <span className="text-sm font-medium text-slate-700">New Ideas for campaign</span>
            </div>
            <img src="https://picsum.photos/30/30?random=1" alt="User" className="w-6 h-6 rounded-full border-2 border-white" />
          </div>
          <div className="flex items-center gap-3">
             <div className="text-[10px] text-gray-400 font-medium">Sep 10</div>
             <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-sky-400 w-[60%] rounded-full"></div>
             </div>
             <div className="text-[10px] font-bold text-slate-600">60%</div>
          </div>
        </div>

        {/* Task 2 */}
        <div className="bg-gray-50 rounded-2xl p-3 border border-gray-100">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-green-100 text-green-600 flex items-center justify-center text-xs font-bold">3</div>
              <span className="text-sm font-medium text-slate-700">Design PPT #4</span>
            </div>
            <img src="https://picsum.photos/30/30?random=2" alt="User" className="w-6 h-6 rounded-full border-2 border-white" />
          </div>
          <div className="flex items-center gap-3">
             <div className="text-[10px] text-gray-400 font-medium">Sep 18</div>
             <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-red-500 w-[85%] rounded-full"></div>
             </div>
             <div className="text-[10px] font-bold text-slate-600">112%</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;