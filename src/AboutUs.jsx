import React from 'react';
import { Award, CheckCircle, Globe } from 'lucide-react';

const AboutUs = () => {


  const keyPoints = [
    "ISO 9001:2015 Certified Manufacturing",
    "Energy-efficient and eco-friendly solutions",
    "24/7 Technical support and maintenance",
    "Custom solutions for unique requirements"
  ];

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-blue-50 py-8 sm:py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-blue-600 font-semibold text-xs sm:text-sm mb-1 uppercase tracking-wider">Who We Are</p>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">SENYA AIR COOLERS</h1>
          <p className="text-sm sm:text-base text-gray-600">Leading the industry in precision-engineered cooling solutions for over two decades</p>
        </div>

        {/* Main Section */}
        <div className="grid lg:grid-cols-2 gap-6 mb-10">

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&h=800&fit=crop" alt="Manufacturing facility" className="w-full h-56 sm:h-64 lg:h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

              <div className="absolute bottom-4 left-4 bg-white rounded-xl p-3 shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-gray-900">25+</div>
                    <div className="text-xs text-gray-600">Years</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-4">
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              <b> SENYA ELECTROMECHNICAL PVT Ltd</b> is an Indian consumer electrical, electronics and mechanical equipment manufacturing and trading, an ISO 9001:2015 certified company based in Ghaziabad, Uttar Pradesh.
            </p>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              SENYA ELECTROMECHNICAL PVT Ltd was incorporated on 14 Jan 2021 under the Indian Company Act, 1913 as a Private Company Limited.  </p>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              From 2014, BKAIRCON, a proprietorship firm, started working in March 2014 in the field of Air Conditioning and Ventilation systems by well-experienced professionals. </p>

            {/* Key Points */}
            <div className="space-y-2 pt-2">
              {keyPoints.map((point, index) => (
                <div key={index} className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">{point}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => window.location.href = '/about'}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-full transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Learn More
            </button>
          </div>
        </div>





      </div>
    </div>
  );
};

export default AboutUs;