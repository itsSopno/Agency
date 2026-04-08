import React, { useRef, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowLeft, Share2, Clock, Tag } from 'lucide-react';
import { blogData } from './blogData';

export const BlogPost = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const containerRef = useRef(null);
    
    const post = blogData.find(p => p.slug === slug);

    // Routing side effect
    useEffect(() => {
        if (!post) {
            navigate('/blog');
        } else {
            window.scrollTo(0, 0);
        }
    }, [post, navigate]);

    useGSAP(() => {
        if (!post) return;

        gsap.from(".post-reveal", {
            y: 40,
            opacity: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: "expo.out",
            delay: 0.1
        });
        
        gsap.from(".hero-image", {
            scale: 1.1,
            opacity: 0,
            duration: 1.2,
            ease: "expo.out"
        });
    }, { scope: containerRef, dependencies: [post] });

    if (!post) return null;

    return (
        <div ref={containerRef} className="bg-[var(--surface)] min-h-screen pt-32 pb-40">
            <article className="max-w-4xl mx-auto px-6">
                
                {/* Back Button */}
                <div className="mb-12 post-reveal">
                    <Link 
                        to="/blog" 
                        className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-400 hover:text-[var(--primary)] transition-colors group"
                    >
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                        Back to Insights
                    </Link>
                </div>

                {/* header */}
                <header className="mb-16">
                    <div className="flex items-center gap-6 mb-8 post-reveal">
                        <span className="px-4 py-1.5 rounded-full bg-[var(--secondary-container)] text-[var(--on-secondary-container)] text-[10px] font-black uppercase tracking-widest">
                            {post.category}
                        </span>
                        <div className="flex items-center gap-2 text-slate-400 text-xs">
                            <Clock size={14} />
                            {post.readTime}
                        </div>
                    </div>
                    
                    <h1 className="text-5xl md:text-7xl font-headline font-extrabold tracking-tighter text-[var(--primary)] mb-10 leading-[1.05] post-reveal">
                        {post.title}
                    </h1>
                    
                    <p className="text-xl md:text-2xl text-slate-500 font-light leading-relaxed mb-12 italic post-reveal">
                        "{post.excerpt}"
                    </p>
                </header>

                {/* Hero Image */}
                <div className="relative aspect-video rounded-[3rem] overflow-hidden mb-20 shadow-ambient post-reveal border border-ghost">
                    <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover hero-image grayscale-[10%]"
                    />
                </div>

                {/* Main Content */}
                <div className="post-reveal max-w-2xl mx-auto">
                    <div 
                        className="prose prose-slate prose-lg lg:prose-xl max-w-none 
                        prose-headings:display-font prose-headings:font-black prose-headings:tracking-tighter prose-headings:text-[var(--primary)]
                        prose-p:text-slate-600 prose-p:font-light prose-p:leading-relaxed
                        prose-strong:text-[var(--primary)] prose-strong:font-black
                        prose-blockquote:border-l-[var(--tertiary-fixed-dim)] prose-blockquote:bg-white prose-blockquote:p-8 prose-blockquote:rounded-[2rem] prose-blockquote:shadow-sm"
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />

                    {/* Footer / Sharing */}
                    <footer className="mt-20 pt-10 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="flex items-center gap-4">
                            <Tag size={18} className="text-slate-300" />
                            <div className="flex gap-2">
                                {["Architecture", "Future", "Urbanism"].map(tag => (
                                    <span key={tag} className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">#{tag}</span>
                                ))}
                            </div>
                        </div>
                        
                        <button className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-[var(--primary)] bg-white px-8 py-4 rounded-2xl shadow-ambient hover:-translate-y-1 transition-transform">
                            <Share2 size={16} />
                            Share Perspective
                        </button>
                    </footer>
                </div>

                {/* Related Posts */}
                <section className="mt-40 post-reveal border-t border-slate-200 pt-20">
                    <h4 className="display-font font-black text-3xl tracking-tighter mb-12 text-[var(--primary)]">Further Exploration</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {blogData.filter(p => p.slug !== slug).slice(0, 2).map(related => (
                            <Link key={related.slug} to={`/blog/${related.slug}`} className="group block">
                                <div className="aspect-video rounded-[2rem] overflow-hidden mb-6 bg-slate-100 shadow-sm border border-ghost">
                                    <img src={related.image} alt={related.title} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700" />
                                </div>
                                <h5 className="text-xl font-black display-font tracking-tighter text-[var(--primary)] group-hover:text-[var(--on-tertiary-container)] transition-colors">{related.title}</h5>
                            </Link>
                        ))}
                    </div>
                </section>

            </article>
        </div>
    );
};

// export default BlogPost; // Removed for named export standardization
