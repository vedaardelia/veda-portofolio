"use client";

import React, { useState } from 'react';

const About = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section id="about" className="py-24 bg-slate-950 border-t border-slate-800 relative overflow-hidden">
      
      {/* ================= ANIMASI LAYAR BELAKANG SIBER ================= */}
      {/* Efek Garis Matriks Cyber (Glow Grid Background) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none"></div>
      
      {/* Pendaran Cahaya Ambient Cyan & Emerald */}
      <div className="absolute top-1/3 -left-20 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[130px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-1/3 -right-20 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[130px] pointer-events-none animate-pulse [animation-delay:2s]"></div>
      {/* =================================================================== */}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            About <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-emerald-500 mx-auto mt-4 rounded-full animate-pulse"></div>
        </div>

        {/* TATA LETAK BENTO GRID MODERN */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* 1. KARTU FOTO PROFIL (BENTO BLOCK 1 - 4 KOLOM) */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            <div className="relative group w-full h-full min-h-[320px] lg:min-h-none rounded-2xl p-[1px]">
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-500 via-purple-500 to-emerald-500 rounded-2xl opacity-20 group-hover:opacity-40 blur-md transition duration-500"></div>
              
              <div className="relative w-full h-full bg-slate-900/40 border border-slate-800/80 rounded-2xl overflow-hidden p-3 flex items-center justify-center backdrop-blur-sm">
                <div className="w-full h-full relative rounded-xl overflow-hidden border border-slate-800">
                  <img 
                    src="/images/hero.jpeg" 
                    alt="Veda Ardelia" 
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400"; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-60"></div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. KARTU NARASI UTAMA (BENTO BLOCK 2 - 8 KOLOM) */}
          <div className="lg:col-span-8 flex flex-col justify-between bg-slate-900/40 border border-slate-800/80 p-6 md:p-8 rounded-2xl backdrop-blur-sm relative group">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
            
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-cyan-400">
                <span className="text-xl">✨</span>
                <span className="text-xs uppercase font-extrabold tracking-widest text-cyan-400/80">Professional Overview</span>
              </div>
              
              <p className="leading-relaxed text-lg text-slate-200">
                As an <span className="text-white font-semibold">Information Systems graduate</span> from <span className="text-cyan-400 font-semibold">UPN "Veteran" Jawa Timur</span>, I combine technical expertise in software development with analytical thinking to solve business problems through technology. I enjoy building web applications, managing data, and transforming complex information into actionable insights that support better decision-making.
              </p>
              <p className="leading-relaxed text-sm text-slate-400">
                My professional journey has been strengthened through a Full-Stack Developer Internship, an Independent Study Program in Data Analytics at RevoU, and certification as a BNSP Junior Web Programmer. These experiences enhanced my skills in web development, database management, data analysis, and collaborative problem-solving while working on real-world projects.
                </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800/60 grid grid-cols-2 gap-4 text-left">
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Focus Area</p>
                <p className="text-xs text-slate-300 font-medium mt-1">Software Development & Data Analytics</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Core Combination</p>
                <p className="text-xs text-slate-300 font-medium mt-1">Business Insight + Software Engineering</p>
              </div>
            </div>
          </div>

          {/* 3. KARTU PENDIDIKAN UPN (BENTO BLOCK 3 - 6 KOLOM) */}
          <div 
            onMouseEnter={() => setHoveredCard(0)}
            onMouseLeave={() => setHoveredCard(null)}
            className={`lg:col-span-6 bg-slate-950 border ${
              hoveredCard === 0 ? 'border-cyan-500/40 shadow-[0_0_25px_rgba(34,211,238,0.08)]' : 'border-slate-800/80'
            } p-6 rounded-2xl transition-all duration-300 relative overflow-hidden flex flex-col justify-between`}
          >
            <div className={`absolute top-0 left-0 h-[2px] bg-cyan-400 transition-all duration-500 ${hoveredCard === 0 ? 'w-full' : 'w-0'}`}></div>
            
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-md">
                    University Degree
                  </span>
                  <h4 className="text-lg font-bold text-white mt-3">UPN "Veteran" Jawa Timur</h4>
                </div>
                <span className="text-2xl opacity-60">🎓</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Bachelor of Computer Science - Information Systems. Focuses on the integration of database management, IT governance, and software engineering.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-900 flex items-center justify-between">
              <span className="text-[11px] text-slate-500 font-medium">Aug 2022 - Jun 2026</span>
              <span className="text-xs font-bold text-cyan-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800">
                GPA: 3.82 / 4.00
              </span>
            </div>
          </div>

          {/* 4. KARTU PENDIDIKAN REVOU (BENTO BLOCK 4 - 6 KOLOM + LINK SERTIFIKAT) */}
          <div 
            onMouseEnter={() => setHoveredCard(1)}
            onMouseLeave={() => setHoveredCard(null)}
            className={`lg:col-span-6 bg-slate-950 border ${
              hoveredCard === 1 ? 'border-emerald-500/40 shadow-[0_0_25px_rgba(16,185,129,0.08)]' : 'border-slate-800/80'
            } p-6 rounded-2xl transition-all duration-300 relative overflow-hidden flex flex-col justify-between`}
          >
            <div className={`absolute top-0 left-0 h-[2px] bg-emerald-400 transition-all duration-500 ${hoveredCard === 1 ? 'w-full' : 'w-0'}`}></div>
            
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md">
                    MSIB Program
                  </span>
                  <h4 className="text-lg font-bold text-white mt-3">Revou Tech Academy</h4>
                </div>
                <span className="text-2xl opacity-60">📊</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Data Analytics & Generative AI. Industry-certified intensive training in big data processing, analytical dashboard development, and AI automation.
              </p>
            </div>

            {/* Bagian Bawah Kartu dengan Tautan Sertifikat Kompetensi */}
            <div className="mt-6 pt-4 border-t border-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-col">
                <span className="text-[11px] text-slate-500 font-medium">Sept 2024 - Dec 2024</span>
                <a 
                  href="https://drive.google.com/file/d/18g2kfHBbcQy2YD09ZHxJE5K5YV3PDqUR/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-emerald-400 hover:text-emerald-300 font-semibold underline mt-0.5 inline-flex items-center gap-1 transition-colors"
                >
                  View Certificate <span>&rarr;</span>
                </a>
              </div>
              <span className="text-xs font-bold text-emerald-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800 self-start sm:self-auto">
                Score: 90 / 100
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;