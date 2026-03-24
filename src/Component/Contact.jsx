import React from 'react';
import Navbar from './Navbar';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
    const directors = [
        {
            din: '09053191',
            name: 'BHUVANESH KUMAR',
            division: 'Engineering and Projects Div',
            phone: '+91-9212549992',
            designation: 'Director',
            date: '06 February 2021',
            initials: 'BK',
        },
        {
            din: 'L09053340',
            name: 'RAJVIR SINGH',
            division: 'Home Appliances Div',
            phone: '+91-7827255732',
            designation: 'Director',
            date: '06 February 2021',
            initials: 'RS',
        },
    ];

    const offices = [
        {
            region: 'UTTER PRADESH',
            mapUrl: 'https://www.google.com/maps/search/?api=1&query=UTTRANCHAL+PLAZA,+VASUNDHRA+GHAZIABAD',
            addresses: [
                { label: 'Head Office', detail: '2B/CS-1A UTTRANCHAL PLAZA, VASUNDHRA GHAZIABAD Ghaziabad UP 201012', url: 'https://www.google.com/maps/search/?api=1&query=2B/CS-1A+UTTRANCHAL+PLAZA,+VASUNDHRA+GHAZIABAD+Ghaziabad+UP+201012' },
                { label: 'Branch Office', detail: 'Kunjpura Road Sirsaganj Firozabad UP', url: 'https://www.google.com/maps/search/?api=1&query=Kunjpura+Road+Sirsaganj+Firozabad+UP' },
            ],
            iframeSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14008.203770172608!2d77.37568160000001!3d28.6282245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce550cd0853bb%3A0xe74fb4dc3c678a16!2sVasundhara%2C%20Ghaziabad%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
        },
        {
            region: 'Delhi',
            mapUrl: 'https://www.google.com/maps/search/?api=1&query=NARELA+PHASE-1,+NEAR+DAV+SCHOOL,+DELHI',
            addresses: [
                { label: 'Office', detail: 'GROUND FLOOR, FLAT NO. 409 DDA FLATS, TYRE-B, NARELA PHASE-1, NEAR DAV SCHOOL, DELHI, North West Delhi, Delhi, 110040', url: 'https://www.google.com/maps/search/?api=1&query=DDA+FLATS,+TYRE-B,+NARELA+PHASE-1,+NEAR+DAV+SCHOOL,+DELHI' },
            ],
            iframeSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3496.0664969248234!2d77.0862086!3d28.8410294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1af0e054dd95%3A0xc3ba796d19da050d!2sNarela%2C%20Delhi!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
        },
        {
            region: 'PUNJAB',
            mapUrl: 'https://www.google.com/maps/search/?api=1&query=MOHALI,+FEROZPUR+BANGER',
            addresses: [
                { label: 'Office', detail: 'MOHALI, FEROZPUR BANGER, FEROZPUR, Mullanpur Garib Dass, SAS Nagar, Punjab, 140901', url: 'https://www.google.com/maps/search/?api=1&query=MOHALI,+FEROZPUR+BANGER,+SAS+Nagar,+Punjab' },
            ],
            iframeSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3428.182414841961!2d76.5369677!3d30.7691866!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ffb140cd1c0bd%3A0xaad861e69edae6c4!2sMohali%20Punjab!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
        },
    ];

    return (
        <div className="min-h-screen bg-[#eef2f6]">
            <Navbar />

            {/* HERO */}
            <div className="py-20 text-center px-4">
                <h2 className="uppercase tracking-widest text-blue-500 font-semibold text-sm mb-3">
                    Contact Us
                </h2>

                <h1 className="text-3xl md:text-5xl font-bold text-slate-800 mb-4">
                    Get in Touch
                </h1>

                <p className="max-w-2xl mx-auto text-slate-500 text-lg">
                    We're here to help. Contact our team or visit our offices across India.
                </p>
            </div>

            {/* MAIN CONTENT */}
            <div className="max-w-7xl mx-auto px-4 pb-16 space-y-16">

                {/* DIRECTORS */}
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-8 uppercase tracking-wide text-center">
                        Board of Directors
                    </h2>

                    <div className="grid lg:grid-cols-2 gap-8">
                        {directors.map((d) => (
                            <div
                                key={d.din}
                                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition flex flex-col sm:flex-row sm:items-center gap-6"
                            >
                                <div className="flex items-center gap-4 w-full sm:w-1/3">
                                    <div className="w-12 h-12 bg-slate-100 text-blue-500 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                                        {d.initials}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-800 text-lg">
                                            {d.name}
                                        </h3>
                                        <p className="text-sm font-medium text-blue-500 mt-1">
                                            {d.division}
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 text-sm w-full sm:w-2/3 border-t sm:border-t-0 sm:border-l border-slate-100 sm:pl-6 pt-4 sm:pt-0">
                                    <div>
                                        <p className="text-slate-400 font-medium mb-1">DIN</p>
                                        <p className="font-semibold text-slate-700">{d.din}</p>
                                    </div>

                                    <div>
                                        <p className="text-slate-400 font-medium mb-1">Designation</p>
                                        <p className="font-semibold text-slate-700">{d.designation}</p>
                                    </div>

                                    <div>
                                        <p className="text-slate-400 font-medium mb-1">Appointment</p>
                                        <p className="font-semibold text-slate-700">{d.date}</p>
                                    </div>

                                    <div>
                                        <p className="text-slate-400 font-medium mb-1">Phone</p>
                                        <a
                                            href={`tel:${d.phone}`}
                                            className="text-blue-500 hover:text-blue-600 font-semibold inline-flex items-center gap-1 transition"
                                        >
                                            <Phone className="w-3 h-3" /> {d.phone}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* OFFICES */}
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-8 uppercase tracking-wide text-center">
                        Our Offices
                    </h2>

                    <div className="space-y-8">
                        {offices.map((o) => (
                            <div
                                key={o.region}
                                className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition grid lg:grid-cols-2"
                            >
                                {/* Maps iframe for visual UI */}
                                <div className="w-full h-64 lg:h-auto bg-slate-200">
                                    <iframe
                                        title={`Map for ${o.region}`}
                                        src={o.iframeSrc}
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen=""
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    ></iframe>
                                </div>

                                <div className="p-8 sm:p-10 flex flex-col justify-center">
                                    <a
                                        href={o.mapUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-2xl font-bold text-slate-800 mb-6 inline-flex items-center gap-3 hover:text-blue-600 transition group"
                                    >
                                        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition">
                                            <MapPin className="w-5 h-5" />
                                        </div>
                                        {o.region}
                                    </a>

                                    <div className="space-y-5">
                                        {o.addresses.map((a, i) => (
                                            <div key={i} className="bg-[#f1f5f9] border border-slate-100 rounded-xl p-5">
                                                <span className="text-sm font-bold text-slate-700 block mb-2">
                                                    {a.label}
                                                </span>
                                                <a
                                                    href={a.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="block text-sm text-slate-500 leading-relaxed hover:text-blue-600 transition"
                                                >
                                                    {a.detail}
                                                </a>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CONTACT BAR */}
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 pt-8 border-t border-slate-200">
                    <a href="tel:+919212549992" className="bg-white flex items-center gap-4 p-6 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition group">
                        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-100 text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition">
                            <Phone className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-400">Engineering</p>
                            <p className="font-bold text-slate-800 group-hover:text-blue-600 transition">+91-9212549992</p>
                        </div>
                    </a>

                    <a href="tel:+917827255732" className="bg-white flex items-center gap-4 p-6 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition group">
                        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-100 text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition">
                            <Phone className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-400">Home Appliances</p>
                            <p className="font-bold text-slate-800 group-hover:text-blue-600 transition">+91-7827255732</p>
                        </div>
                    </a>

                    <a href="mailto:Senyaelectromechanical@gmail.com" className="bg-white flex items-center gap-4 p-6 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition group">
                        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-100 text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition">
                            <Mail className="w-5 h-5" />
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-medium text-slate-400">Email</p>
                            <p className="font-bold text-slate-800 group-hover:text-blue-600 transition truncate">
                                Senyaelectromechanical@gmail.com
                            </p>
                        </div>
                    </a>
                </div>

                {/* CTA */}
                <div className="text-center pt-8">
                    <a href="tel:+919212549992" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-full transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
                        <Phone className="w-5 h-5" /> Contact Now
                    </a>
                </div>
            </div>


        </div>
    );
};

export default Contact;