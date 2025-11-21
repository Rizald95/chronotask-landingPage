import React from 'react';

interface Props {
  icon: React.ReactNode;
  bg?: string;
}

const FloatingIcon: React.FC<Props> = ({ icon, bg = 'bg-white' }) => {
  return (
    <div className="w-20 h-20 bg-white/80 backdrop-blur-sm rounded-[1.5rem] shadow-soft-2xl flex items-center justify-center border border-white p-2">
        <div className={`w-full h-full ${bg} rounded-xl flex items-center justify-center shadow-inner`}>
            {icon}
        </div>
    </div>
  );
};

export default FloatingIcon;