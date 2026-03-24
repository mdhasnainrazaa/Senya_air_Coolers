import React from 'react';
import { Settings, Users, Award, TrendingUp } from 'lucide-react';

const ManufacturingExcellence = () => {
  const images = [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop",
      alt: "Manufacturing facility overview",
      span: "col-span-1"
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&h=600&fit=crop",
      alt: "CNC machine operation",
      span: "col-span-1"
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop",
      alt: "Worker operating machinery",
      span: "col-span-1"
    },
    {
      id: 4,
      url: "https://images.unsplash.com/photo-1581092335397-9583eb92d232?w=800&h=600&fit=crop",
      alt: "Quality control inspection",
      span: "col-span-1"
    },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-50 via-gray-50 to-blue-50 py-5 sm:py-6 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-5 sm:mb-6">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
            Manufacturing Excellence
          </h1>
          <p className="text-sm text-gray-600 max-w-2xl mx-auto">
            Processes monitoring, deadlines and robust manufacturing standards.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {images.map((image) => (
            <div
              key={image.id}
              className="relative overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-all duration-300 group aspect-square"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ManufacturingExcellence;