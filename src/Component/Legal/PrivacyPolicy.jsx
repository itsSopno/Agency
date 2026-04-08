import React from 'react';

const PrivacyPolicy = () => {
    return (
        <div className="pt-40 pb-20 px-6 md:px-20 max-w-4xl mx-auto min-h-screen">
            <h1 className="text-4xl md:text-6xl font-bold mb-10 tracking-tight">Privacy Policy</h1>
            <div className="space-y-8 text-[var(--on-secondary-container)] leading-relaxed">
                <section>
                    <h2 className="text-2xl font-semibold mb-4 text-black">1. Introduction</h2>
                    <p>
                        At Zorvayn, we respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights.
                    </p>
                </section>
                <section>
                    <h2 className="text-2xl font-semibold mb-4 text-black">2. Data We Collect</h2>
                    <p>
                        We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
                    </p>
                    <ul className="list-disc ml-6 mt-4 space-y-2">
                        <li>Identity Data includes first name, last name, username or similar identifier.</li>
                        <li>Contact Data includes email address and telephone numbers.</li>
                        <li>Technical Data includes internet protocol (IP) address, your login data, browser type and version.</li>
                        <li>Usage Data includes information about how you use our website, products and services.</li>
                    </ul>
                </section>
                <section>
                    <h2 className="text-2xl font-semibold mb-4 text-black">3. How We Use Your Data</h2>
                    <p>
                        We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
                    </p>
                    <ul className="list-disc ml-6 mt-4 space-y-2">
                        <li>To provide and manage your account.</li>
                        <li>To communicate with you regarding our services.</li>
                        <li>To improve our website and services through analytics.</li>
                    </ul>
                </section>
                <section>
                    <h2 className="text-2xl font-semibold mb-4 text-black">4. Data Security</h2>
                    <p>
                        We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way.
                    </p>
                </section>
                <section>
                    <h2 className="text-2xl font-semibold mb-4 text-black">5. Contact Information</h2>
                    <p>
                        If you have any questions about this privacy policy or our privacy practices, please contact us at: <a href="mailto:hello@zorvayn.com" className="underline font-medium text-black">hello@zorvayn.com</a>
                    </p>
                </section>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
