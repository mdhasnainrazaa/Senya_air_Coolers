import React from 'react';
import { Zap, Volume1, Wind, Clock } from 'lucide-react';

const WhyChooseCoolBreeze = () => {
  const features = [
    {
      id: 1,
      icon: Zap,
      title: "Energy Efficient",
      description: "Save on electricity costs with our eco-friendly cooling technology"
    },
    {
      id: 2,
      icon: Volume1,
      title: "Low Noise",
      description: "Whisper-quiet operation for peaceful environments"
    },
    {
      id: 3,
      icon: Wind,
      title: "Easy Portability",
      description: "Lightweight design with wheels for effortless movement"
    },
    {
      id: 4,
      icon: Clock,
      title: "Long-Lasting Cooling",
      description: "Extended cooling performance that lasts all day"
    }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 py-8 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-10">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            Why Choose SENYA AIR COOLERS?
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.id}
                className="group flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2"
              >
                <div className="mb-4 relative">
                  <div className="absolute inset-0 bg-blue-400/30 rounded-full blur-xl scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-white rounded-full shadow-lg group-hover:shadow-2xl transition-all duration-300 flex items-center justify-center border-2 border-blue-100 group-hover:border-blue-300">
                    <Icon className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-blue-600 group-hover:text-blue-700 transition-colors duration-300" strokeWidth={1.5} />
                  </div>
                </div>

                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-2 px-2">
                  {feature.title}
                </h3>

                <p className="hidden sm:block text-sm text-gray-600 max-w-xs px-4 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="sm:hidden mt-6 space-y-3">
          {features.map((feature) => (
            <div
              key={`mobile-${feature.id}`}
              className="bg-white/70 backdrop-blur-sm rounded-xl p-4 shadow-md border border-blue-100"
            >
              <h4 className="font-semibold text-gray-900 mb-1.5">{feature.title}</h4>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 sm:mt-14 flex justify-center">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <div className="w-16 sm:w-20 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500"></div>
            <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseCoolBreeze;