import React from 'react';
import { Play, MessageSquare } from 'lucide-react';

const TestimonialsSection: React.FC = () => {
    return (
        <section className="w-full max-w-[1400px] mx-auto px-4 md:px-8 py-20 md:py-32 relative z-20">

            {/* Header */}
            <div className="flex flex-col items-center text-center mb-16 md:mb-24">
                <div className="px-5 py-2 bg-white rounded-full shadow-sm mb-8 border border-slate-200/60">
                    <span className="text-sm font-semibold text-slate-500">Testimonials</span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight max-w-4xl leading-[1.1]">
                    People just like you <br className="hidden md:block" />
                    are already using ChronoTask
                </h2>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto relative">

                {/* Decorative Floating Icon: Chat Bubble */}
                <div className="absolute -left-10 top-[20%] z-30 hidden xl:block animate-float">
                    <div className="bg-white p-4 rounded-2xl shadow-float rotate-[-12deg] border border-slate-50">
                        <MessageSquare className="w-8 h-8 text-slate-400" />
                    </div>
                </div>

                {/* Col 1 */}
                <div className="flex flex-col gap-6">
                    {/* Card 1 */}
                    <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                        <p className="text-slate-600 font-medium leading-relaxed mb-6">
                            "This task manager has completely transformed the way my team works. We now collaborate in real-time and always meet deadlines."
                        </p>
                        <div className="flex items-center gap-4">
                            <img
                                src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                                alt="John D."
                                className="w-12 h-12 rounded-xl object-cover"
                            />
                            <div>
                                <h4 className="font-bold text-slate-900 text-sm">John D.</h4>
                                <p className="text-xs text-slate-500 font-medium">Marketing Lead</p>
                            </div>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                        <p className="text-slate-600 font-medium leading-relaxed mb-6">
                            "I love how easy it is to create and assign tasks. The platform's interface makes work feel less overwhelming."
                        </p>
                        <div className="flex items-center gap-4">
                            <img
                                src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                                alt="Daniela T."
                                className="w-12 h-12 rounded-xl object-cover"
                            />
                            <div>
                                <h4 className="font-bold text-slate-900 text-sm">Daniela T.</h4>
                                <p className="text-xs text-slate-500 font-medium">Operations Manager</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Col 2 */}
                <div className="flex flex-col gap-6">
                    {/* Card 3 */}
                    <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                        <p className="text-slate-600 font-medium leading-relaxed mb-6">
                            "An essential tool for anyone looking to manage their tasks better."
                        </p>
                        <div className="flex items-center gap-4">
                            <img
                                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                                alt="Sarah W."
                                className="w-12 h-12 rounded-xl object-cover"
                            />
                            <div>
                                <h4 className="font-bold text-slate-900 text-sm">Sarah W.</h4>
                                <p className="text-xs text-slate-500 font-medium">Freelance Designer</p>
                            </div>
                        </div>
                    </div>

                    {/* Card 4 */}
                    <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-shadow flex-grow">
                        <p className="text-slate-600 font-medium leading-relaxed mb-6">
                            "The time-tracking feature has been a game-changer for my freelance projects. It helps me stay organized and productive."
                        </p>
                        <div className="flex items-center gap-4 mt-auto">
                            <img
                                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                                alt="Alex M."
                                className="w-12 h-12 rounded-xl object-cover"
                            />
                            <div>
                                <h4 className="font-bold text-slate-900 text-sm">Alex M.</h4>
                                <p className="text-xs text-slate-500 font-medium">Freelance Developer</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Col 3 */}
                <div className="flex flex-col gap-6">
                    {/* Card 5 */}
                    <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                        <p className="text-slate-600 font-medium leading-relaxed mb-6">
                            "The built-in analytics give me a complete overview of our team's productivity."
                        </p>
                        <div className="flex items-center gap-4">
                            <img
                                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                                alt="Sam J."
                                className="w-12 h-12 rounded-xl object-cover"
                            />
                            <div>
                                <h4 className="font-bold text-slate-900 text-sm">Sam J.</h4>
                                <p className="text-xs text-slate-500 font-medium">Project Coordinator</p>
                            </div>
                        </div>
                    </div>

                    {/* Video Card */}
                    <div className="relative group cursor-pointer overflow-hidden rounded-[2rem] h-[320px] md:h-auto flex-grow">
                        <img
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Video Thumbnail"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>

                        <div className="absolute bottom-6 left-6 right-6">
                            <div className="flex items-center gap-3 bg-white/20 backdrop-blur-md border border-white/30 p-2 rounded-xl w-fit hover:bg-white/30 transition-colors">
                                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                                    <Play className="w-5 h-5 text-white fill-current" />
                                </div>
                                <span className="text-white font-medium text-sm pr-3">Watch video review</span>
                            </div>
                        </div>

                        {/* Floating YouTube Icon */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white w-16 h-12 rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                            <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-red-600 border-b-[6px] border-b-transparent ml-1"></div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default TestimonialsSection;
