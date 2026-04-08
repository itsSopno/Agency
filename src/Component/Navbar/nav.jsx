import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import LanguageSwitcher from '../UI/LanguageSwitcher';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (isOpen) {
        const tl = gsap.timeline();
        tl.to(menuRef.current, { 
          x: 0, 
          duration: 0.8, 
          ease: 'expo.out' 
        })
        .from(".mobile-link", {
          y: 40,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out'
        }, "-=0.4");
      } else {
        gsap.to(menuRef.current, { 
          x: '100%', 
          duration: 0.6, 
          ease: 'power3.in' 
        });
      }
    });

    return () => ctx.revert();
  }, [isOpen]);

  const menuItems = [
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav 
        ref={navRef}
        className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] md:w-[80%] px-6 md:px-10 py-5 flex justify-between items-center z-[1000] bg-white border border-slate-200 shadow-xl rounded-[3rem]"
      >
        <Link to="/" className="text-[14px] text-black font-extrabold tracking-[0.3em] uppercase">
          Architectural Authority.
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-12 text-[12px] text-slate-600 tracking-[0.3em] uppercase items-center font-bold">
          {menuItems.map((item) => (
            <Link key={item.name} to={item.path} className="hover:text-black transition-colors cursor-pointer">
              {item.name}
            </Link>
          ))}
          <LanguageSwitcher />
        </div>

        {/* Mobile Toggle Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-900 text-[11px] tracking-[0.4em] uppercase z-[210] p-2 pr-0 outline-none font-bold"
        >
          {isOpen ? 'Close —' : 'Menu +'}
        </button>
      </nav>

      {/* Full Screen Mobile Overlay */}
      <div 
        ref={menuRef}
        className="fixed inset-0 bg-white z-[150] flex flex-col items-center justify-center gap-8 md:hidden shadow-2xl"
        style={{ transform: 'translateX(100%)' }}
      >
        {menuItems.map((item) => (
          <Link 
            key={item.name}
            to={item.path}
            onClick={() => setIsOpen(false)}
            className="mobile-link text-slate-900 text-5xl font-light tracking-tighter hover:italic transition-all block"
          >
            {item.name}
          </Link>
        ))}
        
        <div className="absolute bottom-10 text-[10px] text-slate-400 tracking-[0.5em] uppercase font-bold">
          Zorvayn © 2026
        </div>
      </div>
    </>
  );
};

export default Navbar;
