import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Column 1: Brand Info */}
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-4">
                            <span className="text-blue-500">Senya</span> Air Coolers
                        </h2>
                        <p className="text-slate-400 mb-6 text-sm leading-relaxed">
                            Premium commercial, industrial, and residential cooling solutions manufactured with excellence and precision.
                        </p>
                        {/* <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors duration-300">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors duration-300">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors duration-300">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors duration-300">
                                <Linkedin size={18} />
                            </a>
                        </div> */}
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-5 relative after:content-[''] after:absolute after:w-12 after:h-1 after:bg-blue-500 after:left-0 after:-bottom-2">
                            Explore
                        </h3>
                        <ul className="space-y-3 mt-6">
                            <li><a href="/" className="hover:text-blue-400 transition-colors duration-300 flex items-center"><span className="mr-2 text-blue-500">›</span> Home</a></li>
                            <li><a href="/about" className="hover:text-blue-400 transition-colors duration-300 flex items-center"><span className="mr-2 text-blue-500">›</span> About Us</a></li>
                            <li><a href="/contact" className="hover:text-blue-400 transition-colors duration-300 flex items-center"><span className="mr-2 text-blue-500">›</span> Contact</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Products */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-5 relative after:content-[''] after:absolute after:w-12 after:h-1 after:bg-blue-500 after:left-0 after:-bottom-2">
                            Our Ranges
                        </h3>
                        <ul className="space-y-3 mt-6">
                            <li><a href="/products/mars-deluxe-26" className="hover:text-blue-400 transition-colors duration-300 flex items-center"><span className="mr-2 text-blue-500">›</span> Commercial Series</a></li>
                            <li><a href="/products/tent-cooler-30" className="hover:text-blue-400 transition-colors duration-300 flex items-center"><span className="mr-2 text-blue-500">›</span> Tent Coolers</a></li>
                            <li><a href="/products/aerochill-5000" className="hover:text-blue-400 transition-colors duration-300 flex items-center"><span className="mr-2 text-blue-500">›</span> Ranger Series</a></li>
                            <li><a href="/products/dhurandhar-22" className="hover:text-blue-400 transition-colors duration-300 flex items-center"><span className="mr-2 text-blue-500">›</span> Industrial Chillers</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Contact Actions */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-5 relative after:content-[''] after:absolute after:w-12 after:h-1 after:bg-blue-500 after:left-0 after:-bottom-2">
                            Contact Us
                        </h3>
                        <ul className="space-y-4 mt-6">
                            <li className="flex items-start">
                                <MapPin size={20} className="text-blue-500 mr-3 mt-1 shrink-0" />
                                <span className="text-sm">Bawana Industrial Area, Delhi, India</span>
                            </li>
                            <li className="flex items-center">
                                <Phone size={20} className="text-blue-500 mr-3 shrink-0" />
                                <a href="tel:+917827255732" className="text-sm hover:text-white transition-colors">
                                    +91 78272 55732
                                </a>
                            </li>
                            <li className="flex items-center">
                                <Mail size={20} className="text-blue-500 mr-3 shrink-0" />
                                <a href="mailto:SENYAELECTROMECHANICAL@GMAIL.COM" className="text-xs sm:text-sm hover:text-white transition-colors truncate">
                                    SENYAELECTROMECHANICAL@GMAIL.COM
                                </a>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-slate-800 flex justify-center items-center">
                    <p className="text-sm text-slate-500 text-center">
                        © 2026 Senya Electromechanical. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
