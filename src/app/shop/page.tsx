"use client";

import { useSearchParams } from "next/navigation";
import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { motion } from "framer-motion";
import { Suspense, useState, useEffect } from "react";

function ShopContent() {
    const searchParams = useSearchParams();
    const categoryFilter = searchParams.get("category");
    const searchQuery = searchParams.get("search");
    const [allProducts, setAllProducts] = useState<any[]>(products);

    useEffect(() => {
        fetch('/api/products')
            .then(res => res.json())
            .then(data => setAllProducts(data))
            .catch(err => {
                const saved = localStorage.getItem("boutique_products");
                if (saved) setAllProducts(JSON.parse(saved));
            });
    }, []);

    const filteredBySearch = searchQuery
        ? allProducts.filter(p =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.subCategory?.toLowerCase().includes(searchQuery.toLowerCase())
        )
        : allProducts;

    const filteredProducts = categoryFilter
        ? filteredBySearch.filter(p => p.category.toLowerCase() === categoryFilter.toLowerCase())
        : filteredBySearch;

    const categoryTitles: Record<string, string> = {
        lehenga: "Elegant Lehengas",
        gown: "Designer Gowns",
        kids: "Darlings Boutique",
        saree: "Ethereal Sarees",
        custom: "Bespoke Family Wear"
    };

    let currentTitle = categoryFilter ? categoryTitles[categoryFilter.toLowerCase()] || "Collections" : "Our Collections";
    if (searchQuery) currentTitle = `Results for "${searchQuery}"`;


    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            <main className="pt-32 pb-24 px-6">
                <div className="container mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16 px-4">
                        <motion.h1
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-5xl md:text-7xl font-black text-boutique-black mb-6 uppercase tracking-tighter"
                        >
                            {currentTitle}
                        </motion.h1>
                        <div className="h-1.5 w-24 bg-boutique-red mx-auto mb-10 shadow-sm" />
                        <p className="text-gray-500 max-w-2xl mx-auto italic font-medium">
                            Step into the world of Darlings of Venus. Discover our hand-picked collection
                            of couture, where every piece is a tribute to timeless beauty.
                        </p>
                    </div>

                    {/* Shop Grid */}
                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} {...product} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <h3 className="text-2xl font-medium text-gray-400">No products found in this category.</h3>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default function ShopPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
            <ShopContent />
        </Suspense>
    );
}
