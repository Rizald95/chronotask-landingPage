import React from 'react';
import { Target, ListTodo, UserCheck, Check, X } from 'lucide-react';

const SolutionsSection: React.FC = () => {
    return (
        <section className="w-full max-w-[1400px] mx-auto px-4 md:px-8 pb-32 pt-10 flex flex-col items-center relative z-20">

            {/* Header */}
            <div className="flex flex-col items-center text-center mb-20">
                <div className="px-5 py-2 bg-slate-100 rounded-full shadow-sm mb-8 border border-slate-200/60">
                    <span className="text-sm font-semibold text-slate-500">Solutions</span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight max-w-3xl leading-[1.1]">
                    Solve your team’s <br /> biggest challenges
                </h2>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-12 max-w-6xl mx-auto mb-24">
                {/* Feature 1 */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center mb-2 group-hover:bg-orange-100 transition-colors">
                        <Target className="w-6 h-6 text-orange-500" />
                    </div>
                    <p className="text-slate-600 font-medium leading-relaxed">
                        Ensure your team is always on the same page with task-sharing and transparent updates.
                    </p>
                </div>

                {/* Feature 2 */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center mb-2 group-hover:bg-orange-100 transition-colors">
                        <ListTodo className="w-6 h-6 text-orange-500" />
                    </div>
                    <p className="text-slate-600 font-medium leading-relaxed">
                        Prioritize and manage tasks effectively so your team can focus on what matters most.
                    </p>
                </div>

                {/* Feature 3 */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center mb-2 group-hover:bg-orange-100 transition-colors">
                        <UserCheck className="w-6 h-6 text-orange-500" />
                    </div>
                    <p className="text-slate-600 font-medium leading-relaxed">
                        Hold everyone accountable without the need for constant check-ins.
                    </p>
                </div>
            </div>

            {/* Blue Dashboard Container */}
            <div className="relative w-full max-w-6xl mx-auto mt-8">

                {/* Floating Element Left: Calendar 20 */}
                <div className="absolute -left-4 lg:-left-16 top-[30%] z-30 hidden md:block animate-float">
                    <div className="transform -rotate-12">
                        <div className="w-24 h-24 bg-white rounded-[1.5rem] shadow-soft-2xl flex items-center justify-center border border-white/60">
                            <span className="text-4xl font-bold text-slate-800">20</span>
                        </div>
                    </div>
                </div>

                {/* Floating Element Right: Green Check */}
                <div className="absolute -right-4 lg:-right-16 top-[20%] z-30 hidden md:block animate-float-delayed">
                    <div className="transform rotate-12">
                        <div className="w-24 h-24 bg-white rounded-[1.5rem] shadow-soft-2xl flex items-center justify-center border border-white/60">
                            <div className="w-12 h-12 bg-[#00C896] rounded-xl flex items-center justify-center shadow-inner">
                                <Check className="w-7 h-7 text-white" strokeWidth={4} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Blue Box */}
                <div className="w-full bg-[#38BDF8] rounded-[2.5rem] p-4 md:p-8 lg:p-10 shadow-2xl shadow-blue-200 relative z-10">
                    <div className="w-full bg-white rounded-[1.5rem] overflow-hidden shadow-lg ring-1 ring-black/5">
                        {/* Mock Browser Header */}
                        <div className="h-8 md:h-10 bg-slate-100 border-b border-slate-200 flex items-center px-4 gap-4">
                            <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1 bg-white rounded-t-lg shadow-sm border-t border-x border-slate-200 text-xs font-medium text-slate-600 translate-y-[5px]">
                                <div className="grid grid-cols-2 gap-0.5">
                                    <div className="w-1 h-1 rounded-full bg-slate-800"></div>
                                    <div className="w-1 h-1 rounded-full bg-slate-800"></div>
                                    <div className="w-1 h-1 rounded-full bg-slate-800"></div>
                                    <div className="w-1 h-1 rounded-full bg-slate-800"></div>
                                </div>
                                <span>ChronoTask</span>
                                <X className="w-3 h-3 text-slate-400 ml-1 hover:text-slate-600 cursor-pointer" />
                            </div>
                        </div>
                        {/* Dashboard Image */}
                        <img
                            src="/assets/dashboard-origin.webp"
                            alt="App Dashboard"
                            className="w-full h-auto block opacity-95 animate-fade-in-up"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SolutionsSection;