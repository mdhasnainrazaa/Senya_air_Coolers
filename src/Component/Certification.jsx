import React from 'react';
import { Award, ShieldCheck, BadgeCheck, FileCheck } from 'lucide-react';

const Certifications = () => {
  const certs = [
    {
      title: "Certification Standards",
      desc: "Recognized globally for maintaining elite industrial cooling benchmarks.",
      icon: <Award size={40} className="text-slate-800" />,
    },
    {
      title: "Safety Standards",
      desc: "Every unit undergoes rigorous electrical and operational safety testing.",
      icon: <ShieldCheck size={40} className="text-slate-800" />,
    },
    {
      title: "Certifications & Statistics",
      desc: "Data-driven results ensuring 99.9% uptime for industrial environments.",
      icon: <BadgeCheck size={40} className="text-slate-800" />,
    },
    {
      title: "Safety Standards",
      desc: "Our products adhere to international environmental and safety codes.",
      icon: <FileCheck size={40} className="text-slate-800" />,
    },
  ];

  return (
    <section className="bg-slate-50 py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {certs.map((item, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center text-center border border-slate-100"
            >
              <div className="mb-4 opacity-80 group-hover:opacity-100 transition-opacity">
                {item.icon}
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2 leading-tight">
                {item.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;