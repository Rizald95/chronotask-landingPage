
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isReady, setIsReady] = useState(false);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  // Prevent animation flash on load
  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <nav className="w-full px-6 py-4 flex items-center justify-between max-w-7xl mx-auto bg-transparent relative z-50">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer z-50">
          <div className="w-8 h-8 relative flex items-center justify-center">
            {/* Custom 4-dot icon simulation */}
            <div className="grid grid-cols-2 gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
            </div>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">ChronoTask</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-slate-900 transition-colors">Features</a>
          <a href="#" className="hover:text-slate-900 transition-colors">Solutions</a>
          <a href="#" className="hover:text-slate-900 transition-colors">Resources</a>
          <a href="#" className="hover:text-slate-900 transition-colors">Pricing</a>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-6">
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-slate-900">Sign in</a>
          <button className="px-5 py-2.5 text-sm font-medium text-slate-900 border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all bg-white shadow-sm">
            Get demo
          </button>
        </div>

        {/* Mobile Hamburger Trigger */}
        <button
          className="md:hidden p-2 text-slate-900 focus:outline-none z-50"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </nav>

      {/* --- Mobile Sidebar Overlay (Backdrop) --- */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ease-in-out md:hidden ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
          }`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />

      {/* --- Mobile Sidebar Container --- */}
      <div
        className={`fixed top-0 left-0 h-full w-[75%] max-w-xs bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 relative flex items-center justify-center">
                <div className="grid grid-cols-2 gap-0.5">
                  <div className="w-1 h-1 rounded-full bg-black"></div>
                  <div className="w-1 h-1 rounded-full bg-black"></div>
                  <div className="w-1 h-1 rounded-full bg-black"></div>
                  <div className="w-1 h-1 rounded-full bg-black"></div>
                </div>
              </div>
              <span className="text-lg font-bold text-slate-900">ChronoTask</span>
            </div>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Sidebar Links */}
          <div className="flex flex-col py-2">
            {['Features', 'Solutions', 'Resources', 'Pricing'].map((item) => (
              <a
                key={item}
                href="#"
                className="w-full py-4 px-6 border-b border-slate-50 text-lg font-medium text-slate-800 hover:bg-slate-50 hover:text-blue-600 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Sidebar Actions (Pushed to bottom or just below links) */}
          <div className="mt-auto p-6 flex flex-col gap-4 bg-slate-50/50 border-t border-slate-100">
            <a href="#" className="text-base font-semibold text-slate-600 hover:text-blue-600 transition-colors text-center py-2">
              Sign in
            </a>
            <button className="w-full py-3.5 text-base font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20">
              Get demo
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
