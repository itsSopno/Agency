import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { 
    ArrowRight, 
    Code2, 
    LineChart, 
    MousePointerClick, 
    ShieldCheck, 
    DraftingCompass, 
    Users2, 
    Star
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Home = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Hero entrance
            gsap.from(".hero-reveal", {
                y: 80,
                opacity: 0,
                duration: 1.4,
                stagger: 0.15,
                ease: 'expo.out', // More elegant easing
                delay: 0.2
            });

            // Headline word-based reveal
            gsap.from(".headline-word", {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.05,
                ease: 'power4.out',
                delay: 0.4
            });

            // Section reveals with rising effect
            const sections = gsap.utils.toArray('.section-reveal');
            sections.forEach(section => {
                gsap.from(section, {
                    y: 60,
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

            // Stats cards floating animation (Refined)
            gsap.to(".stats-card", {
                y: -15,
                rotation: 2,
                duration: 2.5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const logos = [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAQoBVG6PMk3TaErXVIRPi2sVsS-qJ2hFFjjRRaV9ZtvcZBDeSTxwn_Raw9I5HQ_H0Einwa7BmR1ZQC4cVMN5LI41Zqwl4GKJS9pzdNBGo7plJO6rSfCwZyXCXt4IcquKuyphdYfPBimMAIj-HKoseZwVRx9gCjDOnwBv65Q16fPBdnQ6nWoOQdM5Zkv6HHu5aGVjmhgVGvT-w2VAjEbKkM6OXAD4V1xyBQM6wDZlG7JwGtQp5q1TqpZ6oOhjXUrHXfvbSlHbWy6OHZ",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDXwAJ_WS9rV3mrL8duzovSCRzVteIDSp6xbhcewwtIT_Vi9hrjC2Q9R3BunNMW1BU-Z_Aenf40PNl7WQwVCkDjw5xLlTfxFzqBbbxAdt707YwSrrtD0BHxMrBHDDYTCX2McRpDZ2VVAJWm3A4vbglOmuKdD90_rGvepwPs7WykDt7yn2PWAPjQ2lNLvmAaER75JgyoeQlrcVIFbxlAdwC-dXNMcjCX8L4IFkFzRMp-r__r-57hfB8vwbFeTbRkWLfzljHa-NewySkp",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAzrYhJxyWTZ0DjucSAfQ8dp2vx2HLpNVkgCKKNzxt3t4mUmQdxHu_X7P-PyeEXbeNj93uJPzl-JnEMssbm7my__cdTx8i1345cCAfRRNDHzM0S1Iqb_0fwYDTKF2ALak3OpCJnqeV3647wehyvQ3vw2-_d8y9cYBbGNsuG3_spV-9UNY8zPDW9DhAD1CegPwLRq_u7tpy13vR4ixOQnBqGbl8C4gDR5NOwnyEWKQgApfe3dW64EFdW1pRdNtTbh14uqjIXOsrwapFi",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCjbuF6TRSDIvNOv5FeiCMTJTkG0XHCf6sVV-aMGrDkmzV_XkQcDH_bgU5A8BE7N3tCF4-bnlS97BXoubfgegUtz2H_gID3QuF82bmM6vvjmsiqF4hrke3kNc-OUmXl5pvJnVvEdezLXm9kyIygmwi9gwXuPo-KVIXHR9lVN6wISlnw_IebZlAfHb3gnWbEtc7kQx29SrFay77RdZ8604OjnVcCCn6uOJpeNsMzBk4UPBo8BIBfB8DFUEC_JJ1orMjcUsfjQXRhkrXa",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCPirHpOMYTI_jEQucXY_IzAZq-26zDfzgMlC0QYLmLaL48gvaPhEUgjS-DJDVtiKNb1VmN4hGnBWdvb9zzmLPO_GVN02dK_g79Y1u-U9HY4iVu8j_z2QMcp6eU11px1Uqd1fC9YjPUZN77JmrxmuFGLrzOWXL2shGhUod9z94pkYtF2AHqOU6Z61YuYcjO0FNZ-6J0LyLRH3lO8-PaHgyzOHnXMWRH89ANDemQmRdkhhk1ZxwM-qzD2JG7FkVTQe3hBN1m1v5A-_QX"
    ];

    const testimonials = [
        {
            name: "Marcus Sterling",
            role: "CEO, NexaCorp",
            content: "Architectural Authority didn't just build us a website; they constructed a digital fortress that tripled our conversion rate in six months.",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_mZ4DYxmQXpi28uS7Y_RNojuVMGPdbCbTeDiAtAunIGwmYfd-icytuWD-eJL7pHxhfg0CRr8ahGUNJEqCPlYWVIr29sem-az63Z_r8nkXean3Y8mAqGTDIBXkldvbNrV57B8EYAe2JEa-D4sfHPS3sNIX_aOxBlDxL2l5VlOfNaAC_9e3n2DjyCdwT3x4fUat-sOlH0wm9GJ6oZ442fJ0ANDVMME0kdLpXdcPBNQnJgolQ8ix4NAXpZAwYHsadM2kD0lB12EebIaO"
        },
        {
            name: "Elena Rodriguez",
            role: "Founder, Bloom Media",
            content: "The technical SEO strategy they implemented was transformative. Our organic traffic skyrocketed within the first quarter.",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBzm9ZZZ2j9Be2Bf4JtBjrCL9XcNU0TJhWIoUn-5lQNWtUmkYu_aTkGFVK0SR35olKrp1L8h2khB0O4uZvYhLF7BPxP8R-b3tWwsjnySL0ZvRjvIv7io7kFxwA7KL3UIMYsZilqqUk5k11qTwCTh-Kh9VpXc7dGyI5DNBDZFh9BbdVj9kHMFJsDoMuUlmJ_uFQkkVl5EDh0fBkLbQ7M_6TX4OTwMfCCkwFu7nij9_VzaNtCxl8eG6VQPHBerpf2WHs7lZa-XIPHv1zG"
        },
        {
            name: "Julian Vance",
            role: "Director, Vance Logistics",
            content: "Data-driven is an understatement. Their advertising campaigns are the most efficient we've seen in a decade of business.",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfdAQQbWtvn6uXzUlFGa5PFXSA66YWfcFNxiz2upPJaHMCSBKCupvxf_7RLuNLSbY5Q7JLwiqK0Zs64YoKRHRdqMME59x8eLucwwl_XDLIa6-Pb2c370sJyHujp0-ZDQhhuIdR1Dgp3nQbLy3O60pGiyjtxezdMS1V_Nu1MKC9UBqbFD8hdjZLnfBc_s78xA5y_CQLm7cHVFS1mQDIT6q53zxrxSUFHf-mrwb7ZPNZXYbIK-EMI8b4UUnk_fYIEvqx0vTX5xvc9oFd"
        }
    ];

    return (
        <div ref={containerRef} className="bg-[var(--surface)] overflow-x-hidden">
            
            {/* Hero Section */}
            <section className="hero-section relative min-h-screen flex items-center pt-20 overflow-hidden px-6 md:px-10 lg:px-20">
                <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-7 z-10">
                        <div className="hero-reveal inline-flex items-center px-4 py-1.5 rounded-full bg-[var(--secondary-container)] text-[var(--on-secondary-container)] text-xs font-bold tracking-widest uppercase mb-8">
                            Growth Oriented Agency
                        </div>
                        <h1 className="hero-reveal display-font font-extrabold text-6xl md:text-8xl text-[var(--primary)] leading-[1] tracking-tighter mb-8">
                            {["Driving", "Growth", "Through"].map((word, i) => (
                                <span key={i} className="headline-word inline-block mr-4">{word}</span>
                            ))}
                            <br />
                            <span className="text-[var(--tertiary-container)]">
                                {["Digital", "Excellence"].map((word, i) => (
                                    <span key={i} className="headline-word inline-block mr-4">{word}</span>
                                ))}
                            </span>
                        </h1>
                        <p className="hero-reveal text-lg md:text-xl text-[var(--on-surface)] opacity-70 max-w-xl mb-12 leading-relaxed font-light">
                            We help brands scale with data-driven strategies and cutting-edge design. Experience the intersection of architectural precision and digital innovation.
                        </p>
                        <div className="hero-reveal flex flex-wrap gap-6">
                            <Link to="/contact" className="bg-[var(--primary)] text-white px-10 py-5 rounded-2xl font-bold transition-transform hover:scale-105 shadow-ambient flex items-center gap-2 tracking-widest uppercase text-xs">
                                Start Your Project
                                <ArrowRight size={16} />
                            </Link>
                            <Link to="/services" className="bg-[var(--surface-container-high)] text-[var(--primary)] px-10 py-5 rounded-2xl font-bold transition-transform hover:scale-105 tracking-widest uppercase text-xs">
                                View Services
                            </Link>
                        </div>
                    </div>
                    
                    <div className="lg:col-span-5 relative h-[500px] lg:h-[700px] hidden lg:block hero-reveal">
                        <div className="absolute inset-0 bg-gradient-to-tr from-[var(--secondary-container)] to-transparent rounded-[3rem] transform rotate-3 opacity-20"></div>
                        <img 
                            className="hero-parallax absolute inset-0 w-full h-full object-cover rounded-[3rem] shadow-ambient z-0 grayscale-[20%]" 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmSTy5cA153-z96yQgr0P0rFeZb2HNTB_nptL0v9ZOail2L9vjnxIK7EMd7Yy1-cd2lRZpv9v_yw-weme2HB6rOj3UONEG3cQrkhUQ36CmJv9Vc8Fy3CPIRvuDt3UtOsGheuTFmzKW6_kINEHFwsOXTztru8D2xJKbgq8A1qIdpRWFn7lbNkeu-uADdpyonFx3Ue97w9Tgh63ElCViKzteT4xZmEqakpi75SiLBTlEf7ZIt0BU_s5nS4mWekC4r3cN88lug6KqIEUL" 
                            alt="Agency Workspace"
                        />
                        <div className="stats-card absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 max-w-[220px]">
                            <p className="text-4xl font-black text-[var(--primary)] display-font tracking-tighter mb-1">140%</p>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-none">Avg. Revenue Growth</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Logo Section */}
            <section className="py-24 section-reveal">
                <div className="max-w-7xl mx-auto px-8">
                    <p className="text-center text-slate-400 font-bold text-[10px] uppercase tracking-[0.3em] mb-12">Trusted by industry leaders</p>
                    <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                        {logos.map((logo, i) => (
                            <img key={i} src={logo} alt="Partner Logo" className="h-8 w-auto" />
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Bento Grid */}
            <section className="py-32 section-reveal bg-[var(--surface-container-lowest)]">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
                        <div className="max-w-2xl">
                            <h2 className="display-font font-black text-5xl md:text-6xl tracking-tighter mb-8 leading-tight text-[var(--primary)]">
                                Mastering the Digital <br /> Landscape.
                            </h2>
                            <p className="text-slate-500 text-lg md:text-xl font-light">
                                We deliver specialized expertise across the core pillars of digital growth, ensuring every touchpoint is optimized for performance.
                            </p>
                        </div>
                        <Link to="/services" className="text-[var(--tertiary-container)] font-bold flex items-center gap-2 group border-b border-transparent hover:border-[var(--tertiary-container)] pb-1 transition-all">
                            Explore all services
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                        {/* Web Development */}
                        <div className="md:col-span-8 bg-[var(--surface)] p-12 rounded-[3rem] flex flex-col justify-between group hover:shadow-ambient transition-all duration-500 border-ghost overflow-hidden relative min-h-[450px]">
                            <div className="z-10">
                                <Code2 size={48} className="text-[var(--tertiary-container)] mb-8" />
                                <h3 className="text-4xl display-font font-bold mb-6 text-[var(--primary)]">Web Development</h3>
                                <p className="text-slate-500 text-lg max-w-sm font-light leading-relaxed">
                                    Building high-performance, scalable web ecosystems using the latest modern stacks and architectural patterns.
                                </p>
                            </div>
                            <div className="absolute right-0 bottom-0 w-2/3 h-1/2 bg-[var(--surface-container-high)] rounded-tl-[3rem] opacity-20 group-hover:opacity-40 transition-opacity"></div>
                        </div>

                        {/* Search Excellence */}
                        <div className="md:col-span-4 bg-[var(--primary-container)] p-12 rounded-[3rem] flex flex-col justify-between text-white group hover:shadow-ambient transition-all duration-500 min-h-[450px]">
                            <LineChart size={48} className="text-[var(--tertiary-fixed-dim)] mb-8" />
                            <div>
                                <h3 className="text-3xl display-font font-bold mb-6">Search Excellence</h3>
                                <p className="text-white/60 text-base leading-relaxed mb-8">
                                    Dominating rankings through technical precision and authoritative content strategies.
                                </p>
                                <ul className="space-y-4">
                                    {["Technical Audits", "Content Velocity"].map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--tertiary-fixed-dim)]">
                                            <ShieldCheck size={14} strokeWidth={3} />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Advertising */}
                        <div className="md:col-span-12 bg-[var(--surface-container-high)] p-12 md:p-16 rounded-[3rem] grid grid-cols-1 lg:grid-cols-2 gap-12 items-center group overflow-hidden relative min-h-[400px]">
                            <div>
                                <MousePointerClick size={48} className="text-[var(--tertiary-container)] mb-8" />
                                <h3 className="text-4xl display-font font-bold mb-6 text-[var(--primary)]">Online Advertising</h3>
                                <p className="text-slate-500 text-lg font-light leading-relaxed mb-10">
                                    Precision-targeted campaigns designed to maximize ROI and capture high-intent audiences at the exact moment of decision.
                                </p>
                                <Link to="/services" className="bg-white text-[var(--primary)] px-8 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest shadow-sm hover:shadow-md transition-shadow inline-block">
                                    View Ad Strategies
                                </Link>
                            </div>
                            <div className="relative h-64 lg:h-80 w-full overflow-hidden rounded-[2rem]">
                                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2a5SVutdFEf2HtZ1A0pJuuf2YPQBQuS0NwzmFIsQ3BEn5yjZS-f5bwvK1F4YqtYTbgqhi-dvq9UY7nUPsPBsswcs1JABo4wZy4TagLGXwTK89yavx-sKhGeZfzK9lj55nQg-U8zyAXu_OpC0f6gJONApSGPC9hbOzbawoBoYefFVcMAu8dO6hKLd5bDZZVjXc-PNtwiOXeh0IFQI8Hp9J4M2B_YHRY5gi-Ma_dyObOufcKZyu-mTL3ff55Br3ZL9_SFouXDwufWXc" 
                                     alt="Data Visualization" 
                                     className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000 grayscale-[40%]" 
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Growth Engineering Section */}
            <section className="py-32 section-reveal">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                        <div className="relative">
                            <div className="absolute -top-12 -left-12 w-64 h-64 bg-[var(--secondary-container)] rounded-full blur-[120px] opacity-20"></div>
                            <img 
                                className="rounded-[3.5rem] shadow-ambient relative z-10 aspect-[4/5] object-cover grayscale-[20%]" 
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBESArOzMRi5vXEA8tQiMomLl-xlYIMUAhYy4wkDZUzycSI-wXKWkcfrvw-AvzI8ihxC5605no3kZDWnTLd_KtZ5VXRYJsbyqvmNMCcBzUPi2Y1Fc-Cl4pELlbahPpG_9GDLGsY29U9r8mfzhjtT6RKE-zak4mPdVo6IAy6dwHRWWi0o23RQ3TMnhdxDRUcf37KI6p8RIeTr9qAOKZqdVZsODyc585JfBu47OOJt-wdWqVhLl2_S50ULV_w4bUB9xjfIZ5SD3L117N4" 
                                alt="Team Working"
                            />
                            <div className="stats-card absolute -bottom-10 -right-10 bg-[var(--tertiary-container)] p-10 rounded-[2.5rem] text-white shadow-2xl z-20 max-w-[260px]">
                                <p className="text-5xl font-black display-font mb-2">98%</p>
                                <p className="text-[10px] font-black opacity-60 uppercase tracking-widest leading-tight">Client Retention Rate</p>
                            </div>
                        </div>
                        <div>
                            <h2 className="display-font font-black text-5xl md:text-6xl tracking-tighter mb-16引领 text-[var(--primary)] leading-tight">
                                The Authority in <br /> Growth Engineering.
                            </h2>
                            <div className="space-y-16">
                                {[
                                    { icon: ShieldCheck, title: "Evidence-Based Strategy", desc: "We don't guess. We use real-time market data and behavioral analytics to craft strategies that are mathematically primed for success." },
                                    { icon: DraftingCompass, title: "Architectural Precision", desc: "Our design and development process follows a rigorous architectural framework, ensuring stability and elegance at scale." },
                                    { icon: Users2, title: "Collaborative Ecosystem", desc: "We function as an extension of your team, providing the senior-level expertise required to navigate complex digital shifts." }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-8 group">
                                        <div className="flex-shrink-0 w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-ambient text-[var(--tertiary-container)] group-hover:scale-110 transition-transform">
                                            <item.icon size={28} />
                                        </div>
                                        <div>
                                            <h4 className="text-2xl font-bold mb-3 text-[var(--primary)]">{item.title}</h4>
                                            <p className="text-slate-500 text-lg font-light leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-32 section-reveal bg-[var(--surface-container-low)]">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="text-center mb-24">
                        <h2 className="display-font font-black text-5xl tracking-tighter mb-6 text-[var(--primary)]">Success Stories.</h2>
                        <p className="text-slate-500 text-xl font-light">Hear from the brands we've transformed.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {testimonials.map((test, i) => (
                            <div key={i} className="bg-white p-12 rounded-[2.5rem] shadow-ambient relative flex flex-col justify-between hover:-translate-y-2 transition-transform duration-500">
                                <div className="flex text-[var(--tertiary-container)] mb-8 gap-1">
                                    {[1,2,3,4,5].map(star => <Star key={star} size={16} fill="currentColor" stroke="none" />)}
                                </div>
                                <p className="text-[var(--primary)] text-xl font-medium mb-10 italic leading-relaxed opacity-90">
                                    "{test.content}"
                                </p>
                                <div className="flex items-center gap-5">
                                    <img src={test.img} alt={test.name} className="w-14 h-14 rounded-full object-cover grayscale-[30%]" />
                                    <div>
                                        <p className="font-bold text-base text-[var(--primary)]">{test.name}</p>
                                        <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">{test.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-40 px-6 md:px-10 section-reveal">
                <div className="max-w-7xl mx-auto bg-[var(--primary-container)] rounded-[4rem] overflow-hidden relative p-16 md:p-32 text-center shadow-2xl">
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,var(--tertiary-fixed-dim),transparent_70%)]"></div>
                    </div>
                    <div className="relative z-10">
                        <h2 className="display-font font-black text-5xl md:text-7xl text-white tracking-tighter mb-10 leading-[1.1]">
                            Ready to grow <br /> your business?
                        </h2>
                        <p className="text-white/60 text-xl md:text-2xl max-w-2xl mx-auto mb-16 font-light leading-relaxed">
                            Join the ranks of high-growth brands leveraging our architectural approach to digital dominance.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-8">
                            <Link to="/contact" className="bg-[var(--tertiary-fixed-dim)] text-[var(--primary)] px-12 py-6 rounded-2xl font-black tracking-widest uppercase text-xs transition-transform hover:scale-105 shadow-2xl inline-block">
                                Book Strategy Call
                            </Link>
                            <Link to="/contact" className="border-2 border-white/20 text-white px-12 py-6 rounded-2xl font-black tracking-widest uppercase text-xs hover:bg-white/5 transition-all inline-block">
                                Download Portfolio
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

          
        </div>
    );
};