"use client";

import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Efek interaktif untuk mendeteksi posisi scroll halaman secara otomatis
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experiences' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/75 backdrop-blur-md transition-all duration-300">
      
      {/* LINEAR BORDER GLOW ANIMATION ATAS NAVBAR */}
      <div className="h-[2px] w-full bg-gradient-to-r from-cyan-500 via-purple-500 to-emerald-500 opacity-80 shadow-[0_1px_10px_rgba(34,211,238,0.3)]"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo dengan Efek Hover Menyala */}
          <div className="flex-shrink-0 group">
            <a href="#home" className="text-xl font-extrabold tracking-wider bg-gradient-to-r from-cyan-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent group-hover:brightness-125 transition-all duration-300">
              Veda's Portfolio
            </a>
          </div>

          {/* DESKTOP NAVIGATION (NAVBAR UTAMA KOMPUTER) */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-2 bg-slate-900/40 p-1.5 rounded-full border border-slate-800/80 backdrop-blur-sm">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`relative px-4 py-1.5 text-sm font-semibold rounded-full transition-all duration-300 ease-out ${
                      isActive 
                        ? 'text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.1)]' 
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {/* Animasi Pil Latar Belakang Aktif (Neon Pill Track) */}
                    {isActive && (
                      <span className="absolute inset-0 bg-slate-950 border border-cyan-500/30 rounded-full z-[-1]"></span>
                    )}
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>

          {/* MENU UTK SMARTPHONE / MOBILE DEVICE */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-400 hover:text-cyan-400 p-2 focus:outline-none transition-colors"
              aria-label="Toggle Menu"
            >
              {/* Animasi Transisi Tombol Burger ke Silang */}
              <div className="w-6 h-5 relative flex flex-col justify-between">
                <span className={`w-full h-[2px] bg-current rounded transition-all duration-300 origin-left ${isMobileMenuOpen ? 'rotate-45 translate-x-1' : ''}`}></span>
                <span className={`w-full h-[2px] bg-current rounded transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`w-full h-[2px] bg-current rounded transition-all duration-300 origin-left ${isMobileMenuOpen ? '-rotate-45 translate-x-1' : ''}`}></span>
              </div>
            </button>
          </div>

        </div>
      </div>

      {/* DROPDOWN MENU INTERAKTIF SMARTPHONE (MOBILE NAV DRAWER) */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out border-b border-slate-800 bg-slate-950/95 backdrop-blur-xl ${
        isMobileMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
      }`}>
        <div className="px-4 pt-2 pb-4 space-y-1 shadow-inner">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-lg text-base font-medium transition-all ${
                  isActive 
                    ? 'text-cyan-400 bg-cyan-500/5 border-l-2 border-cyan-400' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>

    </nav>
  );
};

export default Navbar;