import React from 'react';
import { Fan, Layers, Activity, ShieldCheck } from 'lucide-react';

const ScienceOfCool = () => {
  const features = [
    {
      title: "Adaptive Fan Design",
      description: "Smart airflow engineering ensures maximum efficiency and reduced noise levels.",
      icon: <Fan className="text-blue-500" size={22} />,
    },
    {
      title: "Optimized Evaporative Pads",
      description: "High-grade honeycomb pads designed for superior water retention and cooling.",
      icon: <Layers className="text-blue-500" size={22} />,
    },
    {
      title: "Variable Frequency Drive",
      description: "Advanced VFD technology adjusts motor speed to save up to 40% more energy.",
      icon: <Activity className="text-blue-500" size={22} />,
    },
  ];

  return (
    <section className="bg-blue-50 py-8 px-4 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">
            The Science of Cool
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm">
            Unique technology and specialized components work together to provide premium industrial and home cooling solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col items-center space-y-5">
            <div className="relative flex items-center justify-center gap-2">
              <div className="w-28 h-28 md:w-36 md:h-36 bg-white rounded-xl shadow-lg flex items-center justify-center border-2 border-blue-100">
                <Fan size={50} className="text-slate-400 animate-spin-slow" />
              </div>
              <div className="hidden sm:flex flex-col gap-1 text-blue-300 text-lg">
                <span>→</span><span>→</span><span>→</span>
              </div>
              <div className="w-20 h-28 md:w-28 md:h-36 bg-gradient-to-b from-blue-300 via-orange-200 to-blue-400 rounded-lg shadow-md border border-white"></div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-500 max-w-sm">
              <h4 className="font-bold text-slate-800 mb-1.5 flex items-center gap-2 text-sm">
                <ShieldCheck size={16} className="text-blue-600" /> Unique Technology
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Our patented air-flow design reduces turbulence, allowing for more consistent air delivery across large industrial floors.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            {features.map((item, index) => (
              <div key={index} className="flex items-start gap-3 group">
                <div className="p-2 bg-white rounded-full shadow-sm group-hover:shadow-md transition-shadow">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-800 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-snug">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScienceOfCool;