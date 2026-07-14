"use client";

import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-slate-900 border-t border-slate-800 relative overflow-hidden">
      
      {/* ================= ANIMASI LATAR BELAKANG TEKNOLOGI ================= */}
      {/* Efek Cahaya Siber Berdenyut (Ambient Pulse Glow) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[100px] animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-0 right-10 w-[250px] h-[250px] bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none"></div>

      {/* Partikel Data/Sirkuit Bergerak Teatrikal */}
      <div className="absolute inset-0 opacity-20 pointer-events-none select-none">
        {/* Jalur Grid Sirkuit Vertikal & Horizontal */}
        <div className="absolute top-12 left-1/4 w-[1px] h-32 bg-gradient-to-b from-transparent via-cyan-400 to-transparent animate-pulse"></div>
        <div className="absolute bottom-16 right-1/4 w-[1px] h-40 bg-gradient-to-b from-transparent via-emerald-400 to-transparent animate-pulse delay-700"></div>
        <div className="absolute top-1/3 right-10 w-40 h-[1px] bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-pulse delay-300"></div>

        {/* Simpul Titik Data Mengambang (Floating Tech Nodes) */}
        <div className="absolute top-20 left-10 w-2 h-2 rounded-full bg-cyan-400 animate-ping opacity-70 duration-1000"></div>
        <div className="absolute bottom-20 right-12 w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping opacity-60 duration-700 delay-500"></div>
      </div>
      {/* =================================================================== */}

      <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
        
        {/* Ikon Teknologi Bergerak Naik-Turun Lembut */}
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-950 border border-slate-800 text-cyan-400 mb-6 shadow-xl animate-bounce [animation-duration:3s]">
          ⚡
        </div>

        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">
          Let's <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">Collaborate</span>
        </h2>
        
        <p className="text-slate-400 max-w-md mx-auto mb-12 text-sm leading-relaxed">
          Are you looking for a talent who can contribute to strategic data analysis and modern web development? Let's connect.
        </p>

        {/* Kartu Kontak Interaktif dengan Efek Hover Menyala (Glow) - Diubah ke 3 Kolom */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-16">
          
          {/* Card 1: Email */}
          <div className="relative group rounded-xl p-[1px] transition-all duration-300 hover:scale-[1.02] flex flex-col">
            {/* Lapisan Gradien Menyala di Belakang saat Hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity blur-md pointer-events-none"></div>
            
            <div className="relative bg-slate-950 border border-slate-800 group-hover:border-cyan-500/50 p-5 rounded-xl transition-colors flex flex-col justify-center h-full">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold flex items-center justify-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse"></span> Email
              </p>
              <a href="mailto:vedaardelia8@gmail.com" className="text-white text-xs md:text-sm font-medium mt-1.5 inline-block hover:text-cyan-400 transition-colors break-all">
                vedaardelia8@gmail.com
              </a>
            </div>
          </div>

          {/* Card 2: LinkedIn (Baru) */}
          <div className="relative group rounded-xl p-[1px] transition-all duration-300 hover:scale-[1.02] flex flex-col">
            {/* Lapisan Gradien Menyala di Belakang saat Hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity blur-md pointer-events-none"></div>
            
            <div className="relative bg-slate-950 border border-slate-800 group-hover:border-cyan-400/50 p-5 rounded-xl transition-colors flex flex-col justify-center h-full">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold flex items-center justify-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-cyan-400 shadow-[0_0_6px_#22d3ee] animate-pulse"></span> LinkedIn
              </p>
              <a 
                href="https://linkedin.com/in/vedaardelia" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-white text-xs md:text-sm font-medium mt-1.5 inline-block hover:text-cyan-400 transition-colors truncate px-1"
              >
                in/vedaardelia
              </a>
            </div>
          </div>

          {/* Card 3: Location */}
          <div className="relative group rounded-xl p-[1px] transition-all duration-300 hover:scale-[1.02] flex flex-col">
            {/* Lapisan Gradien Menyala di Belakang saat Hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-emerald-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity blur-md pointer-events-none"></div>
            
            <div className="relative bg-slate-950 border border-slate-800 group-hover:border-emerald-500/50 p-5 rounded-xl transition-colors flex flex-col justify-center h-full">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold flex items-center justify-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse"></span> Location
              </p>
              <p className="text-white text-xs md:text-sm font-medium mt-1.5 leading-tight">
                Surabaya, East Java
              </p>
            </div>
          </div>

        </div>

        {/* Footer info */}
        <div className="border-t border-slate-800/60 pt-8 text-center text-[11px] text-slate-500 tracking-wide">
          <p>&copy; {new Date().getFullYear()} Portfolio developed with Next.js and Tailwind CSS. Hosted on Vercel.</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;