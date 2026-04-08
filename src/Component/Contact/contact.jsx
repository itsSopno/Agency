import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
    Mail, 
    Phone, 
    Calendar, 
    MapPin, 
    ArrowRight, 
    ArrowUpRight,
    Navigation
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Contact = () => {
    const containerRef = useRef(null);
    const [formStatus, setFormStatus] = useState('idle'); // idle, sending, success

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Hero entrance
            gsap.from(".hero-reveal", {
                y: 50,
                opacity: 0,
                duration: 1.2,
                stagger: 0.1,
                ease: 'power4.out',
                delay: 0.2
            });

            // Grid items staggered reveal
            gsap.from(".grid-item", {
                y: 60,
                opacity: 0,
                duration: 1.2,
                stagger: 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: ".grid-container",
                    start: "top 90%",
                    toggleActions: "play none none reverse"
                }
            });

            // Pulse animation for map marker
            gsap.to(".map-pulse", {
                scale: 2.5,
                opacity: 0,
                duration: 2,
                repeat: -1,
                ease: "power2.out"
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormStatus('sending');
        // Simulate API call
        setTimeout(() => {
            setFormStatus('success');
            setTimeout(() => setFormStatus('idle'), 5000);
        }, 1500);
    };

    return (
        <div ref={containerRef} className="bg-[var(--surface)] overflow-x-hidden min-h-screen">
            
            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20 pt-40 md:pt-48 pb-20">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
                    <div className="max-w-3xl">
                        <span className="hero-reveal inline-block px-4 py-1.5 rounded-full bg-[var(--secondary-container)] text-[var(--on-secondary-container)] text-[10px] font-black tracking-widest uppercase mb-8">
                            Connect with excellence
                        </span>
                        <h1 className="hero-reveal text-5xl md:text-7xl lg:text-8xl font-headline font-extrabold tracking-tighter text-[var(--primary)] leading-[0.95] mb-4">
                            Let's build your <br /> 
                            <span className="text-[var(--on-tertiary-container)]">digital foundation.</span>
                        </h1>
                    </div>
                    <div className="hero-reveal pb-2 max-w-sm">
                        <p className="text-xl text-slate-500 font-light leading-relaxed">
                            Precision-engineered strategies for brands that demand authority in the digital landscape.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Content Area */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-8 grid-container pb-32">
                
                {/* Contact Form Card */}
                <div className="lg:col-span-7 bg-white p-10 md:p-16 rounded-[3rem] shadow-ambient border border-ghost grid-item">
                    <h2 className="text-4xl font-headline font-black mb-10 tracking-tighter text-[var(--primary)]">Project Inquiry</h2>
                    
                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Full Name</label>
                                <input 
                                    required 
                                    className="w-full bg-[var(--surface-container-high)] border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[var(--tertiary-fixed-dim)] focus:bg-white transition-all placeholder:text-slate-300" 
                                    placeholder="John Doe" 
                                    type="text" 
                                />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Email Address</label>
                                <input 
                                    required 
                                    className="w-full bg-[var(--surface-container-high)] border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[var(--tertiary-fixed-dim)] focus:bg-white transition-all placeholder:text-slate-300" 
                                    placeholder="john@authority.com" 
                                    type="email" 
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Company Website</label>
                                <input 
                                    className="w-full bg-[var(--surface-container-high)] border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[var(--tertiary-fixed-dim)] focus:bg-white transition-all placeholder:text-slate-300" 
                                    placeholder="https://example.com" 
                                    type="url" 
                                />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Inquiry Type</label>
                                <select className="w-full bg-[var(--surface-container-high)] border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[var(--tertiary-fixed-dim)] focus:bg-white transition-all text-slate-500 font-light">
                                    <option>Strategic Brand Partnership</option>
                                    <option>Digital Architecture & Development</option>
                                    <option>Growth & Performance Marketing</option>
                                    <option>Bespoke Design System</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Project Brief</label>
                            <textarea 
                                required 
                                className="w-full bg-[var(--surface-container-high)] border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[var(--tertiary-fixed-dim)] focus:bg-white transition-all placeholder:text-slate-300 min-h-[160px]" 
                                placeholder="Tell us about your architectural objectives..." 
                                rows="5"
                            ></textarea>
                        </div>

                        <button 
                            disabled={formStatus === 'sending'}
                            className={`w-full md:w-auto px-12 py-5 font-headline font-black text-xs uppercase tracking-[0.2em] rounded-2xl transition-all flex items-center justify-center gap-3 ${
                                formStatus === 'success' 
                                ? 'bg-green-500 text-white' 
                                : 'bg-[var(--primary)] text-white hover:bg-[var(--primary-container)] shadow-ambient'
                            }`}
                        >
                            {formStatus === 'idle' && <>Send Message <ArrowRight size={18} /></>}
                            {formStatus === 'sending' && "Processing..."}
                            {formStatus === 'success' && "Message Received"}
                        </button>
                    </form>
                </div>

                {/* Side Info Cluster */}
                <div className="lg:col-span-5 flex flex-col gap-8">
                    
                    {/* Direct Contact Card */}
                    <div className="bg-[var(--surface-container)] p-12 lg:p-14 rounded-[3rem] flex-1 border border-ghost shadow-ambient grid-item">
                        <h3 className="text-3xl font-headline font-black mb-10 tracking-tighter text-[var(--primary)]">Direct Channels</h3>
                        <div className="space-y-10">
                            <div className="flex items-start gap-6 group">
                                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-[var(--on-tertiary-container)] shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Architectural Inquiry</p>
                                    <a className="text-xl font-headline font-bold text-[var(--primary)] hover:text-[var(--on-tertiary-container)] transition-colors" href="mailto:hello@arch-auth.com">
                                        hello@arch-auth.com
                                    </a>
                                </div>
                            </div>
                            
                            <div className="flex items-start gap-6 group">
                                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-[var(--on-tertiary-container)] shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Speak with a Partner</p>
                                    <a className="text-xl font-headline font-bold text-[var(--primary)] hover:text-[var(--on-tertiary-container)] transition-colors" href="tel:+15550123456">
                                        +1 (555) 012-3456
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Consultation CTA Card */}
                    <div className="bg-[var(--primary-container)] text-white p-12 lg:p-14 rounded-[3rem] relative overflow-hidden group shadow-ambient grid-item">
                        <div className="relative z-10">
                            <h3 className="text-3xl font-headline font-black mb-4 tracking-tighter">Strategy Consultation</h3>
                            <p className="text-white/60 mb-10 text-lg font-light leading-relaxed">
                                Book a 30-minute introductory call to discuss your brand's digital evolution.
                            </p>
                            <a className="inline-flex items-center gap-3 text-[var(--tertiary-fixed-dim)] font-black uppercase tracking-widest text-xs group/link transition-all" href="#">
                                Schedule session
                                <Calendar size={18} className="group-hover/link:translate-x-1 transition-transform" />
                            </a>
                        </div>
                        {/* Decorative background element */}
                        <div className="absolute -right-16 -bottom-16 opacity-5 scale-150 rotate-12 transition-transform duration-[2s] group-hover:scale-125 group-hover:rotate-0">
                            <Navigation size={300} strokeWidth={0.5} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Location & Map Section */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20 mb-32 grid-container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    
                    {/* Address Card */}
                    <div className="lg:col-span-4 bg-[var(--surface-container-low)] p-12 lg:p-14 rounded-[3rem] border-l-8 border-[var(--tertiary-fixed-dim)] shadow-ambient flex flex-col justify-between grid-item">
                        <div>
                            <h3 className="text-3xl font-headline font-black mb-8 tracking-tighter text-[var(--primary)]">Our Studio</h3>
                            <p className="text-xl text-slate-500 font-light leading-relaxed mb-10">
                                1200 Innovation Parkway,<br />
                                Suite 400, Floor 12<br />
                                San Francisco, CA 94105
                            </p>
                        </div>
                        <a 
                            href="https://maps.google.com" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 text-[var(--primary)] font-black uppercase tracking-widest text-xs group"
                        >
                            Get Directions
                            <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </a>
                    </div>

                    {/* Architectural Map Simulation */}
                    <div className="lg:col-span-8 rounded-[3rem] overflow-hidden relative min-h-[450px] shadow-ambient border border-ghost group grid-item">
                        <img 
                            alt="Studio location map" 
                            className="w-full h-full object-cover grayscale brightness-[0.85] contrast-[1.1] transition-all duration-1000 group-hover:scale-105" 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAA3lHw14ixBDrSHHMOzyJdl9_rRvSW4Xzu5rpeD6d4jBDNfl3D4q9VDIM65BP01cCoCZmJg14gMRISUdLJUghLloql3k_W6hsNfl_yXWke_fFluhDkEkpB50M4i54VydGE_2yD1zXDp7rlFp73yUZHWJLy1B3vULpkx151oMUEHxYg5xS6e9bXMk7DUrjsaFSalj5RIv7Kp8mRT7aGLQ3MdLM9pwVdlS11IVuvfk5VjmNzWkpP72faokjC1ohK6bA6FrbEHVzb8A_C" 
                        />
                        {/* Map Overlay and Branding */}
                        <div className="absolute inset-0 bg-[var(--primary-container)]/5 pointer-events-none"></div>
                        
                        {/* Custom Marker */}
                        <div className="absolute top-[45%] left-[55%] -translate-x-1/2 -translate-y-1/2">
                            <div className="relative group/marker">
                                <div className="map-pulse absolute inset-0 bg-[var(--primary)] rounded-full"></div>
                                <div className="w-14 h-14 bg-[var(--primary)] rounded-full flex items-center justify-center relative z-10 shadow-[0_0_30px_rgba(0,0,0,0.3)] group-hover/marker:scale-110 transition-transform cursor-pointer">
                                    <MapPin size={24} className="text-white" />
                                </div>
                                {/* Marker Label */}
                                <div className="absolute top-16 left-1/2 -translate-x-1/2 bg-white px-5 py-2.5 rounded-xl shadow-2xl border border-slate-100 whitespace-nowrap opacity-0 group-hover/marker:opacity-100 translate-y-2 group-hover/marker:translate-y-0 transition-all duration-300">
                                    <p className="text-xs font-black text-[var(--primary)] uppercase tracking-wider">The Innovation Studio</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
