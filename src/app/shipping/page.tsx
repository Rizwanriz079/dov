"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ShippingPage() {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <main className="pt-48 pb-24 px-6">
                <div className="container mx-auto max-w-3xl">
                    <h1 className="text-4xl font-bold text-charcoal mb-12 uppercase tracking-widest text-center">Shipping Policy</h1>
                    <div className="prose prose-sm max-w-none text-gray-500 space-y-6">
                        <p>At Dov Boutique, we ensure that your boutique pieces reach you in perfect condition and as quickly as possible.</p>
                        <h3 className="text-charcoal font-bold uppercase text-xs tracking-widest mt-8">Domestic Shipping</h3>
                        <p>We ship across India. Standard delivery takes 5-7 business days for ready-to-wear collections.</p>
                        <h3 className="text-charcoal font-bold uppercase text-xs tracking-widest mt-8">Boutique Pickup</h3>
                        <p>You can also opt for local pickup at our Kozhikode boutique at no additional cost.</p>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
