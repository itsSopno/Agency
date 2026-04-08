import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BarChart3, Layout, Code2, Check, PenTool, ShieldCheck, Zap } from 'lucide-react';
import CheckoutModal from '../UI/CheckoutModal';

gsap.registerPlugin(ScrollTrigger);

export const Services = () => {
    const containerRef = useRef(null);
    const gridRef = useRef(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedTier, setSelectedTier] = useState(null);

    const handleTierSelect = (tier) => {
        setSelectedTier(tier);
        setIsModalOpen(true);
    };

    useGSAP(() => {
        // Entrance animation for header
            gsap.from(".reveal-text", {
                y: 80,
                opacity: 0,
                duration: 0.8,
                stagger: 0.08,
                ease: 'expo.out',
                delay: 0.1
            });

            // Card entrance animations with ScrollTrigger
            gsap.from(".service-card", {
                y: 60,
                scale: 0.98,
                rotationX: 2,
                opacity: 0,
                duration: 0.8,
                stagger: 0.05,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: gridRef.current,
                    start: "top 90%",
                    toggleActions: "play none none reverse"
                }
            });
    }, { scope: containerRef });

    const pricing = [
        {
            name: "Starter",
            price: "999",
            features: ["Core Brand Strategy", "Monthly Performance Report", "UI/UX Maintenance"],
            highlighted: false
        },
        {
            name: "Growth",
            price: "2,499",
            features: ["Advanced Market Positioning", "Custom Digital Architecture", "Weekly Growth Sprints", "Priority 24/7 Support"],
            highlighted: true
        },
        {
            name: "Premium",
            price: "4,999",
            features: ["Full-Scale Enterprise Solutions", "Dedicated Strategy Lead", "Custom API Integrations", "Unlimited Design Requests"],
            highlighted: false
        }
    ];

    return (
        <div ref={containerRef} className="bg-[var(--surface)] min-h-screen">
            {/* Hero Section */}
            <section className="pt-40 md:pt-48 px-6 md:px-10 pb-20 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start gap-12">
                    <div className="flex-1">
                        <span className="reveal-text block text-[var(--tertiary-container)] text-xs font-bold tracking-[0.3em] uppercase mb-6">
                            The Digital Blueprint
                        </span>
                        <h1 className="reveal-text display-font text-6xl md:text-8xl font-bold text-[var(--primary)] leading-[1] mb-8">
                            Architecting <br />
                            <span className="text-slate-400">Exponential</span> <br />
                            Growth.
                        </h1>
                    </div>
                    <div className="flex-1 md:pt-24 max-w-lg">
                        <p className="reveal-text text-lg md:text-xl text-[var(--on-surface)] opacity-70 leading-relaxed font-light">
                            We move beyond standard agency tropes to build high-performance digital environments. Our solutions are designed for authority, trust, and aggressive scalability.
                        </p>
                    </div>
                </div>
            </section>

            {/* Asymmetric Service Grid */}
            <section className="px-6 md:px-10 pb-32 max-w-7xl mx-auto">
                <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    
                    {/* Strategic Brand Architecture - Large Card */}
                    <div className="service-card md:col-span-8 bg-[var(--surface-container-lowest)] rounded-3xl p-10 md:p-12 shadow-ambient border-ghost relative overflow-hidden group">
                        <div className="relative z-10 flex flex-col h-full justify-between">
                            <div className="flex flex-col gap-6">
                                <div className="w-12 h-12 bg-[var(--secondary-container)] rounded-lg flex items-center justify-center text-[var(--tertiary-container)]">
                                    <PenTool size={24} />
                                </div>
                                <h3 className="display-font text-4xl font-bold text-[var(--primary)] leading-tight">
                                    Strategic Brand <br /> Architecture
                                </h3>
                                <p className="text-[var(--on-secondary-container)] text-lg max-w-md">
                                    Defining your market dominance through comprehensive visual identity and tonal positioning that commands attention.
                                </p>
                            </div>
                            <div className="mt-12 w-full h-48 bg-slate-100 rounded-2xl overflow-hidden relative">
                                <div className="absolute inset-0 bg-gradient-to-tr from-slate-200 to-transparent opacity-50"></div>
                                <div className="flex h-full items-center justify-around px-8">
                                    {[1,2,3,4,5].map(i => (
                                        <div key={i} className={`w-8 h-${i*8 + 16} bg-white rounded-t-sm shadow-sm transition-transform duration-700 group-hover:scale-y-110`} style={{height: `${i*10 + 20}%`}}></div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Performance Analytics - Dark Card */}
                    <div className="service-card md:col-span-4 bg-[var(--primary-container)] rounded-3xl p-10 md:p-12 shadow-ambient text-white flex flex-col justify-between">
                        <div className="flex flex-col gap-6">
                            <div className="w-12 h-12 bg-[var(--tertiary-container)] rounded-lg flex items-center justify-center">
                                <BarChart3 size={24} />
                            </div>
                            <h3 className="display-font text-3xl font-bold leading-tight">
                                Performance <br /> Analytics
                            </h3>
                            <p className="text-white/60 text-base leading-relaxed">
                                Data-driven insights that turn user behavior into actionable growth levers for your digital ecosystem.
                            </p>
                        </div>
                        <ul className="mt-12 flex flex-col gap-5">
                            {["Real-time Dashboard", "Conversion Audits", "Predictive Scaling"].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-xs font-bold tracking-widest uppercase text-white/80">
                                    <div className="w-4 h-4 rounded-full border border-white/20 flex items-center justify-center p-1">
                                        <div className="w-full h-full bg-[var(--tertiary-container)] rounded-full"></div>
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* UI/UX Craft - Medium/Small Card */}
                    <div className="service-card md:col-span-4 bg-[var(--surface-container)] rounded-3xl p-10 md:p-12 shadow-ambient border-ghost group">
                        <div className="flex flex-col gap-6">
                            <div className="w-12 h-12 bg-[var(--surface-container-high)] rounded-lg flex items-center justify-center text-[var(--primary)]">
                                <Layout size={24} />
                            </div>
                            <h3 className="display-font text-2xl font-bold">UI/UX Craft</h3>
                            <p className="text-[var(--on-surface)] opacity-60 text-base">
                                Interface design that prioritizes frictionless conversion through editorial aesthetics.
                            </p>
                        </div>
                    </div>

                    {/* Engineering Excellence - Blue Card */}
                    <div className="service-card md:col-span-8 bg-[var(--tertiary-fixed-dim)] rounded-3xl p-10 md:p-12 shadow-ambient border-ghost flex flex-col md:flex-row gap-10 items-center overflow-hidden">
                        <div className="flex flex-col gap-6 flex-1">
                            <h3 className="display-font text-3xl font-bold text-[var(--primary)]">Engineering Excellence</h3>
                            <p className="text-[var(--primary)] opacity-70 text-lg">
                                Robust, secure, and lightning-fast deployment on modern infrastructure.
                            </p>
                        </div>
                        <div className="w-full md:w-64 h-40 bg-white/40 rounded-2xl p-6 relative">
                            <div className="flex gap-2 mb-4">
                                <div className="w-2 h-2 rounded-full bg-white/60"></div>
                                <div className="w-2 h-2 rounded-full bg-white/60"></div>
                                <div className="w-2 h-2 rounded-full bg-white/60"></div>
                            </div>
                            <Code2 size={40} className="text-white/80 absolute right-6 bottom-6" />
                        </div>
                    </div>

                </div>
            </section>

            {/* Investment Tiers */}
            <section className="px-6 md:px-10 pb-32 bg-[var(--surface-container-lowest)] py-32">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-24">
                        <h2 className="display-font text-5xl md:text-6xl font-bold text-[var(--primary)] mb-6">Investment Tiers</h2>
                        <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto font-light">
                            Scalable solutions designed for every stage of your authority journey.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
                        {pricing.map((tier, idx) => (
                            <div key={idx} 
                                className={`flex flex-col p-10 rounded-3xl transition-all duration-500 ${
                                    tier.highlighted 
                                    ? 'bg-[var(--primary)] text-white shadow-2xl scale-105 z-10' 
                                    : 'bg-white border border-slate-100 shadow-ambient text-[var(--primary)] hover:border-slate-300'
                                }`}
                            >
                                {tier.highlighted && (
                                    <span className="self-end bg-[var(--tertiary-container)] text-white text-[10px] uppercase font-black tracking-widest px-3 py-1 rounded-full mb-6">Most Popular</span>
                                )}
                                <h4 className={`text-sm uppercase tracking-widest font-bold mb-8 ${tier.highlighted ? 'text-white/60' : 'text-slate-400'}`}>
                                    {tier.name}
                                </h4>
                                <div className="flex items-baseline gap-1 mb-12">
                                    <span className="text-3xl font-bold">$</span>
                                    <span className="text-6xl display-font font-bold">{tier.price}</span>
                                    <span className={`text-sm tracking-widest uppercase ml-2 ${tier.highlighted ? 'text-white/40' : 'text-slate-400'}`}>/mo</span>
                                </div>
                                <ul className="flex flex-col gap-6 mb-16 flex-1">
                                    {tier.features.map((feature, fIdx) => (
                                        <li key={fIdx} className="flex items-center gap-4 text-sm font-medium">
                                            <div className={`w-5 h-5 rounded-full flex items-center justify-center p-1 ${tier.highlighted ? 'bg-[var(--tertiary-container)] text-white' : 'bg-slate-100 text-slate-400'}`}>
                                                <Check size={12} strokeWidth={4} />
                                            </div>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <button 
                                    onClick={() => handleTierSelect(tier)}
                                    className={`w-full py-5 rounded-2xl font-bold tracking-widest uppercase text-xs transition-all duration-300 ${
                                        tier.highlighted 
                                        ? 'bg-[var(--tertiary-container)] text-white hover:bg-sky-500' 
                                        : 'bg-white border border-slate-200 text-slate-900 hover:bg-slate-50'
                                    }`}
                                >
                                    Choose {tier.name}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Ready to Build CTA */}
            <section className="px-6 md:px-10 pb-32 mt-32 max-w-7xl mx-auto">
                <div className="bg-[var(--secondary-container)] rounded-[3rem] p-16 md:p-32 text-center flex flex-col items-center shadow-ambient relative overflow-hidden">
                    {/* Decorative Background Elements */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--surface-container-lowest)] rounded-full blur-[120px] opacity-40 -translate-y-1/2 translate-x-1/2 "></div>

                    <h2 className="display-font text-5xl md:text-[5rem] font-bold text-[var(--primary)] leading-[1] relative z-10 mb-8">
                        Ready to Build <br /> Your Authority?
                    </h2>
                    <p className="text-lg md:text-xl text-[var(--on-secondary-container)] max-w-2xl relative z-10 mb-12 font-light">
                        Join the ranks of market leaders who prioritize architectural precision in their digital presence.
                    </p>
                    <div className="flex flex-col md:flex-row gap-6 relative z-10">
                        <Link to="/contact" className="bg-[var(--primary)] text-white px-12 py-5 rounded-2xl hover:scale-105 transition-transform font-bold tracking-widest uppercase text-xs shadow-ambient">
                            Start a Project
                        </Link>
                        <Link to="/contact" className="bg-white text-[var(--primary)] px-12 py-5 rounded-2xl hover:scale-105 transition-transform font-bold tracking-widest uppercase text-xs border border-transparent hover:border-slate-200">
                            Schedule a Call
                        </Link>
                    </div>
                </div>
            </section>

            {/* Integration of the Checkout Modal */}
            <CheckoutModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                selectedTier={selectedTier} 
            />
        </div>
    );
};
