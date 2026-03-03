"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { products as initialProducts } from "@/data/products";

export default function Home() {
  const [products, setProducts] = useState<any[]>(initialProducts);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => {
        const saved = localStorage.getItem("boutique_products");
        if (saved) setProducts(JSON.parse(saved));
      });
  }, []);

  // Show latest 4 pieces on home screen
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        <Hero />

        {/* Collections Title */}
        <section className="pt-32 pb-12 px-6 bg-cream overflow-hidden">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-gray-100 pb-16"
            >
              <div className="max-w-xl">
                <motion.span
                  initial={{ opacity: 0, letterSpacing: "0.2em" }}
                  whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
                  transition={{ delay: 0.3, duration: 1 }}
                  className="text-boutique-red font-black uppercase text-[10px] mb-6 block"
                >
                  Bespoke Selections
                </motion.span>
                <h2 className="text-6xl md:text-8xl font-black text-boutique-black tracking-tighter leading-[0.85] mb-8">
                  The New <br /> <span className="text-boutique-red italic">Arrivals.</span>
                </h2>
                <p className="text-gray-400 font-medium italic text-lg leading-relaxed">
                  Curated for the modern connoisseur of fine hand-crafted couture.
                </p>
              </div>
              <Link href="/shop" className="group flex items-center space-x-6 text-boutique-black font-black uppercase tracking-[0.3em] text-[11px] h-12 hover:text-boutique-red transition-colors">
                <span>Explore Entire Shop</span>
                <div className="w-12 h-[1px] bg-charcoal group-hover:bg-boutique-red group-hover:w-16 transition-all duration-500" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="pb-32 px-6 bg-cream">
          <div className="container mx-auto">

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10"
            >
              {featuredProducts.length > 0 ? featuredProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.8 }}
                >
                  <ProductCard {...product} />
                </motion.div>
              )) : (
                <div className="col-span-full py-20 text-center italic text-gray-400">Loading newest collection...</div>
              )}
            </motion.div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="py-48 px-6 bg-boutique-black text-white relative overflow-hidden group">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 0.03, scale: 1 }}
            transition={{ duration: 3, ease: "easeOut" }}
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none text-[32vw] font-black whitespace-nowrap select-none opacity-5 flex items-center justify-center"
          >
            ATELIER
          </motion.div>

          <div className="container mx-auto relative z-10 max-w-5xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="space-y-12"
            >
              <span className="text-boutique-red text-[10px] font-black uppercase tracking-[0.6em] block">Darlings of Venus &bull; Core Values</span>
              <h3 className="text-5xl md:text-8xl font-black tracking-tighter leading-none">
                Masterpieces Hand-Finished <br /> in our <span className="text-boutique-red italic">Kerala Atelier.</span>
              </h3>
              <p className="text-gray-400 text-xl font-medium leading-relaxed max-w-2xl mx-auto italic">
                &quot;Every thread is a promise of imperial quality, where tradition meets modern avant-garde bridal couture.&quot;
              </p>
              <div className="pt-8 flex justify-center">
                <div className="w-16 h-[2px] bg-boutique-red animate-pulse" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Location Section */}
        <section className="py-48 px-6 bg-white overflow-hidden">
          <div className="container mx-auto flex flex-col lg:flex-row items-center gap-24">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="w-full lg:w-3/5"
            >
              <div className="aspect-[16/10] bg-cream relative overflow-hidden shadow-2xl group border border-gray-100">
                <iframe
                  src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=DOV%20Boutique,%20Corporation%20Office%20Road,%20Kozhikode+(DOV%20Boutique)&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  className="grayscale hover:grayscale-0 transition-all duration-1000"
                  title="Dov Boutique Location Map"
                ></iframe>
                <div className="absolute inset-0 pointer-events-none border-[24px] border-white/10 group-hover:border-white/0 transition-all duration-1000" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="w-full lg:w-2/5 space-y-12"
            >
              <div className="space-y-6">
                <span className="text-boutique-red text-[10px] font-black uppercase tracking-[0.5em] block">Our Flagship Showroom</span>
                <h4 className="text-5xl md:text-6xl font-black text-boutique-black tracking-tight leading-none uppercase">Visit our <br /> Showroom.</h4>
                <div className="h-1 w-20 bg-boutique-red" />
              </div>

              <div className="space-y-10 pt-4">
                <div className="flex items-start space-x-6 group">
                  <div className="w-12 h-12 bg-cream flex items-center justify-center text-boutique-red transition-all duration-500 group-hover:bg-boutique-red group-hover:text-white">
                    <ArrowRight size={20} />
                  </div>
                  <div>
                    <h5 className="font-black text-[10px] tracking-widest uppercase mb-2 text-boutique-black">The Residence</h5>
                    <p className="text-gray-400 font-medium leading-relaxed text-sm">Corporation Office Road, <br /> Moonalungal, Mananchira, Kozhikode</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6 group">
                  <div className="w-12 h-12 bg-cream flex items-center justify-center text-boutique-red transition-all duration-500 group-hover:bg-boutique-red group-hover:text-white">
                    <ArrowRight size={20} />
                  </div>
                  <div>
                    <h5 className="font-black text-[10px] tracking-widest uppercase mb-2 text-boutique-black">Boutique Hours</h5>
                    <div className="text-gray-400 font-medium leading-loose text-[11px] uppercase tracking-wider">
                      Tue - Sat: 10:00 AM – 9:00 PM <br />
                      Sunday: 11:00 AM – 7:00 PM <br />
                      Monday: 10:00 AM – 9:00 PM
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-8">
                <Link href="https://maps.google.com" target="_blank" className="inline-flex h-16 items-center px-12 bg-boutique-black text-white font-black hover:bg-boutique-red transition-all duration-500 tracking-[0.3em] text-[10px] uppercase shadow-2xl group">
                  <span>Get Directions</span>
                  <ArrowRight size={16} className="ml-4 group-hover:translate-x-3 transition-transform duration-500" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
