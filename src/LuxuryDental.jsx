import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';


// --- კომპონენტი, რომელიც აკეთებს Before/After ანიმაციას ---
const BAPair = ({ before, after, description }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="group relative overflow-hidden aspect-[4/5] border border-white/5 shadow-2xl transition duration-500 cursor-pointer"
        >
            {/* -- After Image (ქვედა ფენა) -- */}
            <motion.img
                src={after}
                alt="After"
                className="absolute inset-0 w-full h-full object-cover grayscale transition duration-700 group-hover:grayscale-0"
            />

            {/* -- Before Image (ზედა ფენა) -- */}
            <motion.img
                src={before}
                alt="Before"
                initial={{ opacity: 1 }}
                animate={{ opacity: [1, 0, 0, 1] }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    times: [0, 0.2, 0.8, 1],
                    delay: 1
                }}
                className="absolute inset-0 w-full h-full object-cover grayscale transition duration-700 group-hover:grayscale-0"
            />

            {/* -- Overlay & Text -- */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 z-10">
                <span className="text-[#C5A358] uppercase tracking-[0.2em] text-[10px] mb-2 font-medium">
                    {description}
                </span>
                <div className="flex items-center gap-3">
                    <span className="text-white/40 uppercase tracking-widest text-[9px] font-light">Before</span>
                    <div className="h-[1px] w-8 bg-[#C5A358]/30"></div>
                    <span className="text-white/40 uppercase tracking-widest text-[9px] font-light">After</span>
                </div>
            </div>
        </motion.div>
    );
};
const LuxuryDental = () => {
    const form = useRef();
    const [status, setStatus] = useState(null);
    const [isSending, setIsSending] = useState(false);

    const sendEmail = (e) => {
        e.preventDefault();
        setIsSending(true);

        emailjs.sendForm(
            'service_mcdkwtf',
            'template_16v8rjr',
            form.current,
            '6tbdk47-jjPYN3cGa'
        )
            .then(() => {
                setStatus('success');
                e.target.reset();
                setIsSending(false);
                setTimeout(() => setStatus(null), 5000);
            }, (error) => {
                console.error("Error:", error);
                setStatus('error');
                setIsSending(false);
                setTimeout(() => setStatus(null), 5000);
            });
    };
    const pricingData = [
        { service: "Professional Whitening", price: "350 GEL", detail: "Laser technology, 1-hour session" },
        { service: "Dental Implant", price: "1200 GEL", detail: "Premium titanium, lifetime warranty" },
        { service: "Ceramic Veneers", price: "600 GEL", detail: "Digital design, per tooth" },
        { service: "Orthodontics", price: "1500 GEL", detail: "Metal brackets, starting from" }
    ];
    const galleryData = [
        {
            // წყვილი 1
            before: "https://i.ibb.co/KchMKRvs/1235145-before.jpg",
            after: "https://i.ibb.co/CKWqx2FQ/1235145-after.jpg",
            description: "Professional Transformation",
        },
        {
            // წყვილი 2
            before: "https://i.ibb.co/7xfSMLn0/arranging-dental-alignment-emax-zirconium-600nw-2488380191-copy.jpg",
            after: "https://i.ibb.co/CshQzhPd/arranging-dental-alignment-emax-zirconium-600nw-2488380191-copy-after.jpg",
            description: "E-max Zirconium Alignment",
        },
        {
            // წყვილი 3
            before: "https://i.ibb.co/Xkx86p0m/Screen-Shot-2026-03-28-at-22-18-32.png",
            after: "https://i.ibb.co/xqBPZfWG/Screen-Shot-2026-03-28-at-22-19-01.png",
            description: "Smile Design & Aesthetics",
        },
    ];

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white font-sans pb-20 overflow-x-hidden">

            {/* --- NAVBAR --- */}
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8 }}
                className="flex justify-between items-center px-10 py-6 border-b border-gray-900 sticky top-0 bg-[#0a0a0a] z-50"
            >
                <div className="text-2xl font-bold tracking-[0.2em] text-[#C5A358]">
                    DENTIA<span className="text-white">.</span>
                </div>
                <ul className="hidden md:flex gap-10 text-[10px] uppercase tracking-[0.3em] font-medium text-gray-400">
                    {['Home', 'Services', 'About', 'Contact'].map((item) => (
                        <li key={item} className="hover:text-[#C5A358] cursor-pointer transition relative group">
                            {item}
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#C5A358] transition-all group-hover:w-full"></span>
                        </li>
                    ))}
                </ul>
                <button className="border border-[#C5A358]/30 px-6 py-2 text-[#C5A358] hover:bg-[#C5A358] hover:text-black transition duration-500 uppercase text-[10px] tracking-widest">
                    Book Appointment
                </button>
            </motion.nav>

            {/* --- HERO SECTION --- */}
            <section className="flex flex-col items-center justify-center text-center pt-32 pb-20 px-4">
                <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-[#C5A358] uppercase tracking-[0.5em] text-[10px] mb-6 opacity-80"
                >
                    Est. 2026 — Premium Clinic
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-5xl md:text-8xl font-extralight leading-tight mb-8 max-w-5xl text-balance"
                >
                    Elevating Your <br />
                    <span className="italic font-serif text-[#C5A358]">Dental Experience</span>
                </motion.h1>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-[#C5A358] text-black px-12 py-5 uppercase text-[10px] font-bold tracking-[0.3em] hover:bg-white transition duration-500 shadow-xl shadow-[#C5A358]/10"
                >
                    Explore Services
                </motion.button>
            </section>

            {/* --- SERVICES SECTION --- */}
            <section className="px-10 mt-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
                    {[
                        { id: '01.', title: 'Dental Whitening', desc: 'კბილების პროფესიონალური გათეთრება უახლესი ლაზერული ტექნოლოგიით და მინიმალური მგრძნობელობით.' },
                        { id: '02.', title: 'Oral Surgery', desc: 'უმტკივნეულო ქირურგიული ჩარევა, იმპლანტაცია და რთული ექსტრაქცია გამოცდილი ექიმების მიერ.' },
                        { id: '03.', title: 'Cosmetic Care', desc: 'ვენირები და ესთეტიკური რესტავრაცია ციფრული დიზაინით (DSD) იდეალური ღიმილის შესაქმნელად.' },
                        { id: '04.', title: 'Orthodontics', desc: 'კბილების გასწორება ბრეკეტებითა და უხილავი ელაინერებით ნებისმიერ ასაკში.' },
                        { id: '05.', title: 'Periodontology', desc: 'ღრძილების მკურნალობა და პრევენცია თანამედროვე აპარატურული მეთოდებით.' },
                        { id: '06.', title: 'Digital Diagnostics', desc: '3D სკანირება და კომპიუტერული ტომოგრაფია ზუსტი დიაგნოსტიკისთვის.' }
                    ].map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
                            whileHover={{
                                y: -15,
                                backgroundColor: "#111",
                                transition: { type: "spring", stiffness: 300, damping: 20 }
                            }}
                            className="group border border-gray-900 p-12 cursor-pointer relative overflow-hidden transition-all duration-500"
                        >
                            <motion.div className="absolute top-0 left-0 w-full h-[2px] bg-[#C5A358] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                            <span className="text-[#C5A358] text-xs tracking-widest">{service.id}</span>
                            <h3 className="text-2xl font-light mt-4 mb-4 group-hover:text-[#C5A358] transition-colors duration-500">{service.title}</h3>
                            <p className="text-gray-500 font-light text-sm leading-relaxed">{service.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>
            {/* --- BEFORE/AFTER GALLERY SECTION --- */}
            <section className="px-10 py-32 bg-[#0d0d0d]">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                        <div className="space-y-4">
                            <span className="text-[#C5A358] uppercase tracking-[0.4em] text-[10px]">Exceptional results</span>
                            <h2 className="text-4xl md:text-5xl font-light leading-tight">Transformation <span className="italic font-serif">Gallery</span></h2>
                        </div>
                        <p className="text-gray-500 max-w-sm font-light text-sm leading-relaxed">
                            Experience the artistry of our specialists through real results. Every case is unique, but our precision remains constant.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {galleryData.map((item, index) => (
                            <BAPair key={index} {...item} />
                        ))}
                    </div>
                </div>
            </section>

            {/* --- ABOUT SECTION --- */}
            <section className="px-10 py-32 border-t border-gray-900 mt-20">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="relative w-full md:w-1/2"
                    >
                        <div className="absolute -top-4 -left-4 w-full h-full border border-[#C5A358]/20 z-0"></div>
                        <img
                            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2070"
                            alt="Modern Dental Clinic"
                            className="relative z-10 w-full grayscale hover:grayscale-0 transition duration-700 shadow-2xl"
                        />
                        <div className="absolute -bottom-10 -right-10 bg-[#C5A358] p-8 hidden lg:block z-20">
                            <p className="text-black text-4xl font-bold tracking-tighter">15+</p>
                            <p className="text-black text-[10px] uppercase tracking-widest font-bold">Years of <br /> Excellence</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="w-full md:w-1/2 space-y-8"
                    >
                        <span className="text-[#C5A358] uppercase tracking-[0.4em] text-[10px]">Our Philosophy</span>
                        <h2 className="text-4xl md:text-5xl font-light leading-tight">Where Technology <br /><span className="italic font-serif">Meets Artistry</span></h2>
                        <p className="text-gray-500 font-light leading-relaxed text-lg">ჩვენ არამარტო ვმკურნალობთ, არამედ ვქმნით ღიმილს. ყოველი პაციენტი ინდივიდუალურია, ხოლო ჩვენი მიდგომა — ყოველთვის უმაღლესი ხარისხის.</p>
                        <div className="space-y-4 pt-4">
                            {['Digital Scanning Tech', 'Pain-Free Procedures', 'Specialist Surgeons'].map((text) => (
                                <div key={text} className="flex items-center gap-4 group">
                                    <div className="w-10 h-[1px] bg-[#C5A358] group-hover:w-16 transition-all"></div>
                                    <p className="uppercase text-[10px] tracking-widest text-gray-400 group-hover:text-white transition">{text}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* --- SPECIALISTS SECTION --- */}
            <section className="px-10 py-32 bg-[#0d0d0d]">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                        <div className="space-y-4">
                            <span className="text-[#C5A358] uppercase tracking-[0.4em] text-[10px]">Medical Team</span>
                            <h2 className="text-4xl md:text-5xl font-light leading-tight">Meet Our <span className="italic font-serif">Experts</span></h2>
                        </div>
                        <p className="text-gray-500 max-w-sm font-light text-sm leading-relaxed">ჩვენი გუნდი შედგება საერთაშორისო სერტიფიკატის მქონე პროფესიონალებისგან.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {[
                            { name: 'Dr. Sandro Bakradze', role: 'Chief Surgeon', img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800' },
                            { name: 'Dr. Nino Tabatadze', role: 'Orthodontist', img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800' },
                            { name: 'Dr. Giorgi Lomsadze', role: 'Cosmetic Dentist', img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800' },
                            { name: 'Dr. Elena Kvira', role: 'Pediatric Dentist', img: 'http://st.ourhtmldemo.com/new/Dento/images/team/team-2.png' }
                        ].map((doc, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative h-[450px] overflow-hidden cursor-pointer"
                            >
                                <img src={doc.img} alt={doc.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8 translate-y-8 group-hover:translate-y-0 transition duration-500">
                                    <p className="text-[#C5A358] text-[10px] uppercase tracking-[0.2em] mb-2 opacity-0 group-hover:opacity-100 transition delay-100">{doc.role}</p>
                                    <h4 className="text-xl font-light text-white opacity-0 group-hover:opacity-100 transition delay-200">{doc.name}</h4>
                                    <div className="w-0 h-[1px] bg-[#C5A358] mt-4 group-hover:w-full transition-all duration-700"></div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
            {/* --- PRICING SECTION --- */}
            <section className="px-10 py-32 border-t border-gray-900 bg-[#0a0a0a]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20 space-y-4">
                        <span className="text-[#C5A358] uppercase tracking-[0.4em] text-[10px]">Investment in your smile</span>
                        <h2 className="text-4xl md:text-5xl font-light">Service <span className="italic font-serif">Pricing</span></h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-10">
                        {pricingData.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex justify-between items-end border-b border-gray-800 pb-4 group"
                            >
                                <div className="space-y-1">
                                    <h4 className="text-lg font-light group-hover:text-[#C5A358] transition duration-500">{item.service}</h4>
                                    <p className="text-gray-600 text-[10px] uppercase tracking-widest">{item.detail}</p>
                                </div>
                                <div className="text-[#C5A358] font-serif italic text-xl">{item.price}</div>
                            </motion.div>
                        ))}
                    </div>

                    <p className="text-center text-gray-600 text-[9px] uppercase tracking-[0.2em] mt-16 italic">
                        * Prices are indicative. Final cost depends on clinical diagnostics.
                    </p>
                </div>
            </section>

            {/* --- BOOKING / CONTACT SECTION --- */}
            <section className="px-10 py-32 border-t border-gray-900 bg-[#0a0a0a]">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20">
                    <div className="w-full md:w-1/3 space-y-8">
                        <span className="text-[#C5A358] uppercase tracking-[0.4em] text-[10px]">Get in Touch</span>
                        <h2 className="text-4xl font-light leading-tight">Ready for your <br /> <span className="italic font-serif text-[#C5A358]">New Smile?</span></h2>
                        <div className="space-y-6 pt-6">
                            <div><p className="text-gray-500 uppercase text-[10px] tracking-widest mb-2">Location</p><p className="text-sm font-light">თბილისი, ჭავჭავაძის გამზ. 37</p></div>
                            <div><p className="text-gray-500 uppercase text-[10px] tracking-widest mb-2">Phone</p><p className="text-sm font-light">+995 555 12 34 56</p></div>
                        </div>
                    </div>

                    <div className="w-full md:w-2/3">
                        <form ref={form} onSubmit={sendEmail} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] uppercase tracking-widest text-gray-500">Full Name</label>
                                <input name="name" type="text" required className="bg-transparent border-b border-gray-800 py-3 focus:border-[#C5A358] outline-none transition duration-500 font-light text-sm" placeholder="თქვენი სახელი" />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] uppercase tracking-widest text-gray-500">Phone Number</label>
                                <input name="user_phone" type="text" required className="bg-transparent border-b border-gray-800 py-3 focus:border-[#C5A358] outline-none transition duration-500 font-light text-sm" placeholder="+995" />
                            </div>

                            <div className="flex flex-col gap-2 md:col-span-2">
                                <label className="text-[10px] uppercase tracking-widest text-gray-500">Select Service</label>
                                <select name="title" className="bg-[#0a0a0a] border-b border-gray-800 py-3 focus:border-[#C5A358] outline-none transition duration-500 font-light text-sm cursor-pointer">
                                    <option>Dental Whitening</option>
                                    <option>Oral Surgery</option>
                                    <option>Cosmetic Care</option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-2 md:col-span-2">
                                <label className="text-[10px] uppercase tracking-widest text-gray-500">Your Message / Questions</label>
                                <textarea
                                    name="message"
                                    rows="4"
                                    className="bg-transparent border border-gray-800 p-4 focus:border-[#C5A358] outline-none transition duration-500 font-light text-sm resize-none"
                                    placeholder="აღწერეთ თქვენი პრობლემა ან დაგვიწერეთ კითხვები..."
                                ></textarea>
                            </div>

                            <div className="md:col-span-2 pt-6">
                                <motion.button
                                    type="submit"
                                    disabled={isSending}
                                    whileHover={!isSending ? { scale: 1.02 } : {}}
                                    whileTap={!isSending ? { scale: 0.98 } : {}}
                                    className={`w-full py-5 uppercase text-[11px] font-bold tracking-[0.3em] transition duration-500 flex items-center justify-center gap-3 ${isSending
                                        ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                                        : 'bg-[#C5A358] text-black hover:bg-white'
                                        }`}
                                >
                                    {isSending ? (
                                        <>
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                                className="w-4 h-4 border-2 border-gray-500 border-t-transparent rounded-full"
                                            />
                                            Sending...
                                        </>
                                    ) : (
                                        'Send Request'
                                    )}
                                </motion.button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            {/* --- FOOTER --- */}
            <footer className="px-10 py-10 border-t border-gray-900 text-center">
                <div className="text-[#C5A358] text-xl font-bold tracking-[0.2em] mb-4">DENTIA<span className="text-white">.</span></div>
                <p className="text-gray-600 text-[10px] uppercase tracking-[0.2em]">© 2026 Luxury Dental Experience. All rights reserved.</p>
            </footer>

            {/* --- FLOATING CONTROLS (აქ დაბრუნდა ყველაფერი!) --- */}
            <div className="fixed bottom-8 right-8 flex flex-col items-center gap-4 z-[100]">
                <motion.button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="bg-gray-900/50 backdrop-blur-md border border-gray-800 p-3 rounded-full cursor-pointer shadow-xl"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C5A358" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 15l-6-6-6 6" /></svg>
                </motion.button>
                <motion.a href="https://m.me/YOUR_PAGE_NAME" target="_blank" className="bg-[#0084FF] p-4 rounded-full shadow-2xl cursor-pointer">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.908 1.457 5.483 3.731 7.135.195.14.314.364.314.607 0 .542-.236 1.706-.57 2.416-.07.148.026.315.186.265 1.12-.345 2.651-.95 3.51-1.32.19-.081.408-.07.587.034 1.054.613 2.276.96 3.562.96 5.523 0 10-4.145 10-9.258S17.523 2 12 2z" /></svg>
                </motion.a>
                <motion.a href="https://wa.me/995555123456" target="_blank" className="bg-[#25D366] p-4 rounded-full shadow-2xl cursor-pointer">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" /></svg>
                </motion.a>
            </div>

            {/* --- MODERN NOTIFICATION --- */}
            <AnimatePresence>
                {status && (
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                        className={`fixed bottom-10 right-10 z-[200] px-8 py-5 border backdrop-blur-xl flex items-center gap-4 shadow-2xl ${status === 'success' ? 'border-green-500/50 bg-green-500/10' : 'border-red-500/50 bg-red-500/10'
                            }`}
                    >
                        <div className={`w-2 h-2 rounded-full ${status === 'success' ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                        <div className="flex flex-col">
                            <p className={`text-[10px] uppercase tracking-[0.2em] font-bold ${status === 'success' ? 'text-green-500' : 'text-red-500'}`}>
                                {status === 'success' ? 'Request Sent' : 'Error Occurred'}
                            </p>
                            <p className="text-white/60 text-[9px] uppercase tracking-widest mt-1">
                                {status === 'success' ? 'We will contact you shortly.' : 'Please try again later.'}
                            </p>
                        </div>
                        <button onClick={() => setStatus(null)} className="ml-6 text-white/30 hover:text-white transition">✕</button>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
};

export default LuxuryDental;