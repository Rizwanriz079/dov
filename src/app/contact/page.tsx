"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            <main className="pt-48 pb-24 px-6">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl lg:text-5xl font-bold text-charcoal mb-4 uppercase tracking-[0.2em]">Contact Us</h1>
                        <p className="text-gray-400 max-w-md mx-auto italic leading-relaxed">
                            Have a custom design in mind? Reach out to our boutique designers today.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-cream p-12 shadow-sm"
                        >
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Your Name</label>
                                        <input type="text" className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-gold transition-colors" placeholder="Jane Doe" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                                        <input type="email" className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-gold transition-colors" placeholder="jane@example.com" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Subject</label>
                                    <select className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-gold transition-colors">
                                        <option>Custom Bridal Inquiry</option>
                                        <option>Order Status</option>
                                        <option>General Feedback</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Message</label>
                                    <textarea rows={4} className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-gold transition-colors" placeholder="Tell us about your requirements..."></textarea>
                                </div>
                                <button className="w-full h-16 bg-charcoal text-white font-bold tracking-widest uppercase hover:bg-gold transition-all flex items-center justify-center space-x-3">
                                    <Send size={18} />
                                    <span>Send Message</span>
                                </button>
                            </form>
                        </motion.div>

                        {/* Info */}
                        <div className="space-y-12">
                            <div className="space-y-8">
                                <h3 className="text-2xl font-bold text-charcoal tracking-widest uppercase">The Boutique</h3>

                                <div className="flex items-start space-x-6">
                                    <div className="w-12 h-12 bg-gold/10 flex items-center justify-center rounded-full text-gold shrink-0">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-charcoal mb-1">Our Location</h4>
                                        <p className="text-gray-500 text-sm leading-relaxed">Mini Bypass Rd, near Kalipoika, Azhakodi Nagar, Thiruthiyad, Kozhikode, Kerala 673004</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-6">
                                    <div className="w-12 h-12 bg-gold/10 flex items-center justify-center rounded-full text-gold shrink-0">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-charcoal mb-1">Call Us</h4>
                                        <p className="text-gray-500 text-sm leading-relaxed">+91 98765 43210</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-6">
                                    <div className="w-12 h-12 bg-gold/10 flex items-center justify-center rounded-full text-gold shrink-0">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-charcoal mb-1">Email Inquiry</h4>
                                        <p className="text-gray-500 text-sm leading-relaxed">concierge@annclothing.com</p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 border-t border-gray-100">
                                <h4 className="font-bold text-charcoal mb-4 uppercase text-xs tracking-[0.2em]">Boutique Hours</h4>
                                <div className="grid grid-cols-2 gap-4 text-sm text-gray-500">
                                    <span>Monday - Saturday:</span>
                                    <span className="text-charcoal font-medium">11:00 AM - 8:30 PM</span>
                                    <span>Sunday:</span>
                                    <span className="text-charcoal font-medium">12:30 PM - 7:00 PM</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
