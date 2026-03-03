"use client";

import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, AlertCircle } from "lucide-react";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        // Simulate admin verification
        if (email === "admin@dovboutique.com") {
            if (password !== "admin123") {
                setError("Invalid administrator credentials. Access Denied.");
                return;
            }
        }

        const role = email === "admin@dovboutique.com" ? "admin" : "customer";

        // For demonstration, we allow any password for regular customers 
        // but enforce 'admin123' for the admin account.

        localStorage.setItem("user", JSON.stringify({
            name: email === "admin@dovboutique.com" ? "Atelier Manager" : email.split('@')[0],
            email,
            role
        }));

        window.location.href = role === "admin" ? "/admin" : "/";
    };


    return (
        <div className="min-h-screen bg-cream">
            <Navbar />
            <main className="flex items-center justify-center pt-48 pb-24 px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-md bg-white p-12 shadow-[0_20px_50px_rgba(0,0,0,0.1)] space-y-8 border-t-4 border-boutique-red"
                >
                    <div className="text-center">
                        <h1 className="text-3xl font-bold text-charcoal tracking-widest uppercase">Welcome Back</h1>
                        <p className="text-gray-400 mt-2">Sign in to your boutique account</p>
                    </div>

                    <AnimatePresence>
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="bg-red-50 border-l-4 border-red-500 p-4 flex items-center space-x-3"
                            >
                                <AlertCircle size={18} className="text-red-500" />
                                <span className="text-[11px] font-bold text-red-600 uppercase tracking-widest">{error}</span>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full border-b border-gray-100 py-3 focus:outline-none focus:border-boutique-red transition-colors text-boutique-black placeholder:text-gray-200"
                                placeholder="customer@example.com"
                            />
                        </div>
                        <div className="relative">
                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Password</label>
                            <input
                                type={showPassword ? "text" : "password"}
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full border-b border-gray-100 py-3 pr-10 focus:outline-none focus:border-boutique-red transition-colors text-boutique-black placeholder:text-gray-200"
                                placeholder="••••••••"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-0 bottom-3 text-gray-300 hover:text-boutique-red transition-colors"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>

                        <button
                            type="submit"
                            className="w-full h-14 bg-boutique-black text-white font-bold tracking-[0.2em] uppercase hover:bg-boutique-red transition-all duration-300 shadow-lg"
                        >
                            Sign In
                        </button>
                    </form>

                    <div className="text-center text-sm text-gray-500">
                        Don&apos;t have an account?{" "}
                        <Link href="/register" className="text-boutique-red font-bold hover:underline underline-offset-4">Create One</Link>
                    </div>
                </motion.div>
            </main>
            <Footer />
        </div>
    );
}
