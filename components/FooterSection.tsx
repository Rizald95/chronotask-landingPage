
import React from 'react';
import { ArrowRight, MessageSquareMore, Check, Clock } from 'lucide-react';

const FooterSection: React.FC = () => {
    return (
        <footer className="w-full bg-dot-pattern pt-16 lg:pt-32 pb-8 border-t border-slate-100 relative overflow-hidden">

            <div className="w-full max-w-7xl mx-auto px-6 relative">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-16 lg:mb-24">

                    {/* --- Left Column: Branding & Headline (ZONE A) --- */}
                    <div className="relative flex flex-col items-center lg:items-start text-center lg:text-left">

                        {/* Decorative Floating Icons - HIDDEN ON MOBILE (hidden lg:block) */}
                        {/* Icon 1: Message Bubble */}
                        <div className="hidden lg:block absolute -top-12 -left-8 z-0 animate-float">
                            <div className="bg-white p-3 rounded-2xl shadow-float rotate-[-6deg] border border-slate-50">
                                <MessageSquareMore className="w-8 h-8 text-blue-500" />
                            </div>
                        </div>

                        {/* Icon 2: Green Check */}
                        <div className="hidden lg:block absolute top-20 right-10 z-0 animate-float-delayed">
                            <div className="bg-white p-2.5 rounded-xl shadow-float rotate-[12deg] border border-slate-50">
                                <div className="bg-green-100 p-1.5 rounded-lg">
                                    <Check className="w-5 h-5 text-green-600" strokeWidth={3} />
                                </div>
                            </div>
                        </div>

                        {/* Icon 3: Clock */}
                        <div className="hidden lg:block absolute -bottom-16 left-10 z-0 animate-bounce-slow">
                            <div className="bg-white p-3 rounded-full shadow-soft-xl border border-slate-50">
                                <Clock className="w-6 h-6 text-orange-400" />
                            </div>
                        </div>

                        {/* Content Wrapper (z-10 to stay above icons if overlap occurs) */}
                        <div className="relative z-10">
                            {/* Logo */}
                            <div className="flex items-center gap-2 mb-6 justify-center lg:justify-start">
                                <div className="grid grid-cols-2 gap-1">
                                    <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                                    <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                                    <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                                    <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                                </div>
                                <span className="text-xl font-bold tracking-tight text-slate-900">ChronoTask</span>
                            </div>

                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-[1.2] lg:leading-[1.1] max-w-md">
                                Stay organized and boost your productivity
                            </h2>
                        </div>
                    </div>

                    {/* --- Right Column: Links (ZONE B) --- */}
                    <div className="grid grid-cols-2 gap-8 md:gap-20 mt-4 lg:mt-0 mx-auto lg:mx-0 w-full max-w-md lg:max-w-none relative z-10">
                        {/* Col 1 */}
                        <div className="flex flex-col gap-4 md:gap-5 items-center lg:items-start">
                            {['About Us', 'Contact', "What's New", 'Careers'].map((item) => (
                                <a key={item} href="#" className="group flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors font-medium text-sm md:text-base">
                                    <ArrowRight className="w-4 h-4 hidden lg:block opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-blue-500" />
                                    <span>{item}</span>
                                </a>
                            ))}
                        </div>

                        {/* Col 2 */}
                        <div className="flex flex-col gap-4 md:gap-5 items-center lg:items-start">
                            {['Product', 'Solutions', 'Integrations', 'Price'].map((item) => (
                                <a key={item} href="#" className="group flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors font-medium text-sm md:text-base">
                                    <ArrowRight className="w-4 h-4 hidden lg:block opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-blue-500" />
                                    <span>{item}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500 relative z-10">
                    <p>© 2024. All rights reserved.</p>
                    <div className="flex items-center gap-6 md:gap-8">
                        <a href="#" className="hover:text-slate-800 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-slate-800 transition-colors">Terms of Service</a>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default FooterSection;
