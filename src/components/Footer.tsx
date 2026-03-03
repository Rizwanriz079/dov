import Link from "next/link";
import { Instagram, Facebook, Phone, MapPin, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-charcoal text-gray-300 py-20 px-6">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                {/* Brand Info */}
                <div className="space-y-6">
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center space-x-3 group">
                            <div className="w-10 h-10 bg-boutique-red rounded-full flex items-center justify-center text-white font-black text-lg shadow-md transition-transform duration-500">
                                DOV
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl font-bold tracking-tighter text-white leading-none">DOV</span>
                                <span className="text-[8px] font-bold tracking-[0.2em] text-gray-500 uppercase leading-none mt-1">Darlings of Venus</span>
                            </div>
                        </Link>
                        <p className="text-sm leading-relaxed max-w-xs text-gray-400">
                            Exquisite boutique fashion in the heart of Kozhikode. Specialized in darlings&apos; wear, elegant gowns, and custom bridal masterpieces.
                        </p>
                        <div className="flex space-x-4">
                            <Link href="#" className="hover:text-boutique-red transition-colors"><Instagram size={20} /></Link>
                            <Link href="#" className="hover:text-boutique-red transition-colors"><Facebook size={20} /></Link>
                        </div>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-white font-bold uppercase tracking-[0.2em] mb-8 text-[11px]">Collections</h3>
                    <ul className="space-y-4 text-sm text-gray-400">
                        <li><Link href="/shop" className="hover:text-boutique-red transition-colors">Our Collections</Link></li>
                        <li><Link href="/about" className="hover:text-boutique-red transition-colors">Our Story</Link></li>
                        <li><Link href="/shop?category=lehenga" className="hover:text-boutique-red transition-colors">Lehenga</Link></li>
                        <li><Link href="/shop?category=gown" className="hover:text-boutique-red transition-colors">Bridal Gowns</Link></li>
                        <li><Link href="/shop?category=kids" className="hover:text-boutique-red transition-colors">Kids Wear</Link></li>
                    </ul>
                </div>


                {/* Customer Care */}
                <div>
                    <h3 className="text-white font-bold uppercase tracking-[0.2em] mb-8 text-[11px]">Customer Care</h3>
                    <ul className="space-y-4 text-sm text-gray-400">
                        <li><Link href="/shipping" className="hover:text-boutique-red transition-colors">Shipping Policy</Link></li>
                        <li><Link href="/returns" className="hover:text-boutique-red transition-colors">Returns & Exchanges</Link></li>
                        <li><Link href="/faq" className="hover:text-boutique-red transition-colors">FAQs</Link></li>
                        <li><Link href="/contact" className="hover:text-boutique-red transition-colors">Contact Us</Link></li>
                    </ul>
                </div>

                {/* Store Info */}
                <div>
                    <h3 className="text-white font-bold uppercase tracking-[0.2em] mb-8 text-[11px]">Our Store</h3>
                    <ul className="space-y-6 text-sm text-gray-400">
                        <li className="flex items-start space-x-3 text-boutique-red">
                            <MapPin size={18} className="shrink-0" />
                            <span className="text-gray-400">Corporation Office Road, Moonalungal, Mananchira, Kozhikode, Kerala 673032</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <Phone size={18} className="text-boutique-red" />
                            <span className="hover:text-white transition-colors">096458 21000</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <Mail size={18} className="text-boutique-red" />
                            <span className="hover:text-white transition-colors">hello@dovboutique.com</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="container mx-auto mt-20 pt-8 border-t border-white/5 text-center text-[10px] tracking-[0.3em] uppercase text-gray-600">
                <p>&copy; {new Date().getFullYear()} DOV Boutique. Crafted with Darlings of Venus.</p>
            </div>
        </footer>
    );
}
