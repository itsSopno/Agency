import React, { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, CreditCard, Lock, CheckCircle2, Building2, User, Mail, FileText } from 'lucide-react';

const CheckoutModal = ({ isOpen, onClose, selectedTier }) => {
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    
    // Form State
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        details: '',
        cardNumber: '',
        expiry: '',
        cvc: ''
    });

    useEffect(() => {
        if (!isOpen) {
            const timer = setTimeout(() => {
                setStep(1);
                setFormData({
                    name: '', email: '', company: '', details: '', cardNumber: '', expiry: '', cvc: ''
                });
            }, 300);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    const handleInput = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleNext = (e) => {
        e.preventDefault();
        if (step === 1) setStep(2);
    };

    const handleCheckout = (e) => {
        e.preventDefault();
        setIsLoading(true);
        
        // Simulate network / Stripe processing delay
        setTimeout(() => {
            setIsLoading(false);
            
            // Save to LocalStorage
            const newInquiry = {
                id: Date.now(),
                date: new Date().toISOString(),
                tier: selectedTier.name,
                price: selectedTier.price,
                client: {
                    name: formData.name,
                    email: formData.email,
                    company: formData.company,
                    details: formData.details
                },
                paymentStatus: 'Mocked Success'
            };

            const existing = JSON.parse(localStorage.getItem('zorvayn_client_inquiries')) || [];
            localStorage.setItem('zorvayn_client_inquiries', JSON.stringify([newInquiry, ...existing]));
            
            setStep(3);
        }, 2000);
    };

    // Card formatting logic for mock UI
    const handleCardNumber = (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 16) value = value.slice(0, 16);
        const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
        setFormData(prev => ({ ...prev, cardNumber: formatted }));
    };

    const handleExpiry = (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 4) value = value.slice(0, 4);
        if (value.length > 2) value = `${value.slice(0, 2)}/${value.slice(2)}`;
        setFormData(prev => ({ ...prev, expiry: value }));
    };

    const handleCVC = (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 3) value = value.slice(0, 3);
        setFormData(prev => ({ ...prev, cvc: value }));
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
                    {/* Backdrop */}
                    <Motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-[var(--surface)]/80 backdrop-blur-md"
                    />

                    {/* Modal Container */}
                    <Motion.div 
                        initial={{ opacity: 0, y: 50, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.95 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="relative w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl border border-slate-100 overflow-hidden flex flex-col my-auto z-10"
                    >
                        {/* Header */}
                        <div className="bg-[var(--surface-container-lowest)] p-8 border-b border-ghost flex justify-between items-start">
                            <div>
                                <span className="text-[var(--tertiary-container)] text-[10px] font-black uppercase tracking-widest mb-2 block">
                                    {step === 3 ? 'Transaction Complete' : 'Secure Checkout'}
                                </span>
                                <h2 className="text-2xl display-font font-bold text-[var(--primary)] flex items-center gap-3">
                                    {selectedTier?.name} Tier
                                    {step !== 3 && <span className="text-slate-400 font-light text-xl">/ ${selectedTier?.price}</span>}
                                </h2>
                            </div>
                            <button 
                                onClick={onClose}
                                className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Content Body */}
                        <div className="p-8 md:p-10 bg-white">
                            {/* Step 1: Client Details */}
                            {step === 1 && (
                                <Motion.form 
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    onSubmit={handleNext} 
                                    className="space-y-6"
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2"><User size={14}/> Full Name</label>
                                            <input required name="name" value={formData.name} onChange={handleInput} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] transition-all outline-none" placeholder="John Doe" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2"><Mail size={14}/> Work Email</label>
                                            <input required type="email" name="email" value={formData.email} onChange={handleInput} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] transition-all outline-none" placeholder="john@company.com" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2"><Building2 size={14}/> Company Name</label>
                                        <input required name="company" value={formData.company} onChange={handleInput} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] transition-all outline-none" placeholder="Acme Corp" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2"><FileText size={14}/> Project Brief</label>
                                        <textarea required name="details" value={formData.details} onChange={handleInput} rows={3} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] transition-all outline-none resize-none" placeholder="Briefly describe your objectives..."></textarea>
                                    </div>
                                    <button type="submit" className="w-full mt-4 bg-[var(--primary)] text-white py-4 rounded-xl font-bold tracking-widest uppercase text-xs hover:bg-[var(--primary-container)] transition-colors flex items-center justify-center gap-2 shadow-ambient">
                                        Continue to Payment <ArrowRight size={16} />
                                    </button>
                                </Motion.form>
                            )}

                            {/* Step 2: Simulated Stripe Element */}
                            {step === 2 && (
                                <Motion.form 
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    onSubmit={handleCheckout} 
                                    className="space-y-6"
                                >
                                    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                                        <div className="flex justify-between items-center mb-6">
                                            <div className="flex items-center gap-2 text-[var(--primary)] font-bold">
                                                <CreditCard size={20} />
                                                <span>Payment Details</span>
                                            </div>
                                            <div className="flex items-center gap-1 text-slate-400 text-xs font-bold uppercase tracking-widest">
                                                <Lock size={12} />
                                                Secured
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1 block">Card Number</label>
                                                <input required type="text" value={formData.cardNumber} onChange={handleCardNumber} className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 font-mono text-slate-700 focus:border-[var(--primary)] outline-none" placeholder="0000 0000 0000 0000" />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1 block">Expiry</label>
                                                    <input required type="text" value={formData.expiry} onChange={handleExpiry} className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 font-mono text-slate-700 focus:border-[var(--primary)] outline-none" placeholder="MM/YY" />
                                                </div>
                                                <div>
                                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1 block">CVC</label>
                                                    <input required type="text" value={formData.cvc} onChange={handleCVC} className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 font-mono text-slate-700 focus:border-[var(--primary)] outline-none" placeholder="123" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <button type="button" onClick={() => setStep(1)} className="px-6 py-4 rounded-xl font-bold tracking-widest uppercase text-xs border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors">
                                            Back
                                        </button>
                                        <button type="submit" disabled={isLoading} className="flex-1 bg-black text-white py-4 rounded-xl font-bold tracking-widest uppercase text-xs hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 shadow-xl disabled:opacity-70">
                                            {isLoading ? 'Processing...' : `Pay $${selectedTier?.price}`}
                                            {!isLoading && <Lock size={14} />}
                                        </button>
                                    </div>
                                    <p className="text-center text-[10px] text-slate-400 uppercase tracking-widest pt-2">Powered by Simulated Stripe</p>
                                </Motion.form>
                            )}

                            {/* Step 3: Success Screen */}
                            {step === 3 && (
                                <Motion.div 
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="flex flex-col items-center justify-center py-10"
                                >
                                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-500 mb-6">
                                        <CheckCircle2 size={40} />
                                    </div>
                                    <h3 className="text-2xl font-bold display-font text-[var(--primary)] mb-2">Welcome to {selectedTier?.name}</h3>
                                    <p className="text-slate-500 text-center max-w-sm mb-8">
                                        Your payment was successful and your project details have been safely stored. A strategist will contact you at <strong>{formData.email}</strong> shortly.
                                    </p>
                                    <button onClick={onClose} className="bg-[var(--surface-container-highest)] text-slate-600 px-8 py-3 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-slate-200 transition-all">
                                        Done
                                    </button>
                                </Motion.div>
                            )}
                        </div>
                    </Motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default CheckoutModal;
