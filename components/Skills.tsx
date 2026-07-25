"use client";

import React, { useState } from 'react';

const Skills = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const skillCategories = [
    {
      title: "Hard Skills",
      items: ["Full Stack Development", "Data Analytics", "Data Warehouse & OLAP", "Business Intelligence", "Decision Support Systems", "Generative AI Prompting"]
    },
    {
      title: "Programming Languages & Frameworks",
      items: ["JavaScript", "PHP", "Python", "SQL", "HTML & CSS", "React.Js", "Next.js", "Laravel", "CodeIgniter"]
    },
    {
      title: "Tools & Technologies",
      items: ["Microsoft Word", "Microsoft Excel", "Visual Studio Code", "Android Studio", "MySQL", "Google BigQuery", "Google Colab", "DBeaver", "Metabase", "Power BI", "Git/GitHub", "Figma", "Canva", "SmartPLS"]
    },
    {
      title: "Soft Skills & Languages",
      items: ["Analytical Thinking", "Leadership", "Problem Solving", "Communication", "Teamwork/Individual", "Time Management", "Indonesian (Native)", "English (Intermediate)"]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-slate-950 border-t border-slate-800 relative overflow-hidden">
      
      {/* ================= ANIMASI UTENSIL BACKGROUND SIBER ================= */}
      {/* Efek Garis Matriks Siber (Glow Grid Background) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none"></div>
      
      {/* Pendaran Nebula Ungu di Latar Belakang */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
      {/* =================================================================== */}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Skills & <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Capabilities</span>
          </h2>
          <div className="w-16 h-1 bg-purple-500 mx-auto mt-4 rounded-full animate-pulse"></div>
        </div>

        {/* Layout Grid Kartu Kategori */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((cat, idx) => {
            const isCardHovered = hoveredCard === idx;
            return (
              <div 
                key={idx} 
                onMouseEnter={() => setHoveredCard(idx)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`bg-slate-900 border ${
                  isCardHovered 
                    ? 'border-purple-500/60 shadow-[0_0_30px_rgba(168,85,247,0.15)] -translate-y-1' 
                    : 'border-slate-800'
                } rounded-xl p-6 transition-all duration-300 ease-out relative group`}
              >
                {/* Garis Progress Indikator Atas saat Kartu di-Hover */}
                <div className={`absolute top-0 left-0 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500 ${
                  isCardHovered ? 'w-full' : 'w-0'
                }`}></div>

                {/* Judul Kategori dengan Animasi Titik Lampu */}
                <h3 className={`text-base font-bold mb-4 border-b border-slate-800 pb-2 flex items-center gap-2 transition-colors duration-300 ${
                  isCardHovered ? 'text-purple-400' : 'text-slate-200'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    isCardHovered ? 'bg-purple-400 scale-125 shadow-[0_0_8px_#a855f7]' : 'bg-purple-500'
                  }`}></span> 
                  {cat.title}
                </h3>

                {/* Wrapper Tag Keahlian */}
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((skill, sIdx) => (
                    <span 
                      key={sIdx} 
                      className="bg-slate-950 text-slate-300 border border-slate-800 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 transform hover:scale-105 hover:border-purple-500/50 hover:text-purple-300 hover:shadow-[0_0_12px_rgba(168,85,247,0.1)] select-none cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;