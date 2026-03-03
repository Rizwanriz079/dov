"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function FAQPage() {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <main className="pt-48 pb-24 px-6">
                <div className="container mx-auto max-w-3xl text-center">
                    <h1 className="text-4xl font-bold text-charcoal mb-12 uppercase tracking-widest">Frequently Asked Questions</h1>
                    <div className="space-y-8 text-left">
                        <div className="p-6 bg-cream">
                            <h3 className="font-bold text-charcoal mb-2">Do you provide custom tailoring?</h3>
                            <p className="text-gray-500 text-sm">Yes, we specialize in custom tailoring and bridal couture. You can book a video consultation or visit our Kozhikode boutique.</p>
                        </div>
                        <div className="p-6 bg-cream">
                            <h3 className="font-bold text-charcoal mb-2">How long does shipping take?</h3>
                            <p className="text-gray-500 text-sm">Standard items reach within 3-5 days. Custom orders take 2-4 weeks depending on the design complexity.</p>
                        </div>
                        <div className="p-6 bg-cream">
                            <h3 className="font-bold text-charcoal mb-2">Can I return a custom order?</h3>
                            <p className="text-gray-500 text-sm">Custom-made garments are tailored to your unique measurements and cannot be returned, but we do provide complimentary alterations.</p>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
