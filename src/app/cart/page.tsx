"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { Trash2, ShoppingBag, ArrowRight, Package } from "lucide-react";

interface CartItem {
    id: string;
    name: string;
    price: number;
    image: string;
    quantity: number;
}

export default function CartPage() {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        // Load cart and user status
        const savedCart = localStorage.getItem("cart");
        if (savedCart) setCart(JSON.parse(savedCart));

        const user = localStorage.getItem("user");
        setIsLoggedIn(!!user);
    }, []);

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    const removeFromCart = (id: string) => {
        const updatedCart = cart.filter((item) => item.id !== id);
        setCart(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
    };

    const handleWhatsAppOrder = () => {
        if (!isLoggedIn) {
            window.location.href = "/login";
            return;
        }

        const user = JSON.parse(localStorage.getItem("user") || "{}");
        const orderId = `ORD-${Math.floor(Math.random() * 10000)}`;
        const orderDate = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

        const newOrder = {
            id: orderId,
            date: orderDate,
            total,
            items: cart,
            status: "Processing"
        };

        // Save order to history
        const userOrders = JSON.parse(localStorage.getItem(`orders_${user.email}`) || "[]");
        userOrders.unshift(newOrder); // Add to beginning
        localStorage.setItem(`orders_${user.email}`, JSON.stringify(userOrders));

        // Save to global system for Admin
        const allOrders = JSON.parse(localStorage.getItem("boutique_all_orders") || "[]");
        const adminOrder = {
            ...newOrder,
            userName: user.name,
            userEmail: user.email,
            timestamp: Date.now()
        };
        allOrders.unshift(adminOrder);
        localStorage.setItem("boutique_all_orders", JSON.stringify(allOrders));

        // WhatsApp redirection
        const boutiqueNumber = "919645821000";
        let message = `*New Order from DOV Boutique Website* %0A%0A`;
        cart.forEach(item => {
            message += `- *${item.name}* (Qty: ${item.quantity}) - Rs.${item.price.toLocaleString()} %0A%0A`;
        });
        message += `------------------------%0A*Order ID:* ${orderId}%0A*Total:* Rs.${total.toLocaleString()}%0A------------------------`;

        const whatsappUrl = `https://wa.me/${boutiqueNumber}?text=${message}`;
        window.open(whatsappUrl, "_blank");

        // Clear cart
        localStorage.removeItem("cart");
        setCart([]);
    };


    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <main className="pt-32 pb-24 px-6">
                <div className="container mx-auto max-w-5xl">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-gray-100 pb-8 gap-4">
                        <h1 className="text-4xl lg:text-7xl font-black text-boutique-black uppercase tracking-tighter">Shopping Bag</h1>
                        <Link href="/shop" className="text-boutique-red text-[10px] font-black uppercase tracking-[0.3em] hover:text-boutique-black transition-colors decoration-boutique-red underline underline-offset-[12px]">Continue Shopping</Link>
                    </div>

                    {cart.length > 0 ? (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                            {/* Product List */}
                            <div className="lg:col-span-7 space-y-12">
                                {cart.map((item) => (
                                    <div key={item.id} className="group flex flex-col sm:flex-row items-center sm:items-start space-y-6 sm:space-y-0 sm:space-x-10 pb-12 border-b border-gray-50 last:border-0">
                                        <div className="relative w-40 h-52 bg-gray-50 flex-shrink-0 overflow-hidden border border-gray-100 shadow-sm">
                                            {item.image ? (
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                                    onError={(e) => {
                                                        const target = e.target as HTMLImageElement;
                                                        target.src = "https://via.placeholder.com/400x533?text=Boutique+Piece";
                                                    }}
                                                />
                                            ) : (
                                                <div className="w-full h-full flex flex-col items-center justify-center text-gray-200 gap-2">
                                                    <Package size={32} />
                                                    <span className="text-[8px] uppercase tracking-widest">Image missing</span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1 text-center sm:text-left">
                                            <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4">
                                                <div>
                                                    <h3 className="text-xl font-black text-boutique-black tracking-tight uppercase tracking-[0.05em]">{item.name}</h3>
                                                    <p className="text-gray-400 text-[10px] font-bold mt-3 uppercase tracking-[0.2em]">Quantity: {item.quantity}</p>
                                                </div>
                                                <button
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="text-gray-200 hover:text-red-500 transition-colors p-2"
                                                    title="Remove item"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                            <div className="mt-8 flex items-center justify-between">
                                                <div className="flex items-center space-x-3 bg-cream px-4 py-1 rounded-full border border-gray-100">
                                                    <div className="w-1.5 h-1.5 bg-boutique-red rounded-full" />
                                                    <span className="text-[8px] font-black uppercase tracking-widest text-gray-500">Bespoke Item</span>
                                                </div>
                                                <div className="flex items-baseline space-x-2">
                                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Item Total</span>
                                                    <span className="text-xl font-black text-boutique-black tracking-tighter">Rs. {(item.price * item.quantity).toLocaleString()}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Summary */}
                            <div className="lg:col-span-5 sticky top-32">
                                <div className="bg-white border border-gray-100 p-10 space-y-8 shadow-sm rounded-sm">
                                    <h3 className="text-xl font-black uppercase tracking-[0.2em] text-boutique-black">Order Summary</h3>

                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Subtotal</span>
                                            <span className="text-boutique-black font-black">Rs. {total.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Shipping</span>
                                            <span className="text-boutique-red font-black uppercase text-[10px] tracking-widest">Calculated on Chat</span>
                                        </div>
                                        <div className="pt-8 border-t border-gray-100 flex flex-col items-end space-y-1">
                                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.5em] mb-2">Grand Total</span>
                                            <div className="flex flex-col items-end">
                                                <span className="text-sm font-black text-boutique-red uppercase tracking-widest leading-none">Rs.</span>
                                                <span className="text-5xl font-black text-boutique-red tracking-tighter leading-none">{total.toLocaleString()}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-4 pt-4">
                                        {!isLoggedIn && (
                                            <div className="p-4 bg-cream text-boutique-black text-[9px] font-black uppercase tracking-widest text-center border border-gray-100">
                                                Please login to place order
                                            </div>
                                        )}

                                        <button
                                            onClick={handleWhatsAppOrder}
                                            disabled={cart.length === 0}
                                            className="w-full h-16 bg-boutique-black text-white font-black tracking-[0.2em] uppercase hover:bg-boutique-red transition-all duration-500 flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl group"
                                        >
                                            <ShoppingBag size={20} className="group-hover:-translate-y-1 transition-transform" />
                                            <span>Order via WhatsApp</span>
                                        </button>

                                        <p className="text-center text-[9px] text-gray-400 font-bold uppercase tracking-[0.2em] pt-4 leading-relaxed">
                                            Order details will be shared on WhatsApp for bespoke fitting and delivery details.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                    ) : (
                        <div className="text-center py-20 bg-cream">
                            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                                <ShoppingBag size={40} />
                            </div>
                            <h2 className="text-2xl font-black text-boutique-black mb-4 uppercase tracking-widest">Your bag is empty</h2>
                            <p className="text-gray-400 mb-8 px-6 text-sm font-medium italic">Discover your next masterpiece in our collections.</p>
                            <Link href="/shop" className="inline-flex items-center space-x-2 text-boutique-red font-black hover:translate-x-2 transition-transform uppercase tracking-[0.3em] text-[10px]">
                                <span>Explore Collections</span>
                                <ArrowRight size={20} />
                            </Link>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
}
