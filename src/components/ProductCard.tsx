"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";

interface ProductCardProps {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
}

export default function ProductCard({ id, name, price, image, category }: ProductCardProps) {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="group"
        >
            <Link href={`/product/${id}`}>
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                    <Image
                        src={image.startsWith('http') || image.startsWith('/') ? image : `/${image}`}
                        alt={name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        onError={(e: any) => {
                            e.currentTarget.src = "/images/placeholder.png";
                        }}
                    />
                    {/* Quick Add Overlay */}
                    <div className="absolute inset-0 bg-charcoal/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <button className="bg-white text-charcoal p-4 rounded-full shadow-xl translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                            <ShoppingBag size={24} />
                        </button>
                    </div>
                </div>
            </Link>

            <div className="mt-8 text-center px-2">
                <p className="text-[10px] text-boutique-red font-black uppercase tracking-[0.3em] mb-3">{category}</p>
                <h3 className="text-[15px] font-black text-boutique-black group-hover:text-boutique-red transition-all duration-300 uppercase tracking-tight leading-tight h-10 line-clamp-2">
                    <Link href={`/product/${id}`}>{name}</Link>
                </h3>
                <div className="h-0.5 w-6 bg-gray-100 mx-auto my-4 group-hover:w-12 group-hover:bg-boutique-red transition-all duration-500" />
                <p className="text-lg font-black text-boutique-black/80 font-mono">
                    Rs. {price.toLocaleString()}
                </p>
            </div>
        </motion.div>
    );
}
