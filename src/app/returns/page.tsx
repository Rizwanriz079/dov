"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ReturnsPage() {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <main className="pt-48 pb-24 px-6">
                <div className="container mx-auto max-w-3xl">
                    <h1 className="text-4xl font-bold text-charcoal mb-12 uppercase tracking-widest text-center">Returns & Exchanges</h1>
                    <div className="prose prose-sm max-w-none text-gray-500 space-y-6">
                        <h3 className="text-charcoal font-bold uppercase text-xs tracking-widest mt-8">Standard Products</h3>
                        <p>Ready-to-wear items can be returned or exchanged within 7 days of delivery, provided they are in original condition with tags intact.</p>
                        <h3 className="text-charcoal font-bold uppercase text-xs tracking-widest mt-8">Couture & Custom Orders</h3>
                        <p>Due to the personalized nature of our custom creations (Bridal Lehengas, Gowns, Custom Frocks), these items are not eligible for returns or cash refunds.</p>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
