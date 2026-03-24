import React, { useState } from 'react';
import { Heart, Scale, Download, Factory, Facebook, Linkedin, Share2, ZoomIn } from 'lucide-react';

const ProductDetailPage = () => {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* WhatsApp & Phone Floating Buttons */}
      <div className="fixed left-4 bottom-4 z-50 flex flex-col gap-2">
        <a 
          href="https://wa.me/" 
          className="w-12 h-12 bg-green-500 hover:bg-green-600 rounded-lg flex items-center justify-center text-white shadow-lg transition-all duration-300 hover:scale-110"
          aria-label="WhatsApp"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </a>
        <a 
          href="tel:" 
          className="w-12 h-12 bg-red-600 hover:bg-red-700 rounded-lg flex items-center justify-center text-white shadow-lg transition-all duration-300 hover:scale-110"
          aria-label="Call"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
          </svg>
        </a>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6 lg:py-12">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 p-4 md:p-8">
            {/* Product Image Section */}
            <div className="relative">
              <div className="relative bg-white rounded-lg p-4 md:p-8 flex items-center justify-center border border-gray-100">
                <img 
                  src="/api/placeholder/500/500" 
                  alt="Intex Torpedo HC 150 Commercial Air Cooler"
                  className="w-full h-auto max-w-md mx-auto object-contain"
                />
                <button 
                  className="absolute bottom-4 right-4 bg-white hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg shadow-md flex items-center gap-2 transition-all duration-300"
                  aria-label="Zoom image"
                >
                  <ZoomIn className="w-4 h-4" />
                  <span className="text-sm font-medium">Zoom</span>
                </button>
              </div>
            </div>

            {/* Product Details Section */}
            <div className="flex flex-col">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                  Intex Torpedo HC 150 – 150L Commercial Air Cooler
                </h1>
                <div className="flex gap-2 flex-shrink-0">
                  <button 
                    className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    aria-label="Compare"
                  >
                    <Scale className="w-5 h-5 text-gray-600" />
                  </button>
                  <button 
                    onClick={() => setIsLiked(!isLiked)}
                    className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                      isLiked 
                        ? 'bg-red-50 border-red-300' 
                        : 'border-gray-300 hover:bg-gray-50'
                    }`}
                    aria-label="Add to wishlist"
                  >
                    <Heart 
                      className={`w-5 h-5 transition-colors ${
                        isLiked ? 'fill-red-500 text-red-500' : 'text-gray-600'
                      }`} 
                    />
                  </button>
                </div>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  ₹ 28,990.00
                </div>
                <p className="text-gray-600 text-sm md:text-base">
                  MRP (Per Unit) Inclusive of all taxes
                </p>
              </div>

              {/* CTA Button */}
              <button className="w-full bg-[#4A1810] hover:bg-[#3a120c] text-white py-4 px-6 rounded-lg font-semibold text-base md:text-lg flex items-center justify-center gap-2 transition-all duration-300 mb-6 shadow-lg hover:shadow-xl">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                ENQUIRE NOW
              </button>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                <button className="flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Download className="w-5 h-5 text-gray-700" />
                  <span className="font-medium text-gray-700 text-sm md:text-base">DOWNLOAD BROCHURE</span>
                </button>
                <button className="flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Factory className="w-5 h-5 text-gray-700" />
                  <span className="font-medium text-gray-700 text-sm md:text-base">MANUFACTURING INFORMATION</span>
                </button>
              </div>

              {/* Share Section */}
              <div className="pt-6 border-t border-gray-200">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <span className="font-semibold text-gray-900 text-sm md:text-base">SHARE:</span>
                  <div className="flex gap-3">
                    <a 
                      href="#" 
                      className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-all duration-300 group"
                      aria-label="Share on Facebook"
                    >
                      <Facebook className="w-5 h-5 text-gray-600 group-hover:text-white" />
                    </a>
                    <a 
                      href="#" 
                      className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:bg-sky-500 hover:border-sky-500 hover:text-white transition-all duration-300 group"
                      aria-label="Share on Twitter"
                    >
                      <svg className="w-5 h-5 text-gray-600 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                    </a>
                    <a 
                      href="#" 
                      className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:bg-green-500 hover:border-green-500 hover:text-white transition-all duration-300 group"
                      aria-label="Share on WhatsApp"
                    >
                      <svg className="w-5 h-5 text-gray-600 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                    </a>
                    <a 
                      href="#" 
                      className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:bg-blue-700 hover:border-blue-700 hover:text-white transition-all duration-300 group"
                      aria-label="Share on LinkedIn"
                    >
                      <Linkedin className="w-5 h-5 text-gray-600 group-hover:text-white" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;