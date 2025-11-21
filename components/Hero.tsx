
import React from 'react';
import { Check } from 'lucide-react';
import FloatingStickyNote from './FloatingStickyNote';
import FloatingIcon from './FloatingIcon';
import TaskCard from './TaskCard';
import ReminderCard from './ReminderCard';
import IntegrationsCard from './IntegrationsCard';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full max-w-[1400px] mx-auto pt-16 md:pt-20 pb-20 md:pb-32 px-4 min-h-[auto] md:min-h-[800px] flex flex-col items-center">

      {/* --- Floating Elements Layer (Absolute positioned on Desktop) --- */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block overflow-visible">

        {/* Top Left: Sticky Note */}
        <div className="absolute top-[12%] left-[5%] xl:left-[8%] z-10">
          <FloatingStickyNote />
        </div>

        {/* Middle Left: Blue Check Icon */}
        <div className="absolute top-[45%] left-[20%] xl:left-[15%] z-20 animate-bounce-slow">
          <FloatingIcon icon={<Check className="text-white w-6 h-6" strokeWidth={4} />} bg="bg-blue-500" />
        </div>

        {/* Bottom Left: Tasks Card */}
        <div className="absolute bottom-[5%] left-[2%] xl:left-[5%] z-10">
          <TaskCard />
        </div>

        {/* Top Right: Reminder Card */}
        <div className="absolute top-[15%] right-[5%] xl:right-[8%] z-10">
          <ReminderCard />
        </div>

        {/* Bottom Right: Integrations Card */}
        <div className="absolute bottom-[5%] right-[2%] xl:right-[5%] z-10">
          <IntegrationsCard />
        </div>
      </div>

      {/* --- Center Content --- */}
      <div className="relative z-30 flex flex-col items-center text-center max-w-3xl mx-auto mt-8 md:mt-10 lg:mt-24 w-full">

        {/* 3D Center Icon */}
        <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-[2rem] shadow-soft-2xl flex items-center justify-center mb-6 md:mb-8 transform hover:scale-105 transition-transform duration-300 border border-white/50">
          <div className="grid grid-cols-2 gap-3">
            <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-blue-500 shadow-inner"></div>
            <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-slate-800"></div>
            <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-slate-800"></div>
            <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-slate-800"></div>
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-4 md:mb-6 leading-[1.1]">
          Think, plan, and track <br className="hidden md:block" />
          <span className="text-slate-400/80">all in one place</span>
        </h1>

        {/* Subheadline */}
        <p className="text-base md:text-xl text-slate-500 font-medium mb-8 md:mb-10 max-w-lg px-4">
          Efficiently manage your tasks and boost productivity.
        </p>

        {/* CTA Button */}
        <div className="w-full px-4 md:px-0 md:w-auto">
          <button className="w-full md:w-auto bg-blue-600 text-white text-base font-semibold px-8 py-4 rounded-2xl shadow-lg shadow-blue-600/30 hover:bg-blue-700 hover:shadow-blue-600/40 transition-all transform hover:-translate-y-0.5">
            Get free demo
          </button>
        </div>
      </div>

      {/* Mobile visual fallback: Show stacked cards only on small screens */}
      <div className="lg:hidden flex flex-col gap-6 mt-12 w-full max-w-md items-center">
        <FloatingStickyNote className="mx-auto rotate-3 scale-90" />
        <TaskCard className="mx-auto scale-90" />
        <ReminderCard className="mx-auto scale-90" />
      </div>

    </section>
  );
};

export default Hero;
