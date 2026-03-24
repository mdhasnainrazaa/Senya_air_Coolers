import React from 'react';
import { Wind, Zap, Cpu, Volume2, Droplets, Ruler, Tag, Fan, Circle } from 'lucide-react';

const CoolerGrid = () => {
  const products = [
    {
      id: 1,
      name: "Rox 30\" (Tent Cooler)",
      image: "/coolers/tent_30.png",
      detailsLink: "/products/tent-cooler-30",
      features: ["Commercial Series", "Honeycomb Pad", "AL Commercial Motor", "3-Leaf Plastic Blade"],
      specs: [
        { icon: <Droplets size={18} />, label: "150 LTR Apx" },
        { icon: <Tag size={18} />, label: "₹ 13,087" },
        { icon: <Ruler size={18} />, label: "47 x 26 x 66" },
        { icon: <Circle size={18} />, label: "Fitted Wheels" },
      ]
    },
    {
      id: 2,
      name: "MARS 26\"",
      image: "/coolers/mars_26.png",
      detailsLink: "/products/mars-26",
      features: ["Commercial Series", "Honeycomb Pad", "AL Commercial Motor", "AL Clemetizer Blade"],
      specs: [
        { icon: <Droplets size={18} />, label: "125 LTR Apx" },
        { icon: <Tag size={18} />, label: "₹ 9,802" },
        { icon: <Ruler size={18} />, label: "40 x 21 x 60" },
        { icon: <Circle size={18} />, label: "Fitted Wheels" },
      ]
    },
    {
      id: 3,
      name: "SINDOOR 26\"",
      image: "/coolers/sindoor_26.png",
      detailsLink: "/products/sindoor-26",
      features: ["Commercial Series", "Honeycomb Pad", "AL Commercial Motor", "Plastic Clemetize Blade"],
      specs: [
        { icon: <Droplets size={18} />, label: "125 LTR Apx" },
        { icon: <Tag size={18} />, label: "₹ 10,136" },
        { icon: <Ruler size={18} />, label: "40 x 21 x 60" },
        { icon: <Circle size={18} />, label: "Fitted Wheels" },
      ]
    },
    {
      id: 4,
      name: "MARS DELUXE 26\"",
      image: "/coolers/mars_deluxe_26.png",
      detailsLink: "/products/mars-deluxe-26",
      features: ["Commercial Series", "Honeycomb Pad", "AL Commercial Motor", "AL Clemetizer Blade"],
      specs: [
        { icon: <Droplets size={18} />, label: "125 LTR Apx" },
        { icon: <Tag size={18} />, label: "₹ 10,582" },
        { icon: <Ruler size={18} />, label: "40 x 21 x 60" },
        { icon: <Circle size={18} />, label: "Fitted Wheels" },
      ]
    },
    {
      id: 5,
      name: "DHURANDHAR 22\"",
      image: "/coolers/dhurandhar_22.png",
      detailsLink: "/products/dhurandhar-22",
      features: ["Commercial Series", "Honeycomb Pad", "AL Commercial Motor", "Metal Clemetize Blade"],
      specs: [
        { icon: <Droplets size={18} />, label: "120 LTR Apx" },
        { icon: <Tag size={18} />, label: "₹ 6,984" },
        { icon: <Ruler size={18} />, label: "32 x 25 x 56" },
        { icon: <Circle size={18} />, label: "Fitted Wheels" },
      ]
    },
    {
      id: 6,
      name: "RANGER",
      image: "/coolers/aerochill_5000.png",
      detailsLink: "/products/aerochill-5000",
      features: ["Ranger Series", "Honeycomb Pad", "AL EX Motor", "EX Blade"],
      specs: [
        { icon: <Droplets size={18} />, label: "110 LTR Apx" },
        { icon: <Tag size={18} />, label: "₹ 5,727" },
        { icon: <Ruler size={18} />, label: "33 x 22 x 60" },
        { icon: <Circle size={18} />, label: "Fitted Wheels" },
      ]
    }
  ];

  const displayProducts = products;

  const handleDetailsClick = (link) => {
    // Navigate to the details page
    window.location.assign(link);
    // If you're using React Router, use: navigate(link);
  };

  return (
    <section id="products" className="bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">
          Our Precision Coolers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayProducts.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-blue-100 shadow-sm p-5 flex flex-col sm:flex-row items-center sm:items-start gap-5 hover:shadow-md transition-shadow duration-300"
            >
              {/* Image Section */}
              <div className="w-full sm:w-48 h-64 sm:h-48 flex-shrink-0 bg-slate-900 rounded-xl overflow-hidden flex items-center justify-center border border-slate-700">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content Section */}
              <div className="flex-grow">
                <h3 className="text-lg font-bold text-slate-900 mb-2">{product.name}</h3>

                <ul className="space-y-1 mb-3">
                  {product.features.map((feature, i) => (
                    <li key={i} className="text-sm text-slate-600 flex items-center">
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 gap-y-2 gap-x-2 mb-4">
                  {product.specs.map((spec, i) => (
                    <div key={i} className="flex items-center gap-2 text-slate-500">
                      <span className="text-blue-500">{spec.icon}</span>
                      <span className="text-xs font-medium">{spec.label}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => handleDetailsClick(product.detailsLink)}
                  className="w-full sm:w-auto px-6 py-2 bg-slate-800 text-white text-sm font-semibold rounded-full hover:bg-blue-600 transition-colors duration-300 cursor-pointer"
                >
                  Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoolerGrid;