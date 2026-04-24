import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';

const DanieliWinery = () => {
    const form = useRef();
    const [status, setStatus] = useState(null);
    const [isSending, setIsSending] = useState(false);
    const [selectedImg, setSelectedImg] = useState(null);
    const [isChatOpen, setIsChatOpen] = useState(false);

    const wineCollection = [
        {
            id: '01.',
            img: '/surati2.jpg',
            title: 'Mountain Saperavi',
            desc: 'A bold expression of high-altitude terroir. Intense notes of black cherry and mountain berries with a robust, velvety structure.'
        },
        {
            id: '02.',
            img: '/surati4.jpg',
            title: 'Kisi Dry White',
            desc: 'Crafted from the rare Kisi grape. An elegant, aromatic wine featuring rich notes of dried apricot and wildflower honey.'
        },
        {
            id: '03.',
            img: '/surati3.jpg',
            title: 'Napareuli Reserve',
            desc: 'From the iconic Napareuli micro-zone. A complex bouquet of dark plums, spice, and tobacco with a smooth, lingering finish.'
        },
        {
            id: '04.',
            img: '/surati5.jpg',
            title: 'Rkatsiteli Heritage',
            desc: 'The true spirit of Georgian tradition. A crisp, vibrant white wine with refreshing profiles of green apple and citrus.'
        }
    ];

    const sendEmail = (e) => {
        e.preventDefault();
        setIsSending(true);
        emailjs.sendForm('service_mcdkwtf', 'template_16v8rjr', form.current, '6tbdk47-jjPYN3cGa')
            .then(() => {
                setStatus('success'); e.target.reset(); setIsSending(false);
                setTimeout(() => setStatus(null), 5000);
            }, () => {
                setStatus('error'); setIsSending(false);
                setTimeout(() => setStatus(null), 5000);
            });
    };

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white font-sans pb-20 overflow-x-hidden">

            {/* --- ანიმაციის სტილი (პირდაპირ აქ, რომ არაფერი აირიოს) --- */}
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes marquee-scroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-marquee-custom {
                    display: flex;
                    width: max-content;
                    animation: marquee-scroll 25s linear infinite;
                }
            `}} />

            {/* --- IMAGE MODAL --- */}
            <AnimatePresence>
                {selectedImg && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={() => setSelectedImg(null)}
                        className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-10 cursor-zoom-out"
                    >
                        <motion.img
                            initial={{ scale: 0.8 }} animate={{ scale: 1 }}
                            src={selectedImg} className="max-h-full max-w-full object-contain shadow-2xl"
                        />
                        <div className="absolute top-10 right-10 text-white/50 text-sm tracking-widest uppercase">Close ×</div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* --- GELA CHAT --- */}
            <AnimatePresence>
                {isChatOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 100 }}
                        className="fixed bottom-28 right-10 z-[150] w-[350px] h-[500px] bg-[#111] border border-[#C5A358]/30 shadow-2xl flex flex-col rounded-lg overflow-hidden"
                    >
                        <div className="bg-[#4A0E0E] p-4 flex justify-between items-center">
                            <span className="text-[10px] uppercase tracking-widest font-bold">Gela AI Sommelier</span>
                            <button onClick={() => setIsChatOpen(false)}>✕</button>
                        </div>
                        <div className="flex-grow p-6 text-sm text-gray-400">
                            <div className="bg-[#1a1a1a] p-3 rounded-lg text-white">გამარჯობა, მე გელა ვარ. 🍷 რით შემიძლია დაგეხმაროთ?</div>
                        </div>
                        <div className="p-4 bg-black border-t border-white/5">
                            <input type="text" placeholder="ჰკითხეთ გელას..." className="w-full bg-transparent outline-none text-xs" />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            {/* --- NAVBAR (SABOLOOD GASWOREBULI) --- */}
            <nav className="sticky top-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/5 py-4 px-6 md:px-10">
                <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0">

                    {/* მარცხენა მხარე: ლოგო */}
                    <div className="flex items-center justify-between w-full md:w-auto flex-shrink-0">
                        <img src="/logo11.png" alt="Logo" className="h-10 md:h-16 w-auto object-contain" />

                        {/* მობილურზე ღილაკი ლოგოს გვერდითაა */}
                        <div className="md:hidden">
                            <button className="text-[#C5A358] text-[10px] uppercase tracking-widest border border-[#C5A358]/30 px-5 py-2 hover:bg-[#C5A358] hover:text-black transition whitespace-nowrap font-medium">
                                Book Tasting
                            </button>
                        </div>
                    </div>

                    {/* შუა ნაწილი: მენიუ */}
                    <div className="flex justify-center w-full md:w-auto">
                        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 md:gap-10 text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-light text-gray-400">
                            {['Home', 'Collection', 'Heritage', 'Contact'].map(i => (
                                <li key={i} className="hover:text-[#C5A358] cursor-pointer transition whitespace-nowrap">{i}</li>
                            ))}
                        </ul>
                    </div>

                    {/* მარჯვენა მხარე: ღილაკი (მხოლოდ დესკტოპისთვის) */}
                    <div className="hidden md:block flex-shrink-0">
                        <button className="text-[#C5A358] text-[10px] uppercase tracking-widest border border-[#C5A358]/30 px-6 py-2 hover:bg-[#C5A358] hover:text-black transition whitespace-nowrap font-medium">
                            Book Tasting
                        </button>
                    </div>
                </div>
            </nav>

            {/* --- HERO (NO SHADOW, CLEAN IMAGE) --- */}
            <section className="flex flex-col md:relative md:h-[90vh] bg-[#0a0a0a] overflow-hidden">

                {/* სურათი - ჩრდილის გარეშე */}
                <div className="w-full bg-[#0a0a0a] flex items-center justify-center">
                    <img
                        src="/eka.jpg"
                        className="w-full h-auto md:absolute md:inset-0 md:h-full md:object-cover opacity-85 saturate-125 md:object-[center_25%]"
                        alt="Eka Danieli"
                    />
                </div>

                {/* ტექსტი - ჩრდილი მოვაშორეთ, დავამატეთ Drop Shadow მხოლოდ ასოებზე */}
                <div className="relative z-10 px-6 py-12 md:absolute md:bottom-16 md:left-10 space-y-4 max-w-4xl text-left bg-[#0a0a0a] md:bg-transparent">

                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-[#C5A358] uppercase tracking-[0.5em] text-[9px] md:text-[11px] font-medium drop-shadow-md"
                    >
                        Est. 2014 — Premium Kakhetian Wine
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-8xl font-extralight leading-tight drop-shadow-2xl"
                    >
                        Viking Soul <br />
                        <span className="italic font-serif text-[#C5A358]">Georgian Wine</span>
                    </motion.h1>
                </div>
            </section>

            {/* --- MOVING MARQUEE (მორბენალი სტრიქონი) --- */}
            <div className="py-8 bg-[#4A0E0E] overflow-hidden border-y border-[#C5A358]/20 mt-20">
                <div className="animate-marquee-custom">
                    {[...Array(10)].map((_, i) => (
                        <div key={i} className="flex items-center whitespace-nowrap">
                            <span className="text-white text-3xl md:text-5xl font-serif italic mx-10 uppercase tracking-tighter">Danieli Winery</span>
                            <span className="w-2 h-2 rounded-full bg-[#C5A358] flex-shrink-0"></span>
                            <span className="text-white text-3xl md:text-5xl font-serif italic mx-10 uppercase tracking-tighter">Viking Soul</span>
                            <span className="w-2 h-2 rounded-full bg-[#C5A358] flex-shrink-0"></span>
                        </div>
                    ))}
                </div>
            </div>

            {/* --- PHILOSOPHY QUOTE --- */}
            <section className="px-6 py-40 flex flex-col items-center text-center bg-[#0a0a0a]">
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="max-w-4xl mx-auto space-y-8">
                    <span className="text-[#C5A358] text-6xl font-serif">“</span>
                    <h2 className="text-2xl md:text-4xl font-light italic leading-relaxed text-white">
                        ღვინო არ არის უბრალოდ სასმელი, ეს არის მიწის, მზის და ადამიანის თავგადასავალი, რომელიც თითოეულ ბოთლში ცოცხლდება.
                    </h2>
                    <div className="flex items-center justify-center gap-4">
                        <div className="h-[1px] w-8 bg-[#C5A358]/40"></div>
                        <p className="text-[#C5A358] uppercase tracking-[0.4em] text-[9px]">Olaf & Eka — Founders</p>
                        <div className="h-[1px] w-8 bg-[#C5A358]/40"></div>
                    </div>
                </motion.div>
            </section>

            {/* --- WINE COLLECTION --- */}
            <section className="px-10 py-32 bg-[#0a0a0a]">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-1">
                    {wineCollection.map((wine, i) => (
                        <motion.div key={i} onClick={() => setSelectedImg(wine.img)} className="group border border-white/5 p-10 cursor-pointer hover:bg-[#111] transition-all relative">
                            <img src={wine.img} className="w-full h-64 object-contain grayscale group-hover:grayscale-0 transition duration-700" alt={wine.title} />
                            <div className="mt-8">
                                <span className="text-[#C5A358] text-[10px]">{wine.id}</span>
                                <h3 className="text-xl font-light">{wine.title}</h3>
                                <p className="text-gray-500 text-xs font-light">{wine.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* --- ABOUT --- */}
            <section className="px-10 py-32 border-t border-white/5 bg-[#0d0d0d]">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
                    <div className="relative w-full md:w-1/2">
                        <img src="/olaf_eka_qvevri.jpg" className="relative z-10 w-full grayscale hover:grayscale-0 transition duration-700 shadow-2xl" alt="Olaf & Eka" />
                        <div className="absolute -bottom-10 -right-10 bg-[#4A0E0E] p-10 hidden lg:block z-20 shadow-2xl text-white font-bold uppercase tracking-widest text-xl">Danieli</div>
                    </div>
                    <div className="w-full md:w-1/2 space-y-8">
                        <h2 className="text-4xl md:text-5xl font-light">"That Fellow Dane"</h2>
                        <p className="text-gray-400 leading-relaxed italic">წლების წინ, როდესაც ოლაფმა და ეკამ ჯვრისწერა გადაწყვიტეს, ოლაფს მართლმადიდებლურად მონათვლა დასჭირდა. "That Fellow Dane" — ასე შეარქვა მას მოძღვარმა და ასე დაიბადა ბრენდი DANIELI.</p>
                    </div>
                </div>
            </section>

            {/* --- TRADITIONS --- */}
            <section className="px-10 py-32 bg-[#0a0a0a] border-t border-white/5">
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-20 items-center text-left">
                    <div className="w-full md:w-2/3 space-y-8">
                        <span className="text-[#C5A358] uppercase tracking-[0.4em] text-[10px]">8,000 Years History</span>
                        <h2 className="text-4xl font-light italic font-serif">Georgian Viticulture</h2>
                        <p className="text-gray-400 text-base">ქართული მეღვინეობის ფესვები მინიმუმ 8000 წელს ითვლის. დანიელის მარანი ამაყობს, რომ აცოცხლებს ქისის ჯიშს, რომელიც თითქმის გაქრა კომუნისტური პერიოდის დროს.</p>
                    </div>
                    <div className="w-full md:w-1/3 flex flex-col gap-10 opacity-40">
                        <div className="text-center"><p className="text-5xl font-serif italic text-[#C5A358]">II BC</p></div>
                        <div className="text-center"><p className="text-5xl font-serif italic text-[#C5A358]">III BC</p></div>
                        <div className="text-center"><p className="text-5xl font-serif italic text-[#C5A358]">V BC</p></div>
                    </div>
                </div>
            </section>

            {/* --- CONTACT --- */}
            <section className="px-10 py-32 border-t border-white/5 bg-[#0d0d0d]">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20">
                    <div className="w-full md:w-1/3 space-y-4">
                        <h2 className="text-4xl font-light italic font-serif text-[#C5A358]">Contact</h2>
                        <p className="text-gray-500 text-sm">თბილისი, ჰაიდარ აბაშიძის 6<br />+995 599 94 13 20</p>
                    </div>
                    <form ref={form} onSubmit={sendEmail} className="w-full md:w-2/3 grid grid-cols-1 gap-8">
                        <input name="name" type="text" placeholder="Full Name" className="bg-transparent border-b border-white/10 py-4 outline-none focus:border-[#C5A358] transition" />
                        <textarea name="message" rows="4" placeholder="Message" className="bg-transparent border border-white/10 p-6 outline-none focus:border-[#C5A358] transition resize-none"></textarea>
                        <button type="submit" className="bg-[#4A0E0E] py-6 uppercase text-[11px] font-bold tracking-[0.3em] hover:bg-white hover:text-black transition">Send Inquiry</button>
                    </form>
                </div>
            </section>

            {/* --- FLOATING BUTTON --- */}
            <div className="fixed bottom-10 right-10 z-[100]">
                <button onClick={() => setIsChatOpen(!isChatOpen)} className="bg-[#C5A358] text-black px-8 py-4 rounded-full font-bold shadow-2xl hover:scale-110 transition flex items-center gap-3">
                    <span className="text-xs uppercase">{isChatOpen ? 'Close' : 'Ask Gela AI'}</span>
                    <div className="w-2 h-2 bg-black rounded-full animate-pulse"></div>
                </button>
            </div>
        </div>
    );
};

export default DanieliWinery;