import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
    PenTool, 
    TrendingUp, 
    LayoutTemplate, 
    Globe2,
    Award,
    Medal,
    Star 
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const About = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Hero entrance
            gsap.from(".hero-reveal", {
                y: 80,
                opacity: 0,
                duration: 1.4,
                stagger: 0.15,
                ease: 'expo.out',
                delay: 0.2
            });

            // Section reveals with rising effect
            const sections = gsap.utils.toArray('.section-reveal');
            sections.forEach(section => {
                gsap.from(section, {
                    y: 60,
                    scale: 0.98,
                    opacity: 0,
                    duration: 1.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: section,
                        start: "top 90%",
                        toggleActions: "play none none reverse"
                    }
                });
            });

            // Improved Parallax
            const parallaxImages = gsap.utils.toArray('.parallax-image');
            parallaxImages.forEach(img => {
                gsap.to(img, {
                    yPercent: 20,
                    ease: "none",
                    scrollTrigger: {
                        trigger: img.parentElement,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 1 // Adding a bit of smoothness to scrub
                    }
                });
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const team = [
        {
            name: "Julian Vance",
            role: "Chief Architect",
            subtitle: "Founder / CEO",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBnQoIldXlVfbXtEnWqPGUpSeulVrCeHGiWfkvlgR1xncukxlN5xFyvCvK309NIogO0ypOaLyhwvPlOBWZjaqCQQfBKpJq-YKqUFp29Rn-AnLtG5bQ6ve2fTCW3wl9LX90Mzvf9iFiCWwxPvVVTmJggmeLVIPLi0aN4s_JqCc7C6M-hadGWwwYm8GaF2HnZdGJzMzNUXauVVW_FXK29XwJ5fRLRwJpIgzkd4hhrRR-QMEnw-YjgVOGZDK-SZ2NjGxRRIzRr8LQI-1kG"
        },
        {
            name: "Elena Rossi",
            role: "Visual Strategy",
            subtitle: "Creative Director",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBTP8MpWxZPoRnPyndu83-PqU1C65YOaLjpI4g8Y2HBaBSbibUDkkchilET1RYHq4Y8hdPrfUwGKl_BD_X8AdNct70CtfDJERO8xMo4_yLL8_QCs5j89FncdYXNWnRq_oXjK6C4N5fS0L-FKiEb9msjVnAgDEyJm2lpyQtXogXZhPIgzYzAufpWOfnF8F7KWlfHUnZrCBH_EVpEEoI1gqFDEZ_3jrK6MDLINLpFNCbgDCIz7U3HQDNGqK9D3lnrdsTQaRuu_60JoiLs"
        },
        {
            name: "Marcus Thorne",
            role: "Growth Lead",
            subtitle: "Head of Strategy",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuChL3phHjlq_wzWpZeSG52mwudFo1AGNuIJ9p3VGTRocSLz9L5zeCs2YrPla-1OU2Zfx_w3gn0c179c0_mqbv-UBMKqGn4aRT75f_ENpqtvPXpJD1W6ldUswUwTftRkHwQK2WsiwL4y3uTIxB7Mz3RvUeuCaO0YytpehFHSgox2PO_B4PM81nt2SthjxMd-GnxVFaNIk1LCft8gwYOq35d_HHzoIXL7-x2vWb8iXHca4LLblii9vVbYdNgqO0xdYyiE-lo48tl9ZOq5"
        },
        {
            name: "Sarah Chen",
            role: "Technical Architecture",
            subtitle: "Lead Developer",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4s5wdvRLsQ_EE7ACPXZS2R7dldnOgNtoEPItwUSiwQrxWJ38oB4gl_f4V1orgzCQkfBMo8ESZY8EE0vF1L2JVFUe_DLng_lAqLJqyrTpc9vzEL7ImyHTH441Qo_P5XRxVwDrcd1DompNfD3PrKeyybPJq2yh0Z9teB2Thvz2Dfo0wGEUtC9fEQC6aPL1oM6Qm6zv-dp_XZsSHkq5Y0oWolFHX9O2TCYeMaJ5QpJ24mK5yf4mvRJoNxN4Cb32YJZh6wmw0n9sb6RsL"
        }
    ];

    const marketLeadersTestimonials = [
        {
            content: "The team displayed an unparalleled ability to translate our complex vision into a seamless digital journey.",
            name: "Sophia Wright",
            role: "CMO, Zenith Tech"
        },
        {
            content: "Exceeded all KPIs. Our online presence went from a generic template to an industry-leading masterpiece.",
            name: "Thomas Reed",
            role: "Founder, Reed & Co"
        },
        {
            content: "Highly recommended for brands that value substance and aesthetic authority over trends.",
            name: "Linda Mercier",
            role: "Partner, Maison Luxe"
        }
    ];

    return (
        <div ref={containerRef} className="bg-[var(--surface)] overflow-x-hidden min-h-screen">
            
            {/* Hero Section: Vision */}
            <section className="relative px-6 md:px-10 lg:px-20 pt-40 md:pt-48 pb-20 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
                    <div className="lg:col-span-7 z-10">
                        <span className="hero-reveal inline-block px-4 py-1.5 rounded-full bg-[var(--secondary-container)] text-[var(--on-secondary-container)] text-[10px] font-black tracking-widest uppercase mb-8">
                            Our Vision
                        </span>
                        <h1 className="hero-reveal text-5xl md:text-7xl lg:text-[5.5rem] font-headline font-extrabold tracking-tighter text-[var(--primary)] mb-8 leading-[1.05]">
                            Designing the <br /> <span className="text-[var(--tertiary-container)]">Digital Architecture</span> <br /> of Tomorrow.
                        </h1>
                        <p className="hero-reveal text-lg md:text-xl text-slate-500 leading-relaxed max-w-xl font-light">
                            We don't just build websites; we engineer digital environments that command attention and foster trust through intentional design and strategic precision.
                        </p>
                    </div>
                    
                    <div className="lg:col-span-5 relative mt-10 lg:mt-0 hero-reveal">
                        <div className="aspect-[4/5] md:aspect-square rounded-[3rem] overflow-hidden shadow-ambient rotate-3 bg-[var(--surface-container-high)]">
                            <img 
                                className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-1000 scale-105 parallax-image" 
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRGylC477mPIDnxLWCouRoiOtIVU0w007SFndV6oBa6ZxU0EOASvpVLatzcNf_KoYo4OdzqTXxo-g2cEZ-2bvIlqeFJwiFGylShDIRZ7VcwOzqTWkjndUHS3YHvwG3AI_c4H9ng48YifyPJCwPaV46kDJr5ArgPde7iiu8yDeSPQ7lIUunoOHfnztOgyqL37zNVxl0KUzk_PE29Gi1SwSzi3LjBbPanIvbSK_U3n-MTx0__dk0bWdVn0ti95YGIek2kW7z-_zBzPDr"
                                alt="Modern Architectural Office"
                            />
                        </div>
                        <div className="absolute -bottom-10 -left-10 w-48 lg:w-56 aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl -rotate-6 hidden md:block border-4 border-white">
                            <img 
                                className="w-full h-full object-cover" 
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhrJlMEsLQWNguxBAsDBCr49lATbYHnXCXZgSRKsDAchdZqxY31jwhJEfdn_MriynJA-O18Op9nEjTPGyH9QEhgl5h4KqsYlpRRs9p-MEp3KSkqhtJP8fsX3dhoQ1lqI_wHiHYDTpX_nh5Udc134v2Rk6Fd_bw1ErI_U7-OYG0fVjOx9ZaLHjV1qCujVHwyeqyCFnUeq8ZoNPt5NdoH4GKu3iOuIZTVBIak3B7zvhdAdveQookKtXSu32ej7JQtZS5yTe8YvzAbHv0"
                                alt="Architectural Sketches"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* KPI / Stats Section */}
            <section className="bg-[var(--surface-container-low)] py-16 md:py-24 px-6 md:px-10 section-reveal mt-12 md:mt-0">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                        {[
                            { value: "200+", label: "Global Clients", color: "text-[var(--primary)]" },
                            { value: "500%", label: "Average ROI", color: "text-[var(--tertiary-container)]" },
                            { value: "10+", label: "Years Experience", color: "text-[var(--primary)]" }
                        ].map((stat, i) => (
                            <div key={i} className="p-10 bg-white rounded-3xl shadow-ambient border border-slate-100 hover:-translate-y-2 transition-transform duration-500">
                                <h3 className={`text-6xl font-headline font-black mb-4 ${stat.color}`}>{stat.value}</h3>
                                <p className="text-slate-500 font-black uppercase tracking-[0.2em] text-[10px]">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Expertise Section: Bento Grid */}
            <section className="px-6 md:px-10 py-32 md:py-40 max-w-7xl mx-auto section-reveal">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl md:text-5xl font-headline font-extrabold tracking-tight text-[var(--primary)] mb-6">Our Expertise</h2>
                        <p className="text-slate-500 text-lg md:text-xl font-light">We merge architectural principles with digital execution to create authoritative brand identities.</p>
                    </div>
                    <div className="hidden md:block w-24 h-1 bg-[var(--tertiary-fixed-dim)] rounded-full mb-4"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    {/* Large Card: Structural Identity */}
                    <div className="md:col-span-8 group relative overflow-hidden rounded-[3rem] bg-[var(--primary-container)] p-12 text-white shadow-ambient">
                        <div className="relative z-10 flex flex-col h-full justify-between">
                            <div>
                                <PenTool size={40} className="text-[var(--tertiary-fixed-dim)] mb-8" />
                                <h3 className="text-4xl font-headline font-bold mb-6">Structural Identity</h3>
                                <p className="text-white/70 max-w-md text-lg font-light leading-relaxed">
                                    The foundation of every brand. We build robust visual languages that stand the test of time and market shifts.
                                </p>
                            </div>
                            <div className="mt-16">
                                <button className="flex items-center gap-3 font-bold tracking-widest text-[10px] uppercase hover:gap-5 transition-all outline-none">
                                    Learn about our process 
                                    <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                                        &rarr;
                                    </span>
                                </button>
                            </div>
                        </div>
                        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 group-hover:scale-105 transition-transform duration-1000">
                            <img 
                                className="w-full h-full object-cover" 
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7XPXbMrvG8f1oV6NJcYC3pt-MKeu2EQ7Uey1QUVzGQUVprt9v5VV-i60a5LHGcrhV8aEHE4JFJM-Pml49fkRqH00uY_op_BB31Ok6mIhGsuNDMsXavAM1q2AUSxMxjxC9xFQ2tF4sh-TE4pSfkyG6ayKmqpKCFNDKAirQnqn92IZdk5vfr8Y8JuT-tSEuKZ6IbYpUj9ZsNV1hI8eoMANFumRZ4e-W_gu8dtHqKp1YjK1v4cmExmiayFLZudRLj3bP7nr6ZS3UpZ_S"
                                alt="Abstract Lines"
                            />
                        </div>
                    </div>

                    {/* Tall Card: Growth Dynamics */}
                    <div className="md:col-span-4 rounded-[3rem] bg-[var(--surface-container)] p-12 flex flex-col border border-ghost shadow-ambient">
                        <TrendingUp size={40} className="text-[var(--tertiary-container)] mb-8" />
                        <h3 className="text-3xl font-headline font-bold mb-6 text-[var(--primary)]">Growth Dynamics</h3>
                        <p className="text-slate-500 mb-auto leading-relaxed font-light">
                            Data-driven strategies that scale presence while maintaining high-end brand integrity.
                        </p>
                        <div className="mt-12 pt-8 border-t border-slate-300">
                            <ul className="space-y-5">
                                {["Performance Audit", "Conversion Design"].map((item, idx) => (
                                    <li key={idx} className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-[var(--primary)]">
                                        <span className="w-2 h-2 rounded-full bg-[var(--tertiary-fixed-dim)]"></span> 
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Square Card: Asset Curation */}
                    <div className="md:col-span-4 rounded-[3rem] bg-white p-12 shadow-ambient border border-ghost flex flex-col justify-center">
                        <LayoutTemplate size={40} className="text-[var(--tertiary-container)] mb-8" />
                        <h3 className="text-3xl font-headline font-bold mb-6 text-[var(--primary)]">Asset Curation</h3>
                        <p className="text-slate-500 leading-relaxed font-light">
                            High-fidelity content production including editorial photography and cinematic motion graphics.
                        </p>
                    </div>

                    {/* Wide Card: Global Ecosystems */}
                    <div className="md:col-span-8 group relative overflow-hidden rounded-[3rem] bg-white p-12 shadow-ambient border border-ghost">
                        <div className="grid md:grid-cols-2 gap-12 items-center h-full">
                            <div>
                                <Globe2 size={40} className="text-[var(--tertiary-container)] mb-8" />
                                <h3 className="text-3xl font-headline font-bold mb-6 text-[var(--primary)]">Global Ecosystems</h3>
                                <p className="text-slate-500 leading-relaxed font-light">
                                    Seamless multi-platform experiences designed for high-net-worth audiences and enterprise clients.
                                </p>
                            </div>
                            <div className="relative aspect-video md:aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-slate-100">
                                <img 
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAa9AohrIkV9z9hlPe4rVYy2EbNixlAoZPvp-I9D4kDTZ9bkJT0-xUY2DKrFDz2tmJ-tt8l2zoZR1Uh_ErVrCxp8Dqe8d34RK13Q7HIWPeE9nynWAKXREv3xuRcDyQDo-6AcOJMn17Ol119g_y8cfrgAAVM46eEaTF1genfhqq1qqNKfZDgJcpS5eWw9-nfva9G0CruisIFsgyP6SWVq308nebtrZlM636yMjYjJSulr31KpBUF3KKQjBkPYFS8g9SYlxe0mJo0GQvx"
                                    alt="Global Ecosystems Interface"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team / Strategy Section */}
            <section className="py-32 md:py-40 px-6 md:px-10 section-reveal">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-24 text-center">
                        <h2 className="text-5xl md:text-6xl font-headline font-black tracking-tighter mb-8 text-[var(--primary)]">Led by Visionaries</h2>
                        <p className="text-slate-500 max-w-2xl mx-auto text-lg md:text-xl font-light">
                            Our leadership team brings together decades of experience across architecture, digital product design, and luxury marketing.
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                        {team.map((member, i) => (
                            <div key={i} className="group">
                                <div className="aspect-[3/4] md:aspect-[4/5] rounded-[2rem] overflow-hidden mb-8 bg-[var(--surface-container-high)] relative shadow-ambient">
                                    <img 
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 grayscale-[20%]" 
                                        src={member.img} 
                                        alt={member.name} 
                                    />
                                    <div className="absolute inset-0 bg-[#131b2e]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-sm">
                                        <span className="text-white font-black tracking-[0.2em] text-xs uppercase translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                            {member.subtitle}
                                        </span>
                                    </div>
                                </div>
                                <div className="text-center md:text-left">
                                    <h4 className="text-2xl font-headline font-black text-[var(--primary)] mb-2">{member.name}</h4>
                                    <p className="text-slate-400 text-xs uppercase tracking-widest font-black">{member.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Achievement Section */}
            <section className="py-32 px-6 md:px-10 bg-[var(--surface-dim)]/20 section-reveal overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <h2 className="text-5xl font-headline font-black tracking-tighter mb-12 text-[var(--primary)]">Recognized Excellence</h2>
                            <div className="space-y-10">
                                {[
                                    { icon: Award, title: "Webby Awards 2026", desc: "Best Visual Design - Functional & Aesthetics Category" },
                                    { icon: Medal, title: "Awwwards SOTD", desc: "Recognized for Innovation in Architectural Interface Design" },
                                    { icon: Star, title: "Clutch Top Global Agency", desc: "Ranked #1 for Strategic Branding in Digital Luxe" }
                                ].map((award, i) => (
                                    <div key={i} className="flex items-center gap-8 group">
                                        <div className="w-16 h-16 shrink-0 rounded-2xl bg-white shadow-ambient flex items-center justify-center group-hover:scale-110 transition-transform text-[var(--tertiary-container)] border border-slate-100">
                                            <award.icon size={28} />
                                        </div>
                                        <div>
                                            <h4 className="font-headline font-black text-xl mb-2 text-[var(--primary)]">{award.title}</h4>
                                            <p className="text-slate-500 text-sm font-light leading-relaxed">{award.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        
                        <div className="relative mt-12 lg:mt-0">
                            {/* Decorative Blurs */}
                            <div className="absolute -top-20 -right-20 w-80 h-80 bg-[var(--tertiary-fixed-dim)] rounded-full blur-[100px] opacity-20 -z-10"></div>
                            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[var(--on-tertiary-container)] rounded-full blur-[100px] opacity-10 -z-10"></div>
                            
                            <div className="bg-white p-14 rounded-[3rem] shadow-2xl relative z-10 border border-slate-100 flex flex-col gap-10">
                                <blockquote className="text-2xl md:text-3xl font-headline font-bold leading-relaxed italic text-[var(--primary)]">
                                    "The level of strategic depth Architectural Authority brought to our rebranding was transformative. They don't just design; they architect success."
                                </blockquote>
                                <div className="flex items-center gap-5 pt-10 border-t border-slate-100">
                                    <div className="w-16 h-16 rounded-full overflow-hidden bg-slate-200">
                                        <img 
                                            className="w-full h-full object-cover" 
                                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRxbr6KVE6veaFgWRCpoILpdNhQFQJ0AGgZQH7NFLjhBqnif-LfN6Uq6uYNvHLSClvGL8ZxNIR6F6ClZbba4EzLgMBX5GM9LTvonDzOypKRrcZObNLTB43OjcfRPHdHfhXA0KWiOdub5yDZQdlm68GYE98dH7tgoouehH1ilglOHEUIvph9nvV4hfGquQ6LAoUirW9sCNgn-D60KV0Baw4VcOtzrteHqcJlOQL3VAACuxVyEuo9JQGi6xbXOLVNeHuDpYM4XT3Ujzo"
                                            alt="David Hemmings"
                                        />
                                    </div>
                                    <div>
                                        <p className="font-bold text-[var(--primary)] text-lg mb-1">David Hemmings</p>
                                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Director, Avant-Garde Group</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trusted by Market Leaders / Secondary Testimonials */}
            <section className="py-32 px-6 md:px-10 section-reveal bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-24">
                        <h2 className="text-4xl md:text-5xl font-headline font-black tracking-tighter mb-16 text-[var(--primary)]">Trusted by Market Leaders</h2>
                        <div className="flex flex-wrap justify-center gap-10 md:gap-16 grayscale opacity-40 font-headline font-black text-2xl md:text-3xl tracking-tighter mb-24">
                            {["NEXUS CORP", "ALTUS DESIGN", "VELOCITY LTD", "PRISM MEDIA", "URBAN CORE"].map((leader, idx) => (
                                <div key={idx} className="hover:text-[var(--tertiary-container)] transition-colors">{leader}</div>
                            ))}
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {marketLeadersTestimonials.map((review, i) => (
                            <div key={i} className={`p-12 rounded-[3rem] flex flex-col justify-between shadow-ambient ${i === 1 ? 'bg-[var(--surface-container-lowest)] border border-slate-100 scale-105' : 'bg-[var(--surface-container)]'}`}>
                                <p className="text-[var(--on-surface)] leading-relaxed mb-12 text-lg font-light opacity-80">
                                    "{review.content}"
                                </p>
                                <div className="flex items-center gap-5">
                                    <div className="w-12 h-12 rounded-full bg-[#131b2e]/10"></div> {/* Placeholder avatar as per original */}
                                    <div>
                                        <p className="font-bold text-[var(--primary)] text-sm mb-1">{review.name}</p>
                                        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">{review.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    );
};

// export default About; // Removed for named export standardization