"use client";

import React, { useState } from 'react';

const Hero = () => {
  const [isProfileHovered, setIsProfileHovered] = useState(false);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-slate-950 pt-24 pb-16 relative overflow-hidden">
      
      {/* ================= ANIMASI LAYAR BELAKANG SIBER ================= */}
      {/* Efek Garis Matriks Cyber (Glow Grid Background) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none"></div>

      {/* Efek Cahaya Latar Belakang (Aesthetic Radial Glow) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[110px] pointer-events-none animate-pulse [animation-delay:2s]"></div>
      {/* =================================================================== */}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 items-center justify-between">
          
          {/* KOLOM KIRI: TEKS, CTA & SOSIAL MEDIA */}
          <div className="w-full lg:w-3/5 text-left order-2 lg:order-1 flex flex-col items-start">
            
            {/* Badge Status */}
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-6 animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"></span>
              Open to Opportunities
            </span>

            {/* Nama & Gelar */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-4 leading-tight">
              Hi, I'm <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">Veda Ardelia</span>
            </h1>
            
            <p className="text-xl md:text-2xl font-bold text-slate-300 mb-6 tracking-wide">
              Information Systems Graduate
            </p>

            {/* Deskripsi Singkat */}
            <p className="text-base md:text-lg text-slate-400 max-w-xl mb-10 leading-relaxed">
              I transform data into meaningful insights and build digital solutions that solve real-world business challenges. Passionate about <span className="text-cyan-400 font-medium">Data Analytics</span>, <span className="text-emerald-400 font-medium">Full Stack Development</span>, and leveraging <span className="text-purple-400 font-medium">Generative AI</span> to create impactful and user-centered applications.
            </p>

            {/* Tombol Aksi & Kontainer Media Sosial Sejajar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <a 
                href="#contact" 
                className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 font-bold rounded-xl shadow-lg hover:shadow-cyan-500/20 transition-all transform hover:-translate-y-1 text-center"
              >
                Let's Connect
              </a>

              {/* Kontainer Media Sosial Berwarna Interaktif */}
              <div className="flex items-center justify-center gap-5 bg-slate-900/60 border border-slate-800/80 px-6 py-3 rounded-xl backdrop-blur-sm shadow-xl">
                {/* 1. INSTAGRAM */}
                <a 
                  href="https://instagram.com/ardeliavd_" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-slate-400 hover:text-pink-500 transition-all transform hover:scale-125 duration-200" 
                  title="Instagram"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204 0.013-3.583.07-4.849 0.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                </a>

                {/* 2. EMAIL */}
                <a 
                  href="mailto:vedaardelia8@gmail.com" 
                  className="text-slate-400 hover:text-amber-400 transition-all transform hover:scale-125 duration-200" 
                  title="Email"
                >
                  <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </a>

                {/* 3. GITHUB */}
                <a 
                  href="https://github.com/vedaardelia" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-slate-400 hover:text-white transition-all transform hover:scale-125 duration-200" 
                  title="GitHub"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.646.64.699 1.026 1.592 1.026 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                  </svg>
                </a>

                {/* 4. LINKEDIN */}
                <a 
                  href="https://linkedin.com/in/vedaardelia" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-slate-400 hover:text-cyan-400 transition-all transform hover:scale-125 duration-200" 
                  title="LinkedIn"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
              </div>
            </div>

          </div>

          {/* KOLOM KANAN: FRAME FOTO PROFIL FLOATING PREMIUM */}
          <div className="w-full lg:w-2/5 flex justify-center order-1 lg:order-2">
            <div 
              onMouseEnter={() => setIsProfileHovered(true)}
              onMouseLeave={() => setIsProfileHovered(false)}
              className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 animate-bounce [animation-duration:6s] transition-all duration-500 ease-out"
            >
              {/* Lapisan Aura Gradien Berpendar di Belakang Frame */}
              <div className={`absolute -inset-2 bg-gradient-to-r from-cyan-500 via-purple-500 to-emerald-500 rounded-3xl blur-xl transition-opacity duration-700 ${
                isProfileHovered ? 'opacity-50 scale-105' : 'opacity-25'
              }`}></div>
              
              {/* Frame Glassmorphic */}
              <div className={`w-full h-full bg-slate-900/80 backdrop-blur-xl p-4 rounded-3xl border transition-all duration-500 ${
                isProfileHovered ? 'border-cyan-500/40' : 'border-slate-800'
              } shadow-2xl flex items-center justify-center`}>
                <div className="w-full h-full bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 relative group">
                  <img 
                    src="/images/about.jpeg" 
                    alt="Foto Profil Veda Ardelia" 
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      isProfileHovered ? 'scale-110 rotate-1' : 'scale-100'
                    }`}
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400";
                    }}
                  />
                  {/* Overlay gradien teknologi tipis di atas gambar */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent"></div>
                </div>
              </div>

              {/* Dekonstruksi Geometris Siber Kecil yang Mengambang Bebas */}
              <div className="absolute -top-3 -left-3 w-6 h-6 border-l-2 border-t-2 border-cyan-400 animate-pulse"></div>
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-r-2 border-b-2 border-emerald-400 animate-pulse"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;