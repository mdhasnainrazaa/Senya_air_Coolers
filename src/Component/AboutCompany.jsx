import React from 'react';
import Navbar from './Navbar';
import {
    Target,
    Clock,
    Zap,
    Settings,
    ShieldCheck,
    ThumbsUp,
    Wrench,
    Shield,
    Home,
    Briefcase,
    Globe
} from 'lucide-react';

const AboutCompany = () => {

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



    const visionPoints = [
        { title: "VAST DEALER NETWORK" },
        { title: "CUSTOMERS OUR PRIORITY" },
        { title: "CUSTOMER BUILT PRODUCT" },
        { title: "INNOVATIVE TECHNOLOGY" },
        { title: "ADVANCE TESTING FACILITY" },
        { title: "ENERGY SAVING PERFORMANCE" },
        { title: "MAXIMUM COMFORT" },
        { title: "EASIER INSTALLATION" },
        { title: "LOW / EASY MAINTENANCE" },
        { title: "FAST DELIVERY" }
    ];

    return (
        <div className="min-h-screen bg-[#eef2f6]">
            <Navbar />

            {/* HERO */}
            <div className="py-20 text-center px-4">
                <h2 className="uppercase tracking-widest text-blue-500 font-semibold text-sm mb-3">
                    About The Company
                </h2>

                <h1 className="text-3xl md:text-5xl font-bold text-slate-800 mb-4">
                    Senya Electromechanical Pvt Ltd
                </h1>

                <p className="max-w-2xl mx-auto text-slate-500 text-lg">
                    We are an Indian consumer electrical, electronics and mechanical equipment
                    manufacturing organization. An{" "}
                    <span className="font-semibold text-slate-700">
                        ISO 9001 : 2015 certified
                    </span>{" "}
                    company delivering high-quality solutions.
                </p>
            </div>

            {/* MAIN */}
            <div className="max-w-7xl mx-auto px-4 pb-16 space-y-16">

                {/* DIVISIONS */}
                <div className="grid md:grid-cols-2 gap-8">

                    <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition">
                        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-100 text-blue-500 mb-6">
                            <Briefcase className="w-6 h-6" />
                        </div>

                        <h3 className="text-xl font-bold text-slate-800 mb-3">
                            Engineering & Projects
                        </h3>

                        <p className="text-slate-500 text-sm leading-relaxed">
                            Designing and execution of HVAC and Fire Fighting systems for
                            hotels, hospitals, malls, power plants, industrial and residential buildings.
                        </p>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition">
                        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-100 text-blue-500 mb-6">
                            <Home className="w-6 h-6" />
                        </div>

                        <h3 className="text-xl font-bold text-slate-800 mb-3">
                            Home Appliances
                        </h3>

                        <p className="text-slate-500 text-sm leading-relaxed">
                            Manufacturing modern{" "}
                            <span className="text-blue-600 font-semibold">air coolers</span>{" "}
                            for domestic and commercial use.
                        </p>
                    </div>
                </div>

                {/* HISTORY */}
                <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden grid lg:grid-cols-2">

                    {/* LEFT */}
                    <div className="bg-[#f1f5f9] p-10 flex flex-col justify-center">
                        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-100 text-blue-500 mb-5">
                            <Clock className="w-6 h-6" />
                        </div>

                        <h2 className="text-3xl font-bold text-slate-800 mb-4">
                            Our History
                        </h2>

                        <p className="text-slate-500">
                            Built on strong expertise in HVAC and electrical industry.
                        </p>
                    </div>

                    {/* RIGHT */}
                    <div className="p-8 space-y-4">
                        <p className="text-slate-600 text-sm leading-relaxed">
                            <span className="font-semibold text-blue-600">
                                Senya Electromechanical Pvt Ltd
                            </span>{" "}
                            was incorporated on 14 Jan 2021.
                        </p>

                        <p className="text-slate-500 text-sm leading-relaxed">
                            <span className="font-semibold text-slate-700">BKAIRCON</span> started
                            in 2014 under the leadership of{" "}
                            <span className="text-blue-600 font-semibold">
                                Bhuvanesh Kumar
                            </span>{" "}
                            with 20+ years experience in HVAC systems.
                        </p>

                        <div className="bg-white border border-slate-200 border-l-4 border-blue-500 p-4 rounded-lg shadow-sm">
                            <p className="text-sm text-slate-600">
                                In 2021, BKAIRCON merged into Senya and expanded into full-scale
                                manufacturing & trading.
                            </p>
                        </div>
                    </div>
                </div>

                {/* SERVICES + VISION */}
                <div className="grid lg:grid-cols-2 gap-10">

                    {/* SERVICES */}
                    <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
                        <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <Shield className="text-blue-500" /> Our Services
                        </h2>

                        <p className="text-slate-500 text-sm leading-relaxed">
                            One of the fastest growing organizations providing solutions in
                            Heating, Ventilation and Air Conditioning systems.
                        </p>
                    </div>

                    {/* VISION */}
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                            <Target className="text-blue-500" /> Our Vision
                        </h2>

                        <div className="grid sm:grid-cols-2 gap-4">
                            {visionPoints.map((point, idx) => (
                                <div
                                    key={idx}
                                    className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition flex items-center gap-3"
                                >
                                    <div className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-blue-500 text-sm font-bold">
                                        {idx + 1}
                                    </div>

                                    <span className="text-sm font-medium text-slate-700">
                                        {point.title}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            {/* TRUSTED BY INDUSTRY LEADERS */}
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="bg-white rounded-3xl p-8 sm:p-10 text-center shadow-md border border-gray-100 overflow-hidden w-full relative">
                    <style>{`
                        @keyframes scrollAbout {
                            0% { transform: translateX(0); }
                            100% { transform: translateX(-50%); }
                        }
                        .animate-scroll-about {
                            animation: scrollAbout 20s linear infinite;
                            display: flex;
                            width: max-content;
                        }
                        .animate-scroll-about:hover {
                            animation-play-state: paused;
                        }
                    `}</style>
                    <h2 className="text-2xl font-bold text-gray-800 mb-8 uppercase tracking-wide">Trusted by Industry Leaders</h2>

                    <div className="flex animate-scroll-about items-center gap-8 py-4">
                        {[...trustedLogos, ...trustedLogos, ...trustedLogos].map((logo, idx) => (
                            <div key={idx} className="h-24 w-44 sm:h-28 sm:w-48 bg-gray-50/50 rounded-2xl flex flex-col items-center justify-center shadow-sm border border-gray-100 shrink-0 p-4 opacity-90 hover:opacity-100 transition-opacity">
                                <img src={logo.src} alt={logo.name} className="h-full w-full object-contain transition-all duration-300 mb-2" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA (NEW PREMIUM ADDITION) */}
            <div className="text-center pb-16">
                <button
                    onClick={() => window.location.href = '/#products'}
                    className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-full transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                >
                    Explore Our Services
                </button>
            </div>


        </div>
    );
};

export default AboutCompany;