
import React from 'react';
import { Check, Zap } from 'lucide-react';

const PricingSection: React.FC = () => {
  return (
    <section className="w-full max-w-[1400px] mx-auto px-4 py-16 md:py-24 flex flex-col items-center relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-16">
            <div className="px-5 py-2 bg-slate-100 rounded-full shadow-sm mb-6 border border-slate-200/60">
                <span className="text-sm font-semibold text-slate-500">Pricing</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
                Simple pricing plans
            </h2>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-8 w-full max-w-6xl items-start">
            
            {/* Basic Plan */}
            <div className="w-full max-w-sm mx-auto lg:max-w-none h-full">
                <PricingCard
                    title="Basic plan"
                    description="Perfect for individuals."
                    price="$5"
                    buttonText="Get started"
                    features={[
                        "All product features",
                        "Unlimited lists & tasks",
                        "Priority support",
                        "Unlimited tasks",
                        "Unlimited file storage",
                        "Unlimited projects"
                    ]}
                />
            </div>

            {/* Pro Plan (Highlighted) */}
            <div className="relative w-full max-w-sm mx-auto lg:max-w-none">
                {/* Floating Lightning Icon */}
                <div className="absolute -top-4 -right-2 lg:-top-6 lg:-right-4 z-30 animate-float-delayed">
                     <div className="bg-white p-2 md:p-3.5 rounded-2xl shadow-float rotate-12 border border-slate-50">
                        <Zap className="w-5 h-5 md:w-7 md:h-7 text-amber-400 fill-amber-400" />
                     </div>
                </div>

                <div className="w-full bg-blue-600 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-10 shadow-2xl shadow-blue-600/20 text-white relative z-20 transform lg:-translate-y-6 border border-blue-500">
                    <h3 className="text-lg md:text-xl font-bold mb-1 text-white">Pro plan</h3>
                    <p className="text-blue-100 text-sm md:text-base mb-6 md:mb-8">Ideal for small teams.</p>

                    <div className="flex items-baseline gap-1 mb-1">
                         <span className="text-4xl md:text-6xl font-bold tracking-tight">$9</span>
                         <span className="text-blue-100 font-medium text-base md:text-lg">/mo</span>
                    </div>
                    <p className="text-blue-200 text-[10px] md:text-xs font-bold uppercase tracking-wider mb-6 md:mb-8">Best choice</p>

                    <button className="w-full py-3 md:py-4 rounded-2xl bg-white text-blue-600 font-bold text-sm mb-8 md:mb-10 hover:bg-blue-50 transition-colors shadow-md">
                        Get started
                    </button>

                    <ul className="space-y-3 md:space-y-5 mb-6 md:mb-8">
                        {[
                            "All product features",
                            "Unlimited lists & tasks",
                            "Priority support",
                            "Unlimited tasks",
                            "Unlimited file storage",
                            "Unlimited projects"
                        ].map((feature, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <div className="mt-0.5">
                                    <Check className="w-4 h-4 text-white" strokeWidth={3} />
                                </div>
                                <span className="text-sm md:text-base text-blue-50 font-medium">{feature}</span>
                            </li>
                        ))}
                    </ul>
                    
                    <div className="pt-2 md:pt-4 text-left">
                        <a href="#" className="text-sm font-semibold text-white underline underline-offset-4 decoration-blue-300 hover:text-blue-50 transition-colors">Learn more</a>
                    </div>
                </div>
            </div>

            {/* Advanced Plan */}
            <div className="w-full max-w-sm mx-auto lg:max-w-none h-full">
                <PricingCard
                    title="Advanced plan"
                    description="Best for large organizations."
                    price="$15"
                    buttonText="Get started"
                    features={[
                        "All product features",
                        "Unlimited lists & tasks",
                        "Priority support",
                        "Unlimited tasks",
                        "Unlimited file storage",
                        "Unlimited projects"
                    ]}
                />
            </div>
        </div>
    </section>
  );
};

// Reusable Component for White Pricing Cards
interface CardProps {
    title: string;
    description: string;
    price: string;
    buttonText: string;
    features: string[];
}

const PricingCard: React.FC<CardProps> = ({ title, description, price, buttonText, features }) => (
    <div className="w-full bg-white rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-10 shadow-soft-xl border border-slate-100 h-full flex flex-col">
        <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-1">{title}</h3>
        <p className="text-slate-500 text-sm md:text-base mb-6 md:mb-8">{description}</p>

        <div className="flex items-baseline gap-1 mb-8 md:mb-12">
                <span className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight">{price}</span>
                <span className="text-slate-400 font-medium text-base md:text-lg">/mo</span>
        </div>

        <button className="w-full py-3 md:py-4 rounded-2xl bg-blue-600 text-white font-bold text-sm mb-8 md:mb-10 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">
            {buttonText}
        </button>

        <ul className="space-y-3 md:space-y-5 mb-6 md:mb-8 flex-grow">
            {features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                    <div className="mt-0.5">
                        <Check className="w-4 h-4 text-slate-900" strokeWidth={2} />
                    </div>
                    <span className="text-sm md:text-base text-slate-600 font-medium">{feature}</span>
                </li>
            ))}
        </ul>
         <div className="pt-2 md:pt-4 text-left">
            <a href="#" className="text-sm font-semibold text-slate-900 underline underline-offset-4 decoration-slate-200 hover:text-blue-600 transition-colors">Learn more</a>
        </div>
    </div>
);

export default PricingSection;
