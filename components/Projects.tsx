"use client";

import React, { useState } from 'react';

const Projects = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  // State untuk mengontrol Modal Slider Dinamis
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeSlideset, setActiveSlideset] = useState<{ title: string; category: string; paths: string[]; githubUrl?: string }>({
    title: "",
    category: "",
    paths: [],
    githubUrl: ""
  });

  // 1. Array 14 slide untuk Proyek Video Game
  const totalVideoGameSlides = 14;
  const videoGameSlides = Array.from({ length: totalVideoGameSlides }, (_, i) => `/images/videogameproject/slide${i + 1}.jpg`);

  // 2. Array slide untuk Proyek Thesis (Roblox)
  const totalThesisSlides = 13; 
  const thesisSlides = Array.from({ length: totalThesisSlides }, (_, i) => `/images/thesisproject/slide${i + 1}.png`);

  // 3. Array slide untuk Screenshots Tampilan Web Proyek SPK (Contoh: 5 Gambar)
  const totalSpkSlides = 6; 
  const spkSlides = Array.from({ length: totalSpkSlides }, (_, i) => `/images/spkproject/slide${i + 1}.png`);

  // 4. Array slide untuk Screenshots Tampilan intern prooject
  const totalInternSlides = 4; 
  const internSlides = Array.from({ length: totalInternSlides }, (_, i) => `/images/internproject/slide${i + 1}.png`);

  // 5. Array slide untuk Screenshots Tampilan dwo prooject
  const totalDwoSlides = 8; 
  const dwoSlides = Array.from({ length: totalDwoSlides }, (_, i) => `/images/dwoproject/slide${i + 1}.png`);

  // 6. Array slide untuk Screenshots Tampilan ujikom prooject
  const totalUjikomSlides = 9; 
  const ujikomSlides = Array.from({ length: totalUjikomSlides }, (_, i) => `/images/ujikomproject/slide${i + 1}.png`);

  const projects = [
    {
      title: "Acceptance of Avatar as Virtual Identity in the Roblox Metaverse",
      category: "Thesis Project",
      desc: "Conducted quantitative research to investigate the factors influencing users' intention to adopt Roblox avatars in the metaverse. Developed an extended UTAUT2 model and applied PLS-SEM to evaluate relationships between constructs and identify key determinants affecting user acceptance.",
      tech: ["Quantitative Research", "Data Cleaning", "Statistical Analysis", "PLS-SEM", "Hypothesis Testing"],
      sliderData: {
        title: "Thesis Presentation: Avatar Acceptance Factors on Roblox Metaverse",
        category: "Thesis Defense",
        paths: thesisSlides
      }
    },
    {
      title: "Decision Support System Recommendation Learning Platform",
      category: "Decision Support System",
      desc: "Developed a web-based decision support system to recommend the most suitable online learning platform based on various evaluation criteria. Apply the SAW and AHP methods to help users select a learning platform effectively, while providing an intuitive and responsive user interface.",
      tech: ["Decision Support System", "PHP", "JavaScript", "SQL", "HTML", "CSS", "CodeIgniter", "jQuery", "Algorithm SPK"],
      sliderData: {
        title: "Decision Support System Platform - Web Interface Preview",
        category: "Decision Support System",
        paths: spkSlides,
        githubUrl: "https://github.com/vedaardelia/spk" // Menyertakan link GitHub ke dalam modal
      }
    },
    {
      title: "Data Warehouse & AdventureWorks Dashboard",
      category: "Data Engineering Project",
      desc: "Designed and implemented a data warehouse using the AdventureWorks dataset to support business intelligence and analytical reporting. Developed dimensional models, fact and dimension tables, and performed ETL processes to ensure data consistency and efficient analysis.",
      tech: ["Data Warehousing", "ETL Process", "Data Modeling", "Star Schema Design", "Data Cleaning", "SQL", "Data Visualization", "Business Intelligence"],
      sliderData: {
        title: "Data Warehouse & AdventureWorks Dashboard - Web Interface Preview",
        category: "Data Engineering Project",
        paths: dwoSlides
      }
    },
    {
      title: "Employee Credit Unit Form System & Employee Proposal Service",
      category: "Intern Project",
      desc: "A web-based Employee Proposal Management Information System to streamline the submission and administration of personnel proposals within a government institution. The application features role-based authentication for administrators, work units, and employees, enabling secure CRUD operations for employee proposal data, document management, and approval workflows.",
      tech: ["PHP", "JavaScript", "SQL", "HTML", "CSS", "CodeIgniter", "jQuery", "DataTables"],
      sliderData: {
        title: "Employee Credit Unit Form System - Web Interface Preview",
        category: "Intern Project",
        paths: internSlides,
        githubUrl: "https://github.com/vedaardelia/naker_layanan" // Menyertakan link GitHub ke dalam modal
      }
    },
    {
      title: "Medical Mart E-Commerce Platform",
      category: "Competency Assessment Project",
      desc: "A web-based marketplace application to provide a seamless online shopping experience for healthcare products. The platform enables users to browse product catalogs, manage shopping carts, place orders, and monitor purchase history through an intuitive web interface. The application includes a secure authentication system with role-based access for customers and administrators.",
      tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
      sliderData: {
        title: "Medical Mart E-Commerce Platform - Web Interface Preview",
        category: "Competency Assessment Project",
        paths: ujikomSlides,
        githubUrl: "https://github.com/vedaardelia/project_ujikom1"
      }
    },
    {
      title: "Video Game Sales Analysis in 2016 Using the Exploratory Data Analysis (EDA) Method",
      category: "Data Analytics Project",
      desc: "Conducted exploratory data analysis on global sports video game sales data from 2016 to identify market trends, sales distributions, and key business insights. Performed data cleaning, statistical analysis, and visualization to support data-driven decision-making.",
      tech: ["Python", "Pandas", "Matplotlib", "Seaborn", "Jupyter Notebook"],
      sliderData: {
        title: "Video Game Sales Sports 2016 Case Study",
        category: "Exploratory Data Analysis",
        paths: videoGameSlides
      }
    },
    {
      title: "Techion - Premium Online Course Platform",
      category: "E-Commerce & Web Project",
      desc: "A premium web-based e-learning platform using native PHP, featuring a secure premium checkout flow and transactional system. Developed course access authorization tied to successful invoice validations, implemented automated payment status checks, and built structured dashboards for handling financial reports and student course provisioning.",
      tech: ["PHP", "MySQL", "Payment Integration", "JavaScript", "HTML", "CSS", "Bootstrap"],
      link: "https://github.com/vedaardelia/online-course-web",
      sliderData: null
    },
    {
      title: "Bakery Sales Website \"Sonya Bakery\"",
      category: "E-Commerce Project",
      desc: "A web-based sales information system for Sonya Bakery to streamline product management, customer orders, and transaction processing. Designed a responsive interface and integrated database functionalities to improve operational efficiency and enhance the customer experience.",
      tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
      link: "#",
      sliderData: null
    }
  ];

  // Fungsi navigasi slide modal dinamis
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % activeSlideset.paths.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + activeSlideset.paths.length) % activeSlideset.paths.length);

  return (
    <section id="projects" className="py-24 bg-slate-900 border-t border-slate-800 relative overflow-hidden">
      
      {/* ================= ANIMASI UTENSIL TEKNOLOGI BACKGROUND ================= */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40 pointer-events-none"></div>
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none animate-pulse [animation-delay:2s]"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            My Featured <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-cyan-500 mx-auto mt-4 rounded-full animate-pulse"></div>
        </div>

        {/* Grid Card Proyek */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj, idx) => {
            const isHovered = hoveredIndex === idx;
            return (
              <div 
                key={idx} 
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`relative bg-slate-950 border ${
                  isHovered ? 'border-cyan-500/60 shadow-[0_0_25px_rgba(34,211,238,0.15)] -translate-y-2' : 'border-slate-800'
                } rounded-xl overflow-hidden transition-all duration-300 ease-out group flex flex-col justify-between`}
              >
                <div className={`absolute top-0 left-0 h-[2px] bg-gradient-to-r from-cyan-400 via-purple-500 to-emerald-400 transition-all duration-500 ${
                  isHovered ? 'w-full' : 'w-0'
                }`}></div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-md transition-all duration-300 ${
                      isHovered ? 'text-slate-950 bg-cyan-400' : 'text-cyan-400 bg-cyan-500/10'
                    }`}>
                      {proj.category}
                    </span>
                    <span className={`transition-all duration-300 text-lg ${
                      isHovered ? 'text-cyan-400 scale-125 rotate-6' : 'text-slate-600'
                    }`}>
                      {proj.category.includes("Data") || proj.category.includes("Thesis") ? "📊" : "💻"}
                    </span>
                  </div>

                  <h3 className={`text-base font-bold mb-3 line-clamp-2 transition-colors duration-300 ${
                    isHovered ? 'text-cyan-400' : 'text-white'
                  }`}>
                    {proj.title}
                  </h3>
                  
                  <p className="text-slate-400 text-xs leading-relaxed mb-4">
                    {proj.desc}
                  </p>
                </div>

                <div className="p-6 pt-0 mt-auto">
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {proj.tech.map((t, tIdx) => (
                      <span 
                        key={tIdx} 
                        className={`text-[10px] font-medium border px-2.5 py-0.5 rounded transition-all duration-300 ${
                          isHovered ? 'bg-slate-900 border-cyan-500/30 text-cyan-300' : 'bg-slate-900 border-slate-800/60 text-slate-300'
                        }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  
                  <div className="border-t border-slate-900 pt-4 flex items-center justify-between">
                    {proj.sliderData ? (
                      <button
                        onClick={() => {
                          setCurrentSlide(0);
                          setActiveSlideset(proj.sliderData);
                          setIsModalOpen(true);
                        }}
                        className={`inline-flex items-center text-xs font-bold transition-all duration-300 ${
                          isHovered ? 'text-cyan-400 gap-2' : 'text-slate-300 gap-1'
                        }`}
                      >
                        View Documentation
                        <span className={`transition-transform duration-300 ${isHovered ? 'translate-x-1.5' : ''}`}>
                          &rarr;
                        </span>
                      </button>
                    ) : (
                      <a 
                        href={proj.link} 
                        className={`inline-flex items-center text-xs font-bold transition-all duration-300 ${
                          isHovered ? 'text-cyan-400 gap-2' : 'text-slate-300 gap-1'
                        }`}
                      >
                        View Documentation
                        <span className={`transition-transform duration-300 ${isHovered ? 'translate-x-1.5' : ''}`}>
                          &rarr;
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= INTERAKTIF REUSABLE MODAL SLIDER BOX ================= */}
      {isModalOpen && activeSlideset.paths.length > 0 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4 transition-all duration-300">
          <div className="relative bg-slate-900/90 border border-slate-800/80 rounded-2xl w-full max-w-2xl md:max-w-3xl p-5 shadow-2xl flex flex-col items-center backdrop-blur-xl animate-in fade-in zoom-in-95 duration-200">
            
            {/* Header Modal Dinamis */}
            <div className="w-full flex items-center justify-between border-b border-slate-800/60 pb-3 mb-4">
              <div className="text-left pr-4 truncate">
                <span className="text-[9px] uppercase font-extrabold tracking-widest text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-md">
                  {activeSlideset.category}
                </span>
                <h4 className="text-xs font-bold text-slate-200 mt-1 truncate">
                  {activeSlideset.title}
                </h4>
              </div>
              
              <div className="flex items-center gap-2 flex-shrink-0">
                {/* Tombol Tautan GitHub Eksternal - Hanya muncul jika ada data `githubUrl` */}
                {activeSlideset.githubUrl && (
                  <a 
                    href={activeSlideset.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs bg-slate-950 border border-slate-800/80 px-3 py-1 rounded-lg font-semibold text-emerald-400 hover:text-emerald-300 hover:border-emerald-500/30 transition-all flex items-center gap-1 shadow-inner active:scale-95"
                  >
                    💻 View GitHub Repo
                  </a>
                )}
                
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="text-slate-400 hover:text-cyan-400 bg-slate-950 border border-slate-800/80 px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200 hover:border-cyan-500/30 flex items-center gap-1 shadow-inner active:scale-95"
                >
                  ✕ Close
                </button>
              </div>
            </div>

            {/* Area Gambar Slide */}
            <div className="relative w-full aspect-video bg-slate-950/60 rounded-xl border border-slate-800/50 overflow-hidden group/slider flex items-center justify-center shadow-inner">
              <img 
                src={activeSlideset.paths[currentSlide]} 
                alt={`Interface Preview ${currentSlide + 1}`} 
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.currentTarget.src = `https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&text=Screenshot+${currentSlide + 1}`;
                }}
              />

              {/* Navigasi Kiri */}
              <button 
                onClick={prevSlide}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-slate-900/90 border border-slate-800 text-slate-300 w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover/slider:opacity-100 hover:bg-cyan-400 hover:text-slate-950 hover:border-cyan-400 transition-all shadow-xl active:scale-90"
              >
                &larr;
              </button>

              {/* Navigasi Kanan */}
              <button 
                onClick={nextSlide}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-slate-900/90 border border-slate-800 text-slate-300 w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover/slider:opacity-100 hover:bg-cyan-400 hover:text-slate-950 hover:border-cyan-400 transition-all shadow-xl active:scale-90"
              >
                &rarr;
              </button>
            </div>

            {/* Navigasi Indikator Bawah */}
            <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 mt-4 pt-3 border-t border-slate-800/40">
              <span className="text-[11px] font-medium text-slate-500">
                Image <span className="text-cyan-400 font-bold">{currentSlide + 1}</span> of {activeSlideset.paths.length}
              </span>
              
              <div className="flex flex-wrap gap-1 justify-center max-w-xs sm:max-w-none">
                {activeSlideset.paths.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    onClick={() => setCurrentSlide(dotIdx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      currentSlide === dotIdx 
                        ? 'w-5 bg-gradient-to-r from-cyan-400 to-purple-400 shadow-[0_0_8px_rgba(34,211,238,0.5)]' 
                        : 'w-1.5 bg-slate-800 hover:bg-slate-700'
                    }`}
                    aria-label={`Go to slide ${dotIdx + 1}`}
                  />
                ))}
              </div>
            </div>

          </div>
        </div>
      )}
      {/* =========================================================================== */}

    </section>
  );
};

export default Projects;