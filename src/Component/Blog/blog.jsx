import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, ChevronRight, ChevronLeft } from 'lucide-react';
import { blogData } from './blogData';

export const Blog = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("All Insights");
    const containerRef = useRef(null);

    const categories = ["All Insights", "Marketing", "Design", "Strategy"];

    const filteredPosts = blogData.filter(post => {
        const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = activeCategory === "All Insights" || post.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".blog-reveal", {
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: 'expo.out'
            });
        }, containerRef);
        
        // Refresh ScrollTrigger after content changes
        setTimeout(() => {
            if (typeof window !== 'undefined' && window.gsap) {
                const { ScrollTrigger } = window.gsap;
                if (ScrollTrigger) ScrollTrigger.refresh();
            }
        }, 100);

        return () => ctx.revert();
    }, [activeCategory, searchQuery]);

    const featuredPost = filteredPosts.find(p => p.featured) || filteredPosts[0];
    const remainingPosts = filteredPosts.filter(p => p.slug !== featuredPost?.slug);

    return (
        <div ref={containerRef} className="bg-[var(--surface)] min-h-screen pt-32 pb-24 px-6 md:px-10 lg:px-20">
            <main className="max-w-7xl mx-auto">
                
                {/* Hero Header */}
                <header className="mb-20 blog-reveal">
                    <h1 className="text-6xl md:text-7xl font-extrabold font-headline tracking-tighter mb-8 leading-[1.05] text-[var(--primary)] max-w-4xl">
                        Insights on the <br /> 
                        <span className="text-[var(--on-tertiary-container)]">Built Environment.</span>
                    </h1>
                    <p className="text-xl text-slate-500 max-w-2xl font-light leading-relaxed">
                        Exploring the intersection of strategy, design, and market leadership in the modern architectural landscape.
                    </p>
                </header>

                {/* Filter Bar */}
                <section className="mb-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8 blog-reveal">
                    <div className="flex flex-wrap gap-3">
                        {categories.map(cat => (
                            <button 
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 ${
                                    activeCategory === cat 
                                    ? "bg-[var(--primary)] text-white shadow-lg" 
                                    : "bg-[var(--secondary-container)] text-[var(--on-secondary-container)] hover:bg-[var(--surface-container-highest)]"
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    
                    <div className="relative group max-w-md w-full lg:w-80">
                        <input 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-[var(--surface-container-high)] border-none rounded-2xl px-12 py-4 w-full focus:ring-2 focus:ring-[var(--tertiary-fixed-dim)] transition-all placeholder:text-slate-400 placeholder:text-sm" 
                            placeholder="Search articles..." 
                            type="text"
                        />
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    </div>
                </section>

                {/* Featured Post */}
                {featuredPost && (
                    <article className="blog-reveal relative grid lg:grid-cols-12 gap-0 mb-20 group overflow-hidden rounded-[3rem] bg-white shadow-ambient border border-ghost">
                        <div className="lg:col-span-7 h-[400px] lg:h-[550px] overflow-hidden">
                            <img 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 grayscale-[20%]" 
                                src={featuredPost.image} 
                                alt={featuredPost.title}
                            />
                        </div>
                        <div className="lg:col-span-5 p-12 lg:p-16 flex flex-col justify-center">
                            <span className="text-[var(--tertiary-container)] font-black text-[10px] uppercase tracking-[0.3em] mb-6">
                                {featuredPost.categoryDisplay || `Featured ${featuredPost.category}`}
                            </span>
                            <h2 className="text-4xl lg:text-5xl font-black font-headline tracking-tighter mb-8 leading-tight text-[var(--primary)]">
                                {featuredPost.title}
                            </h2>
                            <p className="text-slate-500 mb-10 leading-relaxed font-light text-lg">
                                {featuredPost.excerpt}
                            </p>
                            <div>
                                <Link 
                                    to={`/blog/${featuredPost.slug}`}
                                    className="inline-flex items-center gap-3 text-[var(--primary)] font-black uppercase tracking-widest text-xs group/btn"
                                >
                                    Read More 
                                    <ArrowRight size={18} className="group-hover/btn:translate-x-2 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    </article>
                )}

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
                    {remainingPosts.map((post) => (
                        <article key={post.slug} className="group blog-reveal">
                            <div className="aspect-[4/3] rounded-[2rem] overflow-hidden mb-8 bg-slate-100 shadow-ambient border border-ghost">
                                <img 
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale-[40%] group-hover:grayscale-0" 
                                    src={post.image} 
                                    alt={post.title}
                                />
                            </div>
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-[var(--tertiary-container)]">
                                        {post.category}
                                    </span>
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300">
                                        • {post.readTime}
                                    </span>
                                </div>
                                <h3 className="text-2xl lg:text-3xl font-black font-headline tracking-tighter leading-tight text-[var(--primary)] group-hover:text-[var(--on-tertiary-container)] transition-colors">
                                    {post.title}
                                </h3>
                                <p className="text-slate-500 line-clamp-3 leading-relaxed font-light">
                                    {post.excerpt}
                                </p>
                                <Link 
                                    to={`/blog/${post.slug}`}
                                    className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-[var(--primary)] group/link"
                                >
                                    Read More 
                                    <ChevronRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Empty State */}
                {filteredPosts.length === 0 && (
                    <div className="text-center py-40 blog-reveal">
                        <p className="text-2xl text-slate-400 font-light italic">No articles found matching your refined search.</p>
                    </div>
                )}

                {/* Pagination */}
                {filteredPosts.length > 0 && (
                    <nav className="mt-32 flex justify-center blog-reveal">
                        <div className="flex items-center gap-3">
                            <button className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[var(--surface-container-low)] text-slate-400 hover:bg-[var(--surface-container-highest)] transition-all">
                                <ChevronLeft size={20} />
                            </button>
                            {[1, 2, 3].map(page => (
                                <button 
                                    key={page}
                                    className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xs ${
                                        page === 1 ? "bg-[var(--primary)] text-white shadow-ambient" : "bg-[var(--surface-container-low)] text-slate-500 hover:bg-[var(--surface-container-highest)]"
                                    }`}
                                >
                                    {page}
                                </button>
                            ))}
                            <span className="px-3 text-slate-300">...</span>
                            <button className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[var(--surface-container-low)] text-slate-500 hover:bg-[var(--surface-container-highest)] font-black text-xs">12</button>
                            <button className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[var(--surface-container-low)] text-slate-400 hover:bg-[var(--surface-container-highest)] transition-all">
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </nav>
                )}
            </main>
        </div>
    );
};
