"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart, User, Search, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const pathname = usePathname();
    const isAdmin = pathname.startsWith("/admin");


    const [user, setUser] = useState<any>(null);
    const [cartCount, setCartCount] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);

        // Initial load
        const u = localStorage.getItem("user");
        if (u) setUser(JSON.parse(u));

        const updateCount = () => {
            const cart = JSON.parse(localStorage.getItem("cart") || "[]");
            const total = cart.reduce((acc: number, item: any) => acc + item.quantity, 0);
            setCartCount(total);
        };
        updateCount();

        window.addEventListener("storage", updateCount);
        const interval = setInterval(updateCount, 1000);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("storage", updateCount);
            clearInterval(interval);
        };
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            window.location.href = `/shop?search=${encodeURIComponent(searchQuery.trim())}`;
            setIsSearchOpen(false);
        }
    };


    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "py-4 glass shadow-md" : "py-6 bg-transparent"
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden p-2 text-charcoal"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    <Menu size={24} />
                </button>

                {/* Logo */}
                <Link href="/" className="flex items-center space-x-3 group">
                    <div className="w-10 h-10 bg-boutique-red rounded-full flex items-center justify-center text-white font-black text-lg shadow-md transform group-hover:scale-110 transition-transform duration-500">
                        DOV
                    </div>
                    <div className="hidden sm:flex flex-col">
                        <span className="text-xl font-bold tracking-tighter text-boutique-black leading-none">DOV</span>
                        <span className="text-[8px] font-bold tracking-[0.2em] text-gray-400 uppercase leading-none mt-1">Darlings of Venus</span>
                    </div>
                </Link>

                {/* Desktop Links */}
                {!isAdmin && (
                    <div className="hidden lg:flex items-center space-x-8 text-[11px] font-bold tracking-[0.2em] leading-none uppercase">
                        <Link href="/shop" className="hover:text-boutique-red transition-colors underline-offset-8 hover:underline decoration-boutique-red">Collections</Link>
                        <Link href="/shop?category=lehenga" className="hover:text-boutique-red transition-colors">Lehenga</Link>
                        <Link href="/shop?category=gown" className="hover:text-boutique-red transition-colors">Gowns</Link>
                        <Link href="/shop?category=kids" className="hover:text-boutique-red transition-colors">Kids</Link>
                        <Link href="/shop?category=saree" className="hover:text-boutique-red transition-colors">Saree</Link>
                        <Link href="/shop?category=custom" className="hover:text-boutique-red transition-colors">Family</Link>
                    </div>
                )}

                {/* Icons */}
                <div className="flex items-center space-x-6">
                    {!isAdmin && (
                        <button
                            onClick={() => setIsSearchOpen(!isSearchOpen)}
                            className="text-boutique-black hover:text-boutique-red transition-colors"
                        >
                            {isSearchOpen ? <X size={20} /> : <Search size={20} />}
                        </button>
                    )}

                    {/* User Profile Dropdown */}
                    <div className="relative group">
                        <Link
                            href={user?.role === 'admin' ? "/admin" : (user ? "/dashboard" : "/login")}
                            className="text-boutique-black hover:text-boutique-red transition-colors flex items-center space-x-2"
                        >
                            <User size={20} />
                            {user?.role === 'admin' && (
                                <span className="text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded bg-boutique-red text-white">
                                    Admin
                                </span>
                            )}
                        </Link>

                        {user && (
                            <div className="absolute right-0 top-full pt-4 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 z-50">
                                <div className="bg-white shadow-2xl border border-gray-100 p-6 w-48 space-y-4">
                                    <div className="border-b border-gray-50 pb-4">
                                        <p className="text-[10px] font-black text-boutique-red uppercase tracking-widest mb-1 truncate">{user.name}</p>
                                        <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest truncate">{user.email}</p>
                                    </div>
                                    <nav className="flex flex-col space-y-3">
                                        <Link href={user.role === 'admin' ? "/admin" : "/dashboard"} className="text-[9px] font-bold uppercase tracking-widest hover:text-boutique-red transition-colors flex items-center">
                                            <div className="w-1 h-1 bg-boutique-red mr-3" />
                                            Dashboard
                                        </Link>
                                        <button
                                            onClick={() => { localStorage.removeItem('user'); window.location.href = '/'; }}
                                            className="text-[9px] font-black uppercase tracking-widest text-red-500 hover:text-red-700 transition-colors pt-3 border-t border-gray-50 flex items-center w-full"
                                        >
                                            <div className="w-1 h-1 bg-red-500 mr-3" />
                                            Logout
                                        </button>
                                    </nav>
                                </div>
                            </div>
                        )}
                    </div>

                    {!isAdmin && (
                        <Link href="/cart" className="relative text-boutique-black hover:text-boutique-red transition-colors">
                            <ShoppingCart size={20} />
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-boutique-red text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                    )}
                </div>


            </div>

            {/* Search Bar Overlay */}
            <AnimatePresence>
                {isSearchOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-white border-t border-gray-100 overflow-hidden"
                    >
                        <form onSubmit={handleSearch} className="container mx-auto px-6 py-8 relative">
                            <input
                                type="text"
                                autoFocus
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search our collections..."
                                className="w-full bg-cream py-5 px-8 outline-none text-charcoal tracking-widest uppercase text-xs"
                            />
                            <button type="submit" className="absolute right-12 top-1/2 -translate-y-1/2 text-gold">
                                <Search size={24} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>


            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl py-8 px-6 flex flex-col space-y-4 text-center border-t border-gray-100"
                    >
                        {!isAdmin ? (
                            <>
                                <Link href="/shop" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">Collections</Link>
                                <Link href="/shop?category=lehenga" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">Lehenga</Link>
                                <Link href="/shop?category=gown" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">Gowns</Link>
                                <Link href="/shop?category=kids" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">Kids Wear</Link>
                                <Link href="/shop?category=saree" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">Saree</Link>
                                <Link href="/shop?category=custom" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">Family Wear</Link>
                            </>
                        ) : (
                            <Link href="/admin" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-black text-boutique-red uppercase tracking-widest">Atelier Dashboard</Link>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
