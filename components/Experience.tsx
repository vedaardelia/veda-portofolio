"use client";

import React, { useState } from 'react';

const Experience = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const experiences = [
    {
      role: "Full Stack Developer Intern",
      company: "Dinas Tenaga Kerja dan Transmigrasi Provinsi Jawa Timur",
      period: "Feb 2025 - June 2025",
      type: "work",
      desc: "Developed and maintained two web-based applications to support the digitization of human resources services using the CodeIgniter 3 framework.",
      docName: "Certificate",
      certLink: "https://drive.google.com/file/d/1DRuydcEvSvFBAaQVHbqLskI3n5BJVqDD/view?usp=drive_link",
      tags: ["HTML", "PHP", "JavaScript", "MySQL", "CodeIgniter", "CSS"],
      photos: [
        "/images/disnaker1.jpeg",
        "/images/disnaker2.jpeg",
        "/images/disnaker4.jpeg",
        "/images/disnaker3.jpeg",
        "/images/disnaker5.jpeg"
      ]
    },
    {
      role: "Secretary of the Community Service Program (KKN)",
      company: "Lembaga Penelitian dan Pengabdian Masyarakat UPNVJT",
      period: "July 2025",
      type: "org",
      desc: "Managed the preparation, documentation, and archiving of all administrative records to ensure organizational compliance. Drafted and finalized work program proposals and final reports, ensuring systematic documentation and on-time submission.",
      docName: "Final Report Document",
      certLink: "#",
      tags: ["Project Management", "Administration", "Public Relations", "Communication", "TeamWork"],
      photos: [
        "/images/kkn1.jpeg",
        "/images/kkn2.jpeg",
        "/images/kkn3.jpeg",
        "/images/kkn4.jpeg"
      ]
    },
    {
      role: "Leader of Unit Kegiatan Kerohanian Hindu (UKKH) UPNVJT",
      company: "Unit Kegiatan Mahasiswa UPNVJT",
      period: "Jan 2024 - Dec 2024",
      type: "org",
      desc: "Managed the preparation, documentation, and archiving of all administrative records to ensure organizational compliance. Drafted and finalized work program proposals and final reports, ensuring systematic documentation and on-time submission.",
      docName: "Certificate",
      certLink: "https://drive.google.com/file/d/13pgLT7mERU_B076QV2bpNgfnCaitferO/view?usp=drive_link",
      tags: ["Project Management", "Administration", "Public Relations", "Communication", "TeamWork"],
      photos: [
        "/images/ukkh1.jpeg",
        "/images/ukkh2.jpeg",
        "/images/ukkh3.jpeg",
        "/images/ukkh4.jpeg",
        "/images/ukkh5.jpeg"
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 bg-slate-950 border-t border-slate-800 relative overflow-hidden">
      
      {/* ================= ANIMASI LAYAR BELAKANG SIBER ================= */}
      {/* Efek Garis Matriks Cyber (Glow Grid Background) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none"></div>
      
      {/* Ambient Pulsing Light Hijau Toska */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[130px] pointer-events-none animate-pulse"></div>
      {/* =================================================================== */}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Work & <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Organizational Experience</span>
          </h2>
          <div className="w-16 h-1 bg-emerald-500 mx-auto mt-4 rounded-full animate-pulse"></div>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, idx) => {
            const isHovered = hoveredIndex === idx;
            return (
              <div 
                key={idx} 
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`bg-slate-900 border ${
                  isHovered 
                    ? 'border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.12)] -translate-y-1.5' 
                    : 'border-slate-800'
                } rounded-xl p-6 md:p-8 transition-all duration-300 ease-out group flex flex-col justify-between relative`}
              >
                {/* Garis Kilatan Loading Atas Card saat Hover */}
                <div className={`absolute top-0 left-0 h-[2px] bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-500 ${
                  isHovered ? 'w-full' : 'w-0'
                }`}></div>

                <div>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                    <div>
                      <span className={`inline-block px-2.5 py-0.5 text-xs font-semibold rounded-md mb-2 transition-all duration-300 ${
                        isHovered 
                          ? 'text-slate-950 bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.4)]' 
                          : exp.type === 'work' ? 'bg-cyan-500/10 text-cyan-400' : 'bg-purple-500/10 text-purple-400'
                      }`}>
                        {exp.type === 'work' ? 'Professional Experience' : 'Organizational Role'}
                      </span>
                      <h3 className={`text-2xl font-bold transition-colors duration-300 ${isHovered ? 'text-emerald-400' : 'text-white'}`}>
                        {exp.role}
                      </h3>
                      <p className="text-slate-400 font-medium">{exp.company}</p>
                    </div>
                    <div className={`text-xs px-3 py-1.5 rounded-md border transition-all duration-300 self-start md:self-auto ${
                      isHovered ? 'bg-slate-950 border-emerald-500/30 text-emerald-400' : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}>
                      {exp.period}
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed mb-6">{exp.desc}</p>

                  {/* Stack Used badges */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {exp.tags.map((tag, tIdx) => (
                      <span 
                        key={tIdx} 
                        className={`bg-slate-950 border px-3 py-1 rounded-md text-xs transition-all duration-300 ${
                          isHovered ? 'border-emerald-500/20 text-emerald-300' : 'border-slate-800 text-slate-400'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* SECTION DOKUMENTASI FOTO */}
                  <div className="mb-8">
                    {/* Grid Responsif Otomatis */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                      {exp.photos?.map((src, pIdx) => (
                        <div 
                          key={pIdx} 
                          className={`relative aspect-video sm:aspect-square rounded-lg overflow-hidden border bg-slate-950 group/photo transition-all duration-300 ${
                            isHovered ? 'border-emerald-500/30 shadow-md' : 'border-slate-800'
                          }`}
                        >
                          <img 
                            src={src} 
                            alt={`Dokumentasi ${exp.role} - ${pIdx + 1}`} 
                            className="w-full h-full object-cover transition-transform duration-300 group-hover/photo:scale-110"
                            onError={(e) => {
                              e.currentTarget.src = "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=320";
                            }}
                          />
                          <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/photo:opacity-100 transition-opacity flex items-end p-2 pointer-events-none">
                            <span className="text-[10px] text-white font-medium bg-slate-900/80 px-2 py-0.5 rounded backdrop-blur-sm">
                              Preview {pIdx + 1}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Berkas & Dokumentasi Section */}
                <div className={`border rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-300 ${
                  isHovered ? 'bg-slate-950/80 border-emerald-500/30' : 'bg-slate-950 border-slate-800/60'
                }`}>
                  <div className="flex items-center gap-3">
                    <span className={`text-xl transition-transform duration-300 ${isHovered ? 'scale-125' : ''}`}>📁</span>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Documentation & Certificate</p>
                      <p className="text-sm text-slate-300 font-medium">{exp.docName}</p>
                    </div>
                  </div>
                  <a 
                    href={exp.certLink} 
                    className={`text-xs font-bold border px-4 py-2 rounded-lg transition-all duration-300 text-center ${
                      isHovered 
                        ? 'text-slate-950 bg-emerald-400 border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.3)]' 
                        : 'text-emerald-400 bg-emerald-500/5 border-emerald-500/20 hover:bg-emerald-500/10'
                    }`}
                  >
                    File Access &rarr;
                  </a>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;