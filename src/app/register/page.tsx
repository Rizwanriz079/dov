"use client";

import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

export default function RegisterPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        const newUser = { name, email, role: 'customer', joinedDate: new Date().toLocaleDateString() };

        // Save current session
        localStorage.setItem("user", JSON.stringify(newUser));

        // Save to global user list for admin
        const allUsers = JSON.parse(localStorage.getItem("boutique_users") || "[]");
        if (!allUsers.find((u: any) => u.email === email)) {
            allUsers.push(newUser);
            localStorage.setItem("boutique_users", JSON.stringify(allUsers));
        }

        window.location.href = "/";
    };


    return (
        <div className="min-h-screen bg-cream">
            <Navbar />
            <main className="flex items-center justify-center pt-48 pb-24 px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-md bg-white p-12 shadow-[0_20px_50px_rgba(0,0,0,0.1)] space-y-10 border-t-4 border-boutique-red"
                >
                    <div className="text-center">
                        <h1 className="text-3xl font-black text-boutique-black tracking-widest uppercase">Create Account</h1>
                        <p className="text-gray-400 mt-2 text-xs font-bold tracking-widest uppercase italic">Join the Darlings of Venus</p>
                    </div>

                    <form onSubmit={handleRegister} className="space-y-6">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Member Name</label>
                            <input
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full border-b border-gray-100 py-3 focus:outline-none focus:border-boutique-red text-boutique-black font-medium transition-colors"
                                placeholder="Full Name"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Email Identity</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full border-b border-gray-100 py-3 focus:outline-none focus:border-boutique-red text-boutique-black font-medium transition-colors"
                                placeholder="customer@example.com"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Secure Key</label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full border-b border-gray-100 py-3 focus:outline-none focus:border-boutique-red text-boutique-black font-medium transition-colors"
                                placeholder="••••••••"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full h-14 bg-boutique-black text-white font-bold tracking-[0.2em] uppercase hover:bg-boutique-red transition-all duration-300 shadow-xl"
                        >
                            Become a Patron
                        </button>
                    </form>

                    <div className="text-center text-sm text-gray-500">
                        Already have an account?{" "}
                        <Link href="/login" className="text-boutique-red font-bold hover:underline underline-offset-4">Sign In</Link>
                    </div>
                </motion.div>
            </main>
            <Footer />
        </div>
    );
}
