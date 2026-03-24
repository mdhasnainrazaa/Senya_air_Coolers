import React, { useState, useEffect } from 'react';
import { Briefcase, Calendar, IndianRupee, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';

const CaseStudies = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setVisibleCards(1);
      else if (window.innerWidth < 1024) setVisibleCards(2);
      else setVisibleCards(3);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const cases = [
    {
      id: 1,
      title: "ITPO Complex - Delhi",
      partner: "Shapoorji and Pallonji co. Pvt Ltd",
      description: "SITC of Air conditioning work in conventional Hall.",
      value: "2.85 Cr",
      timeline: "2021 to 2023",
      status: "95% Completed",
      image: "/projects/itpo_complex.png",
      special: true
    },
    {
      id: 2,
      title: "Homi Bhabha Cancer Hospital - Punjab",
      partner: "Shapoorji and Pallonji co. Pvt Ltd",
      description: "SITC of Air conditioning work in conventional Hall.",
      value: "1.85 Cr",
      timeline: "2021 to 2023",
      status: "95% Completed",
      image: "/projects/homi_bhabha.png"
    },
    {
      id: 3,
      title: "Mother Dairy Ice Cream Plant",
      partner: "Mother Dairy Fruit and Vegetable Pvt Ltd",
      description: "SITC of Air conditioning and ventilation work in Ice cream Plant and admin area.",
      value: "40 Lacs",
      timeline: "2021 to 2022",
      status: "100% Completed",
      image: "/projects/mother_dairy.png"
    },
    {
      id: 4,
      title: "AIIMS Manglagiri - AP",
      partner: "HSCC India Ltd",
      description: "Testing and commissioning work for 23 nos Operation Theatres.",
      value: "16 Lacs",
      timeline: "Oct 2023 to Dec 2023",
      status: "100% Completed",
      image: "/projects/aiims.png"
    }
  ];

  const nextSlide = () => {
    if (currentIndex < cases.length - visibleCards) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0); // Loop back
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      setCurrentIndex(cases.length - visibleCards); // Loop to end
    }
  };

  return (
    <section className="bg-[#f8fafc] py-24 px-4 sm:px-6 lg:px-8 scroll-mt-20 overflow-hidden" id="client">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 relative">
          <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-3 block">Our Impact</span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 leading-tight">
            Client Showcase & <br /> Case Studies
          </h2>
          <div className="h-1.5 w-24 bg-blue-600 rounded-full mx-auto"></div>
        </div>

        <div className="relative group">
          {/* Desktop Slider Buttons */}
          <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 -left-12 z-20">
            <button
              onClick={prevSlide}
              className="p-4 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all shadow-md hover:shadow-xl group/btn"
            >
              <ChevronLeft size={24} className="group-hover/btn:-translate-x-0.5 transition-transform" />
            </button>
          </div>

          <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 -right-12 z-20">
            <button
              onClick={nextSlide}
              className="p-4 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all shadow-md hover:shadow-xl group/btn"
            >
              <ChevronRight size={24} className="group-hover/btn:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Navigation Buttons */}
          <div className="flex lg:hidden items-center justify-center gap-4 mb-8">
            <button
              onClick={prevSlide}
              className="p-3 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextSlide}
              className="p-3 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-in-out gap-8"
              style={{
                transform: `translateX(-${currentIndex * (100 / visibleCards)}%)`,
              }}
            >
              {cases.map((project) => (
                <div
                  key={project.id}
                  className="flex-shrink-0"
                  style={{ width: `calc((100% - ${(visibleCards - 1) * 2}rem) / ${visibleCards})` }}
                >
                  <div className="group bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-200 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 h-full flex flex-col">
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      {project.special && (
                        <div className="absolute top-6 left-6 bg-blue-600 text-white text-[10px] font-black uppercase px-4 py-2 rounded-full shadow-lg z-10">
                          Major Project
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </div>

                    <div className="p-8 flex-grow flex flex-col">
                      <h3 className="text-2xl font-bold text-blue-900 mb-3 group-hover:text-blue-600 transition-colors">
                        {project.title}
                      </h3>

                      {project.partner && (
                        <p className="text-xs font-bold text-blue-600/60 uppercase tracking-widest mb-6 flex items-center gap-2">
                          <Briefcase size={14} className="text-blue-600" /> {project.partner}
                        </p>
                      )}

                      <p className="text-slate-600 text-sm leading-relaxed mb-8 flex-grow">
                        {project.description}
                      </p>

                      <div className="space-y-6 pt-6 border-t border-blue-50 mt-auto">
                        <div className="grid grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <p className="text-[11px] font-bold text-blue-600/60 uppercase tracking-wider flex items-center gap-1.5">
                              <IndianRupee size={12} className="text-blue-600" /> Order Value
                            </p>
                            <p className="text-base font-black text-blue-900">{project.value}</p>
                          </div>
                          <div className="space-y-2">
                            <p className="text-[11px] font-bold text-blue-600/60 uppercase tracking-wider flex items-center gap-1.5">
                              <Calendar size={12} className="text-blue-600" /> Timeline
                            </p>
                            <p className="text-base font-black text-blue-900">{project.timeline}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-50 text-blue-700 text-[12px] font-bold w-fit">
                          <CheckCircle size={14} /> {project.status}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center mt-12 gap-2">
            {Array.from({ length: cases.length - visibleCards + 1 }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${currentIndex === idx ? 'w-10 bg-blue-600' : 'w-2.5 bg-slate-300 hover:bg-slate-400'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
