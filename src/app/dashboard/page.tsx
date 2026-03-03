"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Package, MapPin, Phone, User, LogOut, Settings, History, ChevronRight, ShoppingBag, CreditCard } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function DashboardPage() {
    const [user, setUser] = useState<{ name: string, email: string, role?: string } | null>(null);
    const [orders, setOrders] = useState<any[]>([]);
    const [activeTab, setActiveTab] = useState<"orders" | "settings">("orders");
    const [newName, setNewName] = useState("");

    useEffect(() => {
        const savedUser = localStorage.getItem("user");
        if (savedUser) {
            const parsedUser = JSON.parse(savedUser);
            setUser(parsedUser);
            setNewName(parsedUser.name);

            // Load real orders from localStorage
            const savedOrders = localStorage.getItem(`orders_${parsedUser.email}`);
            if (savedOrders) setOrders(JSON.parse(savedOrders));
        }
        else window.location.href = "/login";
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("user");
        window.location.href = "/";
    };

    const handleUpdateProfile = (e: React.FormEvent) => {
        e.preventDefault();
        if (user) {
            const updatedUser = { ...user, name: newName };
            setUser(updatedUser);
            localStorage.setItem("user", JSON.stringify(updatedUser));
            alert("Profile updated successfully!");
        }
    };

    if (!user) return null;

    return (
        <div className="min-h-screen bg-white flex flex-col">
            <Navbar />

            <main className="flex-1 pt-48 pb-24 px-6 relative overflow-hidden">
                {/* Visual Background Elements */}
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-boutique-red/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 -z-10" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-charcoal/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 -z-10" />

                <div className="container mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-16">

                    {/* Sidebar / Profile Card */}
                    <aside className="lg:col-span-3 space-y-8 h-fit lg:sticky lg:top-36">
                        <div className="bg-white border border-gray-100 p-10 shadow-2xl relative overflow-hidden text-center group">
                            <div className="absolute top-0 left-0 w-full h-1 bg-boutique-red" />

                            <div className="relative mb-8">
                                <div className="w-24 h-24 bg-gradient-to-br from-cream to-gray-100 rounded-full flex items-center justify-center mx-auto text-boutique-black font-black text-3xl uppercase border border-gray-100 shadow-inner group-hover:scale-110 transition-transform duration-700">
                                    {user.name[0]}
                                </div>
                                {user.role === 'admin' && (
                                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-boutique-red text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-[0.2em] shadow-xl">
                                        Atelier Admin
                                    </div>
                                )}
                            </div>

                            <div className="space-y-1">
                                <h3 className="font-black text-boutique-black uppercase tracking-widest text-lg">{user.name}</h3>
                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">{user.email}</p>
                            </div>

                            <button
                                onClick={handleLogout}
                                className="mt-10 flex items-center justify-center space-x-3 text-[10px] font-black text-boutique-red uppercase tracking-[0.3em] hover:text-boutique-black transition-all duration-500 w-full py-4 border border-boutique-red/10 hover:border-boutique-black/10 group"
                            >
                                <LogOut size={14} className="group-hover:-translate-x-1 transition-transform" />
                                <span>End Session</span>
                            </button>
                        </div>

                        <nav className="border border-gray-100 overflow-hidden flex flex-col shadow-sm">
                            <button
                                onClick={() => setActiveTab("orders")}
                                className={`w-full text-left p-6 text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-500 flex items-center justify-between group ${activeTab === "orders" ? "bg-boutique-black text-white" : "text-gray-400 hover:bg-cream hover:text-boutique-black"}`}
                            >
                                <div className="flex items-center space-x-4">
                                    <History size={16} />
                                    <span>Order History</span>
                                </div>
                                <ChevronRight size={14} className={`transition-transform duration-500 ${activeTab === "orders" ? "translate-x-2" : "opacity-0 group-hover:opacity-100"}`} />
                            </button>
                            <button
                                onClick={() => setActiveTab("settings")}
                                className={`w-full text-left p-6 text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-500 flex items-center justify-between group ${activeTab === "settings" ? "bg-boutique-black text-white" : "text-gray-400 hover:bg-cream hover:text-boutique-black"}`}
                            >
                                <div className="flex items-center space-x-4">
                                    <Settings size={16} />
                                    <span>Profile Identity</span>
                                </div>
                                <ChevronRight size={14} className={`transition-transform duration-500 ${activeTab === "settings" ? "translate-x-2" : "opacity-0 group-hover:opacity-100"}`} />
                            </button>
                        </nav>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="p-10 bg-boutique-red/[0.03] border-l-2 border-boutique-red text-[11px] text-boutique-red/80 font-medium tracking-wide leading-relaxed italic"
                        >
                            <p className="font-black uppercase tracking-widest text-[9px] mb-3 not-italic text-boutique-red">Imperial Assurance</p>
                            Note: Shipping details and bespoke sizing are confirmed directly via our VIP WhatsApp service after each acquisition.
                        </motion.div>
                    </aside>

                    {/* Main Content */}
                    <section className="lg:col-span-9">
                        <AnimatePresence mode="wait">
                            {activeTab === "orders" ? (
                                <motion.div
                                    key="orders-tab"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="space-y-12"
                                >
                                    <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-gray-100 pb-10 gap-6">
                                        <div>
                                            <h1 className="text-4xl lg:text-7xl font-black text-boutique-black uppercase tracking-tighter leading-none">Your Acquisitions</h1>
                                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.4em] mt-6">Secure audit of your boutique history</p>
                                        </div>
                                        <div className="flex items-center space-x-6">
                                            <div className="text-right">
                                                <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest block mb-1">Total Pieces</span>
                                                <span className="text-2xl font-black text-boutique-black">{orders.reduce((acc, o) => acc + o.items.length, 0)}</span>
                                            </div>
                                            <div className="w-10 h-10 border border-gray-100 flex items-center justify-center rounded-sm">
                                                <ShoppingBag size={20} className="text-boutique-red" />
                                            </div>
                                        </div>
                                    </div>

                                    {orders.length > 0 ? (
                                        <div className="space-y-12">
                                            {orders.map((order: any, idx) => (
                                                <motion.div
                                                    key={order.id}
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: idx * 0.1 }}
                                                    className="bg-white border border-gray-100 p-10 hover:shadow-2xl transition-all duration-700 relative group overflow-hidden"
                                                >
                                                    <div className="absolute top-0 right-0 w-32 h-32 bg-boutique-red/[0.02] rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-1000" />

                                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
                                                        <div className="md:col-span-3">
                                                            <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-10">
                                                                <div className="px-6 py-3 bg-boutique-black text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-sm">
                                                                    Order {order.id}
                                                                </div>
                                                                <div className="flex items-center space-x-3">
                                                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                                                    <span className="text-[10px] font-black text-boutique-black uppercase tracking-widest">{order.status || 'Secured'}</span>
                                                                </div>
                                                                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest italic">{order.date}</span>
                                                            </div>

                                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                                                {order.items.map((item: any) => (
                                                                    <div key={item.id} className="flex items-center space-x-6 group/item">
                                                                        <div className="w-20 h-28 bg-cream border border-gray-100 overflow-hidden flex-shrink-0">
                                                                            <img
                                                                                src={item.image}
                                                                                alt={item.name}
                                                                                className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-700"
                                                                                onError={(e) => {
                                                                                    const target = e.target as HTMLImageElement;
                                                                                    target.src = "https://via.placeholder.com/400x533?text=Boutique+Piece";
                                                                                }}
                                                                            />
                                                                        </div>
                                                                        <div className="flex flex-col justify-center">
                                                                            <h4 className="text-sm font-black text-boutique-black uppercase tracking-tight leading-tight">{item.name}</h4>
                                                                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-2 px-3 py-1 border border-gray-50 h-fit w-fit">Quantity: {item.quantity}</p>
                                                                        </div>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>

                                                        <div className="flex flex-col justify-between items-end text-right pt-6 md:pt-0 border-t md:border-t-0 md:border-l border-gray-50 md:pl-12">
                                                            <div>
                                                                <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest block mb-1">Acquisition Value</span>
                                                                <span className="text-3xl font-black text-boutique-black tracking-tighter">Rs. {order.total.toLocaleString()}</span>
                                                            </div>
                                                            <div className="mt-8 space-y-3">
                                                                <div className="flex items-center justify-end space-x-2 text-gray-400 group-hover:text-boutique-red transition-colors">
                                                                    <CreditCard size={14} />
                                                                    <span className="text-[9px] font-black uppercase tracking-widest">Digital Payment Verified</span>
                                                                </div>
                                                                <div className="flex items-center justify-end space-x-2 text-gray-400">
                                                                    <MapPin size={14} />
                                                                    <span className="text-[9px] font-black uppercase tracking-widest">Boutique Delivery</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-40 border border-dashed border-gray-200 bg-white relative overflow-hidden group">
                                            <div className="absolute inset-0 bg-cream/30 translate-y-full group-hover:translate-y-0 transition-transform duration-700" />
                                            <div className="relative z-10">
                                                <Package size={64} className="mx-auto mb-10 text-gray-100 group-hover:text-boutique-red transition-colors duration-700 stroke-1" />
                                                <h3 className="text-xl font-black text-boutique-black uppercase tracking-[0.4em] mb-4">The Wardrobe is Currently Pristine</h3>
                                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] max-w-xs mx-auto leading-loose">
                                                    No acquisitions found in your record. Begin your journey with our latest collections.
                                                </p>
                                                <motion.button
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    onClick={() => window.location.href = '/shop'}
                                                    className="mt-12 px-12 py-5 bg-boutique-black text-white text-[10px] font-black uppercase tracking-[0.4em] hover:bg-boutique-red transition-colors shadow-2xl"
                                                >
                                                    Explore Collections
                                                </motion.button>
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="settings-tab"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="bg-white border border-gray-100 p-16 shadow-2xl relative overflow-hidden"
                                >
                                    <div className="absolute top-0 left-0 w-2 h-full bg-boutique-red" />

                                    <div className="mb-20">
                                        <h2 className="text-4xl lg:text-7xl font-black text-boutique-black uppercase tracking-tighter leading-none mb-8">Profile Identity</h2>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.4em]">Manage your boutique personal details</p>
                                    </div>

                                    <form onSubmit={handleUpdateProfile} className="max-w-xl space-y-12">
                                        <div className="space-y-4">
                                            <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-300">Identity Name</label>
                                            <input
                                                type="text"
                                                value={newName}
                                                onChange={(e) => setNewName(e.target.value)}
                                                className="w-full border-b-2 border-gray-50 py-5 outline-none focus:border-boutique-red transition-all text-boutique-black text-2xl font-black uppercase tracking-tight placeholder:text-gray-100"
                                                placeholder="Your full name"
                                            />
                                        </div>
                                        <div className="space-y-4 opacity-100">
                                            <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-300">Official Contact</label>
                                            <div className="flex items-center space-x-6 border-b-2 border-gray-50 py-5">
                                                <span className="text-xl font-black text-gray-200 tracking-tight italic select-none">{user.email}</span>
                                                <span className="px-3 py-1 bg-cream text-[8px] font-black text-gray-400 uppercase tracking-widest rounded-full">Secured Email</span>
                                            </div>
                                        </div>

                                        <div className="pt-10">
                                            <button
                                                type="submit"
                                                className="h-20 px-20 bg-boutique-black text-white text-[11px] font-black tracking-[0.4em] uppercase hover:bg-boutique-red transition-all duration-500 shadow-[0_20px_40px_rgba(0,0,0,0.2)] hover:shadow-boutique-red/20 relative overflow-hidden group"
                                            >
                                                <span className="relative z-10">Verify & Save Changes</span>
                                                <div className="absolute inset-0 bg-boutique-red translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                                            </button>
                                        </div>
                                    </form>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
}
