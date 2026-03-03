"use client";

import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            <main className="pt-32">
                {/* Story Hero */}
                <section className="py-24 px-6 bg-cream overflow-hidden">
                    <div className="container mx-auto">
                        <div className="flex flex-col lg:flex-row items-center gap-16">
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="w-full lg:w-1/2"
                            >
                                <span className="text-boutique-red font-bold tracking-[0.4em] uppercase mb-4 block text-sm">Our Heritage</span>
                                <h1 className="text-5xl md:text-6xl font-black text-boutique-black mb-10 leading-tight">
                                    Darlings of <br />
                                    <span className="text-boutique-red italic">Venus Excellence</span>
                                </h1>
                                <p className="text-gray-600 leading-relaxed text-lg mb-8 italic">
                                    Founded with a passion for high-fashion and darlings&apos; wear, DOV Boutique (Darlings of Venus)
                                    has become a hallmark of bespoke luxury in the heart of Kozhikode.
                                    Located near the Old Corporation Office at Moonalingal, we specialize in curating
                                    exclusive bridal masterpieces and designer collections.
                                </p>
                                <p className="text-gray-600 leading-relaxed text-lg border-l-4 border-boutique-red pl-6 py-2 mb-12 bg-cream/10">
                                    &quot;At DOV, we don&apos;t just create garments; we craft legacies of elegance
                                    for every darlings&apos; first steps and every bride&apos;s grand walk.&quot;
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="w-full lg:w-1/2 relative aspect-[4/5]"
                            >
                                <div className="absolute inset-0 bg-boutique-red/5 -translate-x-4 translate-y-4" />
                                <Image
                                    src="/images/bridal_boutique_hero_1772535203425.png"
                                    alt="Dov Boutique Showroom"
                                    fill
                                    className="object-cover relative z-10 shadow-2xl scale-105"
                                />
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Philosophy */}
                <section className="py-32 px-6">
                    <div className="container mx-auto text-center max-w-4xl">
                        <h2 className="text-4xl font-black text-boutique-black mb-16 uppercase tracking-[0.2em]">Our Bespoke Philosophy</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="space-y-4 p-10 bg-cream hover:bg-boutique-red hover:text-white transition-all duration-700 group border border-gray-50">
                                <h3 className="text-lg font-black group-hover:text-white uppercase tracking-widest">Quality</h3>
                                <p className="text-xs leading-relaxed text-gray-500 group-hover:text-white/80">Only the finest silks and authentic hand-embellishments sourced for DOV masterpieces.</p>
                            </div>
                            <div className="space-y-4 p-10 bg-cream hover:bg-boutique-red hover:text-white transition-all duration-700 group border border-gray-50">
                                <h3 className="text-lg font-black group-hover:text-white uppercase tracking-widest">Artistry</h3>
                                <p className="text-xs leading-relaxed text-gray-500 group-hover:text-white/80">Every stitch is a testament to the master tailors of the Darlings of Venus.</p>
                            </div>
                            <div className="space-y-4 p-10 bg-cream hover:bg-boutique-red hover:text-white transition-all duration-700 group border border-gray-50">
                                <h3 className="text-lg font-black group-hover:text-white uppercase tracking-widest">Couture</h3>
                                <p className="text-xs leading-relaxed text-gray-500 group-hover:text-white/80">Individual care and perfect fittings for every custom darlings&apos; and bridal order.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Location Teaser */}
                <section className="py-24 px-6 bg-boutique-black text-white text-center rounded-t-[50px]">
                    <div className="container mx-auto max-w-2xl">
                        <h2 className="text-3xl font-black mb-8 italic text-boutique-red tracking-tight">Visit Our Showroom Today</h2>
                        <p className="text-gray-400 mb-10 leading-relaxed text-sm tracking-wide">
                            Step into our world of bespoke luxury at Corporation Office Road, Moonalungal, Kozhikode.
                            Discover the fabrics and craft that define DOV Boutique.
                        </p>
                        <div className="h-0.5 w-24 bg-boutique-red mx-auto shadow-glow shadow-boutique-red" />
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
