import React from 'react';

const RefundPolicy = () => {
    return (
        <div className="pt-40 pb-20 px-6 md:px-20 max-w-4xl mx-auto min-h-screen">
            <h1 className="text-4xl md:text-6xl font-bold mb-10 tracking-tight">Refund Policy</h1>
            <div className="space-y-8 text-[var(--on-secondary-container)] leading-relaxed">
                <section>
                    <h2 className="text-2xl font-semibold mb-4 text-black">1. Overview</h2>
                    <p>
                        We want you to be completely satisfied with our services. However, due to the nature of digital design and strategic consulting, we have specific guidelines for refunds.
                    </p>
                </section>
                <section>
                    <h2 className="text-2xl font-semibold mb-4 text-black">2. Cancellation Policy</h2>
                    <p>
                        Clients may cancel their project at any time. However, any work already performed and hours allocated will be billed according to our standard rates.
                    </p>
                </section>
                <section>
                    <h2 className="text-2xl font-semibold mb-4 text-black">3. Refund Eligibility</h2>
                    <p>
                        Refunds are typically only considered if:
                    </p>
                    <ul className="list-disc ml-6 mt-4 space-y-2">
                        <li>The project has not been started.</li>
                        <li>There is a significant breach of contract on our part.</li>
                        <li>The service delivered is fundamentally different from what was agreed upon.</li>
                    </ul>
                </section>
                <section>
                    <h2 className="text-2xl font-semibold mb-4 text-black">4. Processing Time</h2>
                    <p>
                        Once a refund request is approved, it will be processed within 7-10 business days. The refund will be issued to the original payment method.
                    </p>
                </section>
                <section>
                    <h2 className="text-2xl font-semibold mb-4 text-black">5. Contact Us</h2>
                    <p>
                        To request a refund or for any billing inquiries, please contact our accounts team at: <a href="mailto:billing@zorvayn.com" className="underline font-medium text-black">billing@zorvayn.com</a>
                    </p>
                </section>
            </div>
        </div>
    );
};

export default RefundPolicy;
