import React from 'react';
import { ArrowRight, Wind, Zap, Award } from 'lucide-react';

const CoolingHero = () => {
  const features = [
    { icon: Zap, label: "Energy Efficient", color: "text-blue-600" },
    { icon: Wind, label: "High Performance", color: "text-cyan-600" },
    { icon: Award, label: "Industry Leaders", color: "text-indigo-600" }
  ];

  const stats = [
    { value: "25+", label: "Years", color: "text-blue-600" },
    { value: "500+", label: "Projects", color: "text-cyan-600" },
    { value: "98%", label: "Satisfied", color: "text-indigo-600" }
  ];

  const trustedLogos = [
    { name: "TMC", src: "/logos/tmc.png" },
    { name: "TATA Projects", src: "/logos/tata.png" },
    { name: "HERO MOTORS", src: "/logos/hero.png" },
    { name: "Shapoorji Pallonji", src: "/logos/sp.png" },
    { name: "MOTHER DAIRY", src: "/logos/mother_dairy.png" },
    { name: "HSCC", src: "/logos/hscc.png" },
    { name: "SWADESHI", src: "/logos/swadeshi.png" },
    { name: "HAWELIA GROUP", src: "/logos/hawelia.png" }
  ];

  return (
    <div className="relative bg-gradient-to-br from-slate-100 via-blue-50 to-cyan-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="grid lg:grid-cols-2 gap-6 items-center">

          {/* Content */}
          <div className="order-2 lg:order-1 space-y-4">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
              SENYA AIR COOLERS
            </h1>
            <p className="text-sm sm:text-base text-gray-700 font-medium">
              COOLERTECH MANUFACTURING: LEADERS IN INDUSTRIAL & COMMERCIAL COOLERS.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                className="group inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-full transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <span className="text-sm">Explore Products</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => window.location.assign('/contact')}
                className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-blue-600 font-semibold px-5 py-2.5 rounded-full transition-all shadow-md hover:shadow-lg border-2 border-blue-600"
              >
                <span className="text-sm">Contact Us</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {features.map(({ icon: Icon, label, color }) => {
                // eslint-disable-next-line no-unused-vars
                const Tag = Icon;
                return (
                  <div key={label} className="flex items-center gap-1.5 bg-white/80 px-3 py-1.5 rounded-full shadow-sm border border-blue-100">
                    <Tag className={`w-4 h-4 ${color}`} />
                    <span className="text-xs font-medium text-gray-700">{label}</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2">
            <div className="relative bg-gradient-to-br from-white/50 to-blue-50/50 backdrop-blur-md rounded-2xl p-4 sm:p-6 shadow-xl border border-white/20">
              <div className="relative aspect-video">
                <img src="https://images.unsplash.com/photo-1635514569146-9a9607ecf303?w=800&h=600&fit=crop" alt="Cooling unit" className="w-full h-full object-contain" />
                <div className="absolute top-2 right-2 bg-blue-600 text-white px-3 py-1 rounded-full shadow-lg text-xs font-bold">
                  Premium
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {stats.map(({ value, label, color }) => (
                  <div key={label} className="bg-white/70 rounded-lg p-2 text-center shadow-sm">
                    <div className={`text-lg font-bold ${color}`}>{value}</div>
                    <div className="text-xs text-gray-600">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-8 overflow-hidden w-full relative">
          <style>{`
            @keyframes scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-scroll {
              animation: scroll 20s linear infinite;
              display: flex;
              width: max-content;
            }
            .animate-scroll:hover {
              animation-play-state: paused;
            }
          `}</style>

          <p className="text-center text-xs text-gray-500 uppercase tracking-wider font-semibold mb-6">
            Trusted by Industry Leaders
          </p>

          <div className="flex animate-scroll items-center gap-6 py-2">
            {[...trustedLogos, ...trustedLogos, ...trustedLogos].map((logo, idx) => (
              <div key={idx} className="h-16 w-36 bg-white/70 rounded-xl flex items-center justify-center shadow-sm border border-gray-100 shrink-0 p-3 opacity-90 hover:opacity-100 transition-opacity">
                <img src={logo.src} alt={logo.name} className="h-full w-full object-contain transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoolingHero;