import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
    return (
        <footer className="w-full bg-[var(--surface-dim)] py-20 px-10 border-t border-ghost mt-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
                
                {/* Brand */}
                <div className="md:col-span-2 flex flex-col gap-6">
                    <h3 className="display-font text-3xl font-bold tracking-tight">
                        Architectural Authority.
                    </h3>
                    <p className="text-[var(--on-secondary-container)] leading-relaxed max-w-sm">
                        Designing the future of digital excellence. We marry aesthetics with robust strategic growth.
                    </p>
                </div>

                {/* Links */}
                <div className="flex flex-col gap-4">
                    <h4 className="font-semibold text-xs uppercase tracking-widest text-[var(--on-surface)]">Sitemap</h4>
                    <Link to="/services" className="text-[var(--on-secondary-container)] hover:text-black transition-colors">Services</Link>
                    <Link to="/about" className="text-[var(--on-secondary-container)] hover:text-black transition-colors">About</Link>
                    <Link to="/blog" className="text-[var(--on-secondary-container)] hover:text-black transition-colors">Blog</Link>
                </div>

                {/* Contact */}
                <div className="flex flex-col gap-4">
                    <h4 className="font-semibold text-xs uppercase tracking-widest text-[var(--on-surface)]">Contact</h4>
                    <a href="mailto:hello@zorvayn.com" className="text-[var(--on-secondary-container)] hover:text-black transition-colors">hello@zorvayn.com</a>
                    <Link to="/contact" className="text-[var(--on-secondary-container)] hover:text-black transition-colors">Start a project</Link>
                </div>

            </div>
            
            {/* Copyright */}
            <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-ghost flex flex-col md:flex-row justify-between items-center text-xs text-[var(--on-secondary-container)] tracking-widest uppercase">
                <p>© 2026 Zorvayn. All rights reserved.</p>
                <div className="flex gap-6 mt-4 md:mt-0">
                    <Link to="/terms" className="hover:text-black">Terms</Link>
                    <Link to="/privacy" className="hover:text-black">Privacy Policy</Link>
                    <Link to="/refund" className="hover:text-black">Refund Policy</Link>
                </div>
            </div>
        </footer>
    );
};
