import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion as Motion, AnimatePresence } from 'framer-motion';

const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.pageYOffset > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <Motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    onClick={scrollToTop}
                    className="fixed bottom-8 right-8 z-[900] p-4 bg-black text-white rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center border border-slate-800"
                    aria-label="Scroll to top"
                >
                    <ArrowUp size={24} />
                </Motion.button>
            )}
        </AnimatePresence>
    );
};

export default ScrollToTop;
