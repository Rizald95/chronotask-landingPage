
import React from 'react';

const LOGOS_ROW_1 = [
    { name: 'Google Drive', url: 'https://upload.wikimedia.org/wikipedia/commons/1/12/Google_Drive_icon_%282020%29.svg' },
    { name: 'Gmail', url: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg' },
    { name: 'Slack', url: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg' },
    { name: 'Figma', url: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg' },
    { name: 'Jira', url: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Jira_Logo.svg' },
];

const LOGOS_ROW_2 = [

    { name: 'Zoom', url: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Zoom_Communications_Logo.svg' },
    { name: 'Notion', url: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png' },
     { name: 'Figma', url: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg' },
    { name: 'Jira', url: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Jira_Logo.svg' },
];

const IntegrationCard = ({ logo }: { logo: { name: string; url: string } }) => (
    <div className="min-w-[100px] h-[100px] md:min-w-[120px] md:h-[120px] mx-3 md:mx-6 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center p-6 hover:shadow-md transition-shadow duration-300 select-none">
        <img src={logo.url} alt={logo.name} className="w-full h-full object-contain pointer-events-none" />
    </div>
);

const IntegrationsSection: React.FC = () => {
  return (
    <section className="py-24 w-full overflow-hidden relative">
        {/* Inline styles for marquee animations to avoid config dependencies */}
        <style>{`
            @keyframes scroll-right {
                0% { transform: translateX(-50%); }
                100% { transform: translateX(0); }
            }
            @keyframes scroll-left {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
            }
            .animate-scroll-right {
                animation: scroll-right 40s linear infinite;
            }
            .animate-scroll-left {
                animation: scroll-left 40s linear infinite;
            }
            .marquee-track:hover {
                animation-play-state: paused;
            }
        `}</style>

        {/* Header Content */}
        <div className="flex flex-col items-center text-center mb-10 px-4">
            <div className="px-5 py-2 bg-slate-100 rounded-full shadow-sm mb-8 border border-slate-200/60">
                <span className="text-sm font-semibold text-slate-500">Integrations</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight max-w-2xl leading-[1.1] mb-12">
                Connect integrations <br /> you use every day
            </h2>

            {/* Central Hub Icon */}
            {/* This sits physically between the headline and the marquee rows in the visual flow */}
            <div className="w-20 h-20 bg-white rounded-2xl shadow-soft-2xl flex items-center justify-center border border-slate-100 relative z-10">
                 <div className="grid grid-cols-2 gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                 </div>
            </div>
            {/* Decorative line connecting hub to rows (optional/subtle) */}
            <div className="h-8 w-px bg-slate-200/50 mb-[-20px]"></div>
        </div>

        {/* Marquee Rows */}
        <div className="relative w-full space-y-8 md:space-y-12 pt-4">
            
            {/* Row 1: Left to Right */}
            <div className="flex w-max animate-scroll-right marquee-track">
                {/* Quadruple items for smooth infinite loop on wide screens */}
                {[...LOGOS_ROW_1, ...LOGOS_ROW_1, ...LOGOS_ROW_1, ...LOGOS_ROW_1].map((logo, idx) => (
                    <IntegrationCard key={`r1-${idx}`} logo={logo} />
                ))}
            </div>

            {/* Row 2: Right to Left */}
            <div className="flex w-max animate-scroll-left marquee-track pl-12">
                 {[...LOGOS_ROW_2, ...LOGOS_ROW_2, ...LOGOS_ROW_2, ...LOGOS_ROW_2].map((logo, idx) => (
                    <IntegrationCard key={`r2-${idx}`} logo={logo} />
                ))}
            </div>

            {/* Gradient Overlay for edges to fade out marquee */}
            <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#f8fafc] to-transparent z-10 pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#f8fafc] to-transparent z-10 pointer-events-none"></div>
        </div>
    </section>
  );
};

export default IntegrationsSection;
