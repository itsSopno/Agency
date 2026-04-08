import React from 'react';

const TermsOfService = () => {
    return (
        <div className="pt-40 pb-20 px-6 md:px-20 max-w-4xl mx-auto min-h-screen">
            <h1 className="text-4xl md:text-6xl font-bold mb-10 tracking-tight">Terms of Service</h1>
            <div className="space-y-8 text-[var(--on-secondary-container)] leading-relaxed">
                <section>
                    <h2 className="text-2xl font-semibold mb-4 text-black">1. Acceptable Use</h2>
                    <p>
                        By accessing this website, you agree to be bound by these Terms of Service. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
                    </p>
                </section>
                <section>
                    <h2 className="text-2xl font-semibold mb-4 text-black">2. Use License</h2>
                    <p>
                        Permission is granted to temporarily download one copy of the materials on Zorvayn's website for personal, non-commercial transitory viewing only.
                    </p>
                </section>
                <section>
                    <h2 className="text-2xl font-semibold mb-4 text-black">3. Disclaimer</h2>
                    <p>
                        The materials on Zorvayn's website are provided on an 'as is' basis. Zorvayn makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability.
                    </p>
                </section>
                <section>
                    <h2 className="text-2xl font-semibold mb-4 text-black">4. Limitations</h2>
                    <p>
                        In no event shall Zorvayn or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Zorvayn's website.
                    </p>
                </section>
                <section>
                    <h2 className="text-2xl font-semibold mb-4 text-black">5. Revisions</h2>
                    <p>
                        The materials appearing on Zorvayn's website could include technical, typographical, or photographic errors. Zorvayn does not warrant that any of the materials on its website are accurate, complete or current.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default TermsOfService;
