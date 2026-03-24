import React from 'react';
import Navbar from './Navbar';
import { Ruler, Droplets, Wind, Fan, Circle, Tag, Activity, Phone } from 'lucide-react';

const MarsDeluxe26 = () => {
    return (
        <div className="min-h-screen bg-[#eef2f6]">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 py-16">

                {/* BREADCRUMB */}
                <div className="mb-8 text-center border-b border-slate-200 pb-8">
                    <p className="inline-block text-sm font-bold bg-blue-100 text-blue-600 uppercase tracking-wider px-4 py-1.5 rounded-full mb-3">
                        Commercial Series <span className="text-blue-300 mx-2">/</span> Precision Coolers
                    </p>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mt-2">
                        MARS DELUXE 26"
                    </h1>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 bg-white rounded-3xl p-8 shadow-sm border border-slate-200">

                    {/* LEFT: IMAGE */}
                    <div className="flex items-center justify-center bg-slate-900 rounded-2xl overflow-hidden p-8 border border-slate-700 h-[30rem]">
                        <img
                            src="/coolers/mars_deluxe_26.png"
                            alt="Mars Deluxe 26 Cooler"
                            className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                        />
                    </div>

                    {/* RIGHT: DATA */}
                    <div className="flex flex-col justify-center">
                        <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4">
                            Technical Specifications
                        </h2>

                        <div className="grid sm:grid-cols-2 gap-6 mb-8">

                            <div className="flex gap-4">
                                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-blue-500 shrink-0">
                                    <Ruler size={20} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Body Size</p>
                                    <p className="text-sm font-semibold text-slate-800">40 x 21 x 60 <span className="text-slate-400 text-xs ml-1">(Size: 26")</span></p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-blue-500 shrink-0">
                                    <Droplets size={20} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Capacity</p>
                                    <p className="text-sm font-semibold text-slate-800">125 LTR APX</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-blue-500 shrink-0">
                                    <Activity size={20} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Pad</p>
                                    <p className="text-sm font-semibold text-slate-800">HONEYCOMB</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-blue-500 shrink-0">
                                    <Wind size={20} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Motor</p>
                                    <p className="text-sm font-semibold text-slate-800">AL COMMERCIAL</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-blue-500 shrink-0">
                                    <Fan size={20} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Blade</p>
                                    <p className="text-sm font-semibold text-slate-800">AL CLEMETIZER</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-blue-500 shrink-0">
                                    <Circle size={20} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Mobility</p>
                                    <p className="text-sm font-semibold text-slate-800">FITTED WHEEL</p>
                                </div>
                            </div>
                        </div>

                        {/* PRICING BLOCK */}
                        <div className="bg-[#f1f5f9] border border-slate-200 rounded-2xl p-6">
                            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-800 uppercase tracking-wide mb-4">
                                <Tag size={18} className="text-blue-500" /> Pricing Details
                            </h3>

                            <div className="space-y-3">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-500 font-medium">Wholesale Rate</span>
                                    <span className="font-semibold text-slate-800">₹ 11,300</span>
                                </div>
                                <div className="flex justify-between items-center text-sm border-b border-slate-200 pb-3">
                                    <span className="text-green-600 font-medium">Special Discount</span>
                                    <span className="font-semibold text-green-600">- ₹ 718</span>
                                </div>
                                <div className="flex justify-between items-center text-lg mt-3">
                                    <span className="font-bold text-slate-800">Basic Rate</span>
                                    <span className="font-black text-blue-600">₹ 10,582</span>
                                </div>
                            </div>

                            <a
                                href="tel:+91-7827255732"
                                className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 w-full"
                            >
                                <Phone size={20} /> Contact to Order: 7827255732
                            </a>
                        </div>

                    </div>
                </div>

            </div>

        </div>
    );
};

export default MarsDeluxe26;
