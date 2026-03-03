"use client";

import { use, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { products as initialProducts } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { ShoppingBag, ChevronRight, Truck, ShieldCheck, RefreshCw, Minus, Plus } from "lucide-react";
import { notFound } from "next/navigation";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        fetch('/api/products')
            .then(res => res.json())
            .then(data => {
                const found = data.find((p: any) => p.id === id);
                if (found) setProduct(found);
                setLoading(false);
            })
            .catch(err => {
                const saved = localStorage.getItem("boutique_products");
                const allProducts = saved ? JSON.parse(saved) : initialProducts;
                const found = allProducts.find((p: any) => p.id === id);
                if (found) setProduct(found);
                setLoading(false);
            });
    }, [id]);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-white">
            <div className="text-charcoal font-bold tracking-widest uppercase animate-pulse">Loading Piece...</div>
        </div>
    );

    if (!product) {
        notFound();
    }

    const addToCart = () => {
        const currentCart = JSON.parse(localStorage.getItem("cart") || "[]");
        const existingItemIndex = currentCart.findIndex((item: any) => item.id === product.id);

        if (existingItemIndex > -1) {
            currentCart[existingItemIndex].quantity += quantity;
        } else {
            currentCart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity
            });
        }

        localStorage.setItem("cart", JSON.stringify(currentCart));
        window.location.href = "/cart";
    };

    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            <main className="pt-32 pb-24 px-6">
                <div className="container mx-auto">
                    {/* Breadcrumbs */}
                    <div className="flex items-center space-x-2 text-sm text-gray-400 mb-12">
                        <Link href="/" className="hover:text-boutique-red transition-colors">Home</Link>
                        <ChevronRight size={14} />
                        <Link href="/shop" className="hover:text-boutique-red transition-colors">Shop</Link>
                        <ChevronRight size={14} />
                        <span className="text-boutique-black font-bold">{product.name}</span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24">
                        {/* Product Images */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                        >
                            <div className="relative aspect-[4/5] bg-cream overflow-hidden">
                                <Image
                                    src={product.image.startsWith('http') || product.image.startsWith('/') ? product.image : `/${product.image}`}
                                    alt={product.name}
                                    fill
                                    className="object-cover"
                                    priority
                                    onError={(e: any) => {
                                        e.currentTarget.src = "/images/placeholder.png";
                                    }}
                                />
                            </div>
                        </motion.div>

                        {/* Product Details */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex flex-col"
                        >
                            <p className="text-boutique-red tracking-[0.4em] font-black uppercase mb-4 text-[10px]">
                                {product.subCategory || product.category}
                            </p>
                            <h1 className="text-4xl lg:text-7xl font-black text-boutique-black mb-8 leading-tight tracking-tighter uppercase whitespace-pre-wrap">
                                {product.name}
                            </h1>

                            <div className="flex items-end space-x-4 mb-8">
                                <span className="text-3xl font-black text-boutique-black font-mono">
                                    Rs. {product.price.toLocaleString()}
                                </span>
                                {product.stock <= 3 && product.stock > 0 && (
                                    <span className="text-boutique-red text-[10px] font-black uppercase tracking-widest animate-pulse mb-1 border-l border-boutique-red/10 pl-6">
                                        Rare Piece: Only {product.stock} available
                                    </span>
                                )}
                                {product.stock === 0 && (
                                    <span className="text-gray-400 text-sm font-medium mb-1">Out of Stock</span>
                                )}
                            </div>

                            <div className="space-y-6 mb-12">
                                <p className="text-gray-600 leading-relaxed text-lg italic">
                                    &quot;{product.description}&quot;
                                </p>

                                <div className="pt-6 border-t border-gray-100 grid grid-cols-2 gap-x-8 gap-y-4 text-sm">
                                    <div>
                                        <span className="text-gray-400 block mb-1">Fabric</span>
                                        <span className="text-charcoal font-medium uppercase tracking-wider">{product.fabric || "Premium Boutique Silk"}</span>
                                    </div>
                                    <div>
                                        <span className="text-gray-400 block mb-1">Availability</span>
                                        <span className="text-charcoal font-medium uppercase tracking-wider">{product.stock > 0 ? "In Stock" : "Limited Edition"}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Quantity and Add to Cart */}
                            <div className="space-y-6 mb-16">
                                <div className="flex items-center space-x-6">
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Select Quantity</span>
                                    <div className="flex items-center border border-gray-100 h-14">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="w-14 h-full flex items-center justify-center hover:bg-cream transition-colors text-boutique-black"
                                        >
                                            <Minus size={16} />
                                        </button>
                                        <div className="w-14 h-full flex items-center justify-center font-black text-sm border-x border-gray-100">
                                            {quantity}
                                        </div>
                                        <button
                                            onClick={() => setQuantity(Math.min(product.stock || 10, quantity + 1))}
                                            className="w-14 h-full flex items-center justify-center hover:bg-cream transition-colors text-boutique-black"
                                        >
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                </div>

                                <button
                                    onClick={addToCart}
                                    disabled={product.stock === 0}
                                    className="w-full h-16 bg-boutique-black disabled:opacity-50 hover:bg-boutique-red transition-all duration-500 text-white font-black tracking-[0.2em] uppercase flex items-center justify-center space-x-4 shadow-2xl relative overflow-hidden group"
                                >
                                    <div className="absolute inset-0 bg-boutique-red translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                                    <ShoppingBag size={20} className="relative z-10 group-hover:-translate-y-1 transition-transform" />
                                    <span className="relative z-10 uppercase">Add To Bag &bull; {(product.price * quantity).toLocaleString()}</span>
                                </button>
                            </div>


                            {/* Features list */}
                            <div className="space-y-6 pt-10 border-t border-gray-100 italic">
                                <FeatureRow icon={<Truck size={20} />} title="Exclusive Shipping" desc="Personalized luxury delivery for your orders." />
                                <FeatureRow icon={<RefreshCw size={20} />} title="Venus Fittings" desc="Complimentary tailor consultation." />
                                <FeatureRow icon={<ShieldCheck size={20} />} title="DOV Guarantee" desc="Each piece comes with an official certificate of authenticity." />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

function FeatureRow({ icon, title, desc }: any) {
    return (
        <div className="flex items-center space-x-4 group">
            <div className="w-12 h-12 bg-cream group-hover:bg-boutique-red/10 flex items-center justify-center text-boutique-black flex-shrink-0 transition-colors">
                {icon}
            </div>
            <div>
                <h4 className="font-bold text-sm tracking-wide uppercase">{title}</h4>
                <p className="text-xs text-gray-500">{desc}</p>
            </div>
        </div>
    );
}
