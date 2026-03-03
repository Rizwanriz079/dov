"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative h-screen w-full flex items-center overflow-hidden bg-cream">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/bridal_boutique_hero_1772535203425.png"
                    alt="Dov Boutique Excellence"
                    fill
                    priority
                    className="object-cover object-center scale-110 blur-[0.5px]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-boutique-black/80 via-boutique-black/40 to-transparent" />
            </div>

            <div className="container mx-auto px-6 relative z-10 text-white">
                <motion.div
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="max-w-3xl"
                >
                    <motion.span
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-boutique-red font-black tracking-[0.5em] uppercase mb-8 block text-[10px]"
                    >
                        Atelier Darlings of Venus
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 1 }}
                        className="text-7xl md:text-9xl font-black leading-[0.85] mb-10 tracking-tighter"
                    >
                        Bespoke <br />
                        <span className="text-white outline-text opacity-90">Couture.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 1 }}
                        className="text-lg md:text-xl text-gray-300 mb-14 max-w-lg leading-relaxed font-medium italic"
                    >
                        Where every thread tells a tale of luxury. Handcrafted bridal and designer wear
                        from the heart of Moonalungal.
                    </motion.p>

                    <div className="flex flex-wrap gap-6 font-bold tracking-[0.2em] text-[10px] uppercase">
                        <Link href="/shop" className="px-12 py-5 bg-boutique-red hover:bg-white hover:text-boutique-black text-white shadow-xl transition-all duration-500">
                            Explore Shop
                        </Link>
                        <Link href="/about" className="px-12 py-5 bg-transparent border border-white/30 hover:border-white text-white transition-all duration-500">
                            Our Story
                        </Link>
                    </div>
                </motion.div>

            </div>

            {/* Side Decorative Text */}
            <div className="absolute bottom-10 right-10 hidden lg:block">
                <span className="text-white/5 text-9xl font-black rotate-90 origin-bottom-right translate-y-[-100px] select-none tracking-tighter">
                    DOV BOUTIQUE
                </span>
            </div>
        </section>
    );
}
