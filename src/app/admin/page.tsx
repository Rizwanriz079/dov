"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    Plus, Edit, Trash, BarChart3, Package,
    ShoppingCart, Users, Image as ImageIcon,
    X, Save, Search, TrendingUp, Calendar, ExternalLink,
    LogOut, Settings
} from "lucide-react";
import { products as initialProducts } from "@/data/products";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-cream flex items-center justify-center"><div className="animate-pulse font-black text-boutique-red uppercase tracking-[0.5em] text-[10px]">Processing Auth...</div></div>}>
            <AdminContent />
        </Suspense>
    );
}

function AdminContent() {
    const searchParams = useSearchParams();
    const [activeTab, setActiveTab] = useState("analytics");
    const [products, setProducts] = useState<any[]>([]);
    const [users, setUsers] = useState<any[]>([]);
    const [orders, setOrders] = useState<any[]>([]);
    const [isProductModalOpen, setIsProductModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<any>(null);

    // Initial load
    useEffect(() => {
        // Tab check from query params
        const tab = searchParams.get('tab');
        if (tab) {
            setActiveTab(tab);
        }

        // Basic Security Check
        const user = JSON.parse(localStorage.getItem("user") || "{}");
        if (user.role !== "admin") {
            window.location.href = "/login";
            return;
        }

        // Load products
        fetch('/api/products')
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => {
                const savedProducts = localStorage.getItem("boutique_products");
                if (savedProducts) {
                    setProducts(JSON.parse(savedProducts));
                } else {
                    setProducts(initialProducts);
                    localStorage.setItem("boutique_products", JSON.stringify(initialProducts));
                }
            });

        // Load users
        const savedUsers = localStorage.getItem("boutique_users");
        if (savedUsers) {
            setUsers(JSON.parse(savedUsers));
        }

        // Load all orders
        const savedOrders = localStorage.getItem("boutique_all_orders");
        if (savedOrders) {
            setOrders(JSON.parse(savedOrders));
        }
    }, [searchParams]);

    const handleLogout = () => {
        if (confirm("Are you sure you want to end your administrative session?")) {
            localStorage.removeItem("user");
            window.location.href = "/";
        }
    };

    const handleDeleteProduct = async (id: string) => {
        if (confirm("Are you sure you want to remove this piece from the collection?")) {
            const updated = products.filter(p => p.id !== id);
            setProducts(updated);
            localStorage.setItem("boutique_products", JSON.stringify(updated));
            try {
                await fetch('/api/products', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(updated)
                });
            } catch (err) { }
        }
    };

    const handleSaveProduct = (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget as HTMLFormElement);
        let imagePath = (formData.get("image") as string) || "/images/placeholder.png";
        if (imagePath && !imagePath.startsWith("http") && !imagePath.startsWith("/")) {
            imagePath = "/" + imagePath;
        }

        const productData = {
            id: editingProduct?.id || `p-${Date.now()}`,
            name: formData.get("name"),
            price: Number(formData.get("price")),
            image: imagePath,
            category: formData.get("category"),
            subCategory: formData.get("subCategory"),
            stock: Number(formData.get("stock")),
            fabric: formData.get("fabric"),
            description: formData.get("description"),
        };

        let updated;
        if (editingProduct) {
            updated = products.map(p => p.id === editingProduct.id ? productData : p);
        } else {
            updated = [productData, ...products];
        }

        setProducts(updated);
        localStorage.setItem("boutique_products", JSON.stringify(updated));

        fetch('/api/products', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updated)
        }).catch(err => console.error(err));

        setIsProductModalOpen(false);
        setEditingProduct(null);
    };

    return (
        <div className="min-h-screen bg-[#FDFBF9] flex flex-col font-sans">
            <Navbar />

            <div className="flex-1 pt-32 pb-24 px-6">
                <div className="container mx-auto max-w-7xl">

                    {/* Admin Header */}
                    <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b-2 border-gray-100 pb-10">
                        <div>
                            <motion.h1
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="text-5xl lg:text-7xl font-black text-boutique-black tracking-tighter uppercase leading-none"
                            >
                                Atelier <span className="text-boutique-red">Control</span>
                            </motion.h1>
                            <p className="text-gray-400 mt-4 text-[10px] font-black tracking-[0.4em] uppercase">Darlings of Venus &bull; Imperial Management</p>
                        </div>
                        <div className="flex items-center space-x-6">
                            <div className="bg-white border-2 border-boutique-red/10 px-8 py-4 shadow-2xl rounded-sm flex items-center space-x-4">
                                <div className="w-3 h-3 bg-boutique-red rounded-full animate-ping" />
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-boutique-black">System Live</span>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        {/* Custom High-End Sidebar */}
                        <aside className="lg:col-span-3 space-y-3">
                            <div className="bg-boutique-black p-8 mb-8 rounded-sm shadow-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-boutique-red/5 blur-2xl group-hover:bg-boutique-red/20 transition-colors duration-700" />
                                <div className="relative z-10 flex items-center space-x-4 mb-6">
                                    <div className="w-12 h-12 bg-white flex items-center justify-center text-boutique-black font-black text-xl rounded-sm">
                                        DOV
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-[8px] font-black text-boutique-red uppercase tracking-[0.4em] mb-1">Authenticated</p>
                                        <p className="text-white font-black uppercase tracking-tight text-xs truncate">Manager Access</p>
                                    </div>
                                </div>
                                <div className="h-[1px] w-full bg-white/10 mb-6" />
                                <button
                                    onClick={() => setActiveTab('settings')}
                                    className="flex items-center space-x-3 text-gray-400 hover:text-white transition-all cursor-pointer w-[calc(100%+2rem)] -ml-4 px-4 py-3 hover:bg-white/5 group/profile"
                                >
                                    <div className="w-8 h-8 rounded-full bg-boutique-red/10 flex items-center justify-center group-hover/profile:bg-boutique-red transition-colors duration-500">
                                        <Users size={12} className="text-boutique-red group-hover/profile:text-white transition-colors" />
                                    </div>
                                    <div className="flex-1">
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em] leading-none mb-1 block">Account</span>
                                        <span className="text-[8px] font-bold text-gray-500 uppercase tracking-widest">Admin Profile</span>
                                    </div>
                                </button>
                                <button
                                    onClick={handleLogout}
                                    className="mt-4 flex items-center space-x-2 text-[8px] font-black text-red-500 uppercase tracking-[0.4em] hover:text-red-400 transition-colors w-full pt-4 border-t border-white/5 text-left"
                                >
                                    <LogOut size={12} />
                                    <span>End Session</span>
                                </button>
                            </div>

                            <div className="space-y-1">
                                <p className="text-[9px] font-black text-gray-300 uppercase tracking-[0.4em] mb-4 ml-4">Command Center</p>
                                <AdminSidebarLink
                                    active={activeTab === 'analytics'}
                                    onClick={() => setActiveTab('analytics')}
                                    icon={<BarChart3 size={18} />}
                                    label="Insights"
                                />
                                <AdminSidebarLink
                                    active={activeTab === 'products'}
                                    onClick={() => setActiveTab('products')}
                                    icon={<Package size={18} />}
                                    label="Inventory"
                                />
                                <AdminSidebarLink
                                    active={activeTab === 'orders'}
                                    onClick={() => setActiveTab('orders')}
                                    icon={<ShoppingCart size={18} />}
                                    label="Orders"
                                    badge="VIP"
                                />
                                <AdminSidebarLink
                                    active={activeTab === 'users'}
                                    onClick={() => setActiveTab('users')}
                                    icon={<Users size={18} />}
                                    label="Customers"
                                />
                                <AdminSidebarLink
                                    active={activeTab === 'settings'}
                                    onClick={() => setActiveTab('settings')}
                                    icon={<Settings size={18} />}
                                    label="Settings"
                                />
                            </div>
                        </aside>

                        {/* Main Content Area */}
                        <main className="lg:col-span-9">
                            {activeTab === "analytics" && (
                                <div className="space-y-12 animate-in fade-in slide-in-from-right-4 duration-700">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <StatsCard label="Market Valuation" value={`Rs. ${(products.reduce((acc: number, p: any) => acc + (p.price * p.stock), 0)).toLocaleString()}`} trend="+12.5%" icon={<TrendingUp size={24} />} />
                                        <StatsCard label="Conversion Index" value="4.2%" trend="+0.8%" icon={<ExternalLink size={24} />} />
                                        <StatsCard label="Patron Growth" value={users.length.toString()} trend="+5" icon={<Users size={24} />} />
                                    </div>

                                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                                        <div className="xl:col-span-2 bg-white border border-gray-100 p-10 shadow-sm relative overflow-hidden">
                                            <div className="absolute top-0 right-0 w-64 h-64 bg-boutique-red/5 blur-3xl -translate-y-1/2 translate-x-1/2" />
                                            <div className="flex justify-between items-center mb-10 relative z-10">
                                                <div>
                                                    <h3 className="font-black text-boutique-black uppercase tracking-[0.3em] text-sm">Collection Flow</h3>
                                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Real-time Acquisition Data</p>
                                                </div>
                                                <button
                                                    onClick={() => setActiveTab('orders')}
                                                    className="text-[10px] font-black text-boutique-red uppercase tracking-widest hover:underline decoration-2 underline-offset-8"
                                                >
                                                    Full Audit
                                                </button>
                                            </div>
                                            <div className="space-y-8 relative z-10">
                                                {orders.length > 0 ? orders.slice(0, 4).map((order, i) => (
                                                    <div key={order.id} className="flex items-center justify-between group cursor-default">
                                                        <div className="flex items-center space-x-6">
                                                            <div className="w-12 h-12 bg-cream text-boutique-black group-hover:bg-boutique-red group-hover:text-white transition-all duration-500 rounded-sm flex items-center justify-center font-mono font-bold">
                                                                0{i + 1}
                                                            </div>
                                                            <div>
                                                                <p className="text-sm font-black text-boutique-black uppercase tracking-tight">Order {order.id} &bull; {order.userName}</p>
                                                                <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest mt-1">
                                                                    {new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} &bull; Boutique Acquisition
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className="text-right">
                                                            <p className="text-xs font-mono font-black text-charcoal">+Rs. {order.total.toLocaleString()}</p>
                                                            <p className="text-[8px] text-green-500 font-bold uppercase tracking-widest mt-1">{order.status}</p>
                                                        </div>
                                                    </div>
                                                )) : (
                                                    <div className="py-12 text-center">
                                                        <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest italic">Waiting for first boutique acquisition...</p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="bg-boutique-black text-white p-10 shadow-2xl relative overflow-hidden flex flex-col justify-between">
                                            <div className="absolute top-0 left-0 w-full h-1 bg-boutique-red" />
                                            <div className="relative z-10">
                                                <h3 className="font-black uppercase tracking-[0.3em] text-[11px] mb-8">Stock Composition</h3>
                                                <div className="space-y-6">
                                                    <StockBar label="Lehenga" percentage={45} color="bg-boutique-red" />
                                                    <StockBar label="Gowns" percentage={30} color="bg-white" />
                                                    <StockBar label="Saree" percentage={15} color="bg-gray-400" />
                                                    <StockBar label="Custom" percentage={10} color="bg-boutique-red/50" />
                                                </div>
                                            </div>
                                            <div className="mt-12 pt-8 border-t border-white/10 relative z-10 text-center">
                                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Inventory Health</p>
                                                <p className="text-4xl font-black tracking-tighter text-boutique-red">Optimal</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === "products" && (
                                <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
                                    <div className="flex justify-between items-center gap-4">
                                        <div className="relative flex-1 max-w-md">
                                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                                            <input
                                                type="text"
                                                placeholder="Search collections..."
                                                className="w-full bg-white border border-gray-100 py-3 pl-12 pr-6 outline-none focus:border-boutique-red text-sm transition-all shadow-sm font-medium"
                                            />
                                        </div>
                                        <button
                                            onClick={() => { setEditingProduct(null); setIsProductModalOpen(true); }}
                                            className="bg-boutique-black text-white px-8 h-12 flex items-center space-x-3 font-bold text-[10px] tracking-[0.2em] uppercase hover:bg-boutique-red transition-all shadow-xl"
                                        >
                                            <Plus size={16} />
                                            <span>Add New Piece</span>
                                        </button>
                                    </div>

                                    <div className="bg-white border border-gray-100 shadow-2xl rounded-sm overflow-hidden">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="bg-boutique-black border-b border-boutique-red/20 text-[10px] font-black uppercase text-gray-400 tracking-[0.3em]">
                                                    <th className="py-8 px-8">Garment</th>
                                                    <th className="py-8 px-8">Category</th>
                                                    <th className="py-8 px-8">Valuation</th>
                                                    <th className="py-8 px-8">Inventory</th>
                                                    <th className="py-8 px-8 text-right">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="text-sm divide-y divide-gray-100">
                                                {products.map((p) => (
                                                    <tr key={p.id} className="hover:bg-cream/50 transition-all duration-300 group">
                                                        <td className="py-8 px-8">
                                                            <div className="flex items-center space-x-8 text-boutique-black">
                                                                <div className="w-16 h-24 bg-cream relative group-hover:scale-110 transition-transform duration-700 overflow-hidden shadow-2xl border border-gray-100">
                                                                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                                                                </div>
                                                                <div className="max-w-[250px]">
                                                                    <p className="font-black tracking-tight text-lg mb-2 uppercase leading-none">{p.name}</p>
                                                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">{p.fabric || "Silk"}</p>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="py-8 px-8">
                                                            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white bg-boutique-black px-4 py-1.5 rounded-full border border-boutique-red/20">
                                                                {p.category}
                                                            </span>
                                                        </td>
                                                        <td className="py-8 px-8 font-mono font-black text-lg text-boutique-red">Rs. {p.price.toLocaleString()}</td>
                                                        <td className="py-8 px-8">
                                                            <div className="flex flex-col space-y-2">
                                                                <div className="flex items-center space-x-2">
                                                                    <div className={`w-2 h-2 rounded-full ${p.stock <= 3 ? 'bg-boutique-red animate-pulse' : 'bg-green-500'}`} />
                                                                    <span className={`text-[10px] font-black uppercase tracking-widest ${p.stock <= 3 ? 'text-boutique-red' : 'text-gray-400'}`}>
                                                                        {p.stock} In Stock
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="py-8 px-8 text-right">
                                                            <div className="flex justify-end space-x-2">
                                                                <button
                                                                    onClick={() => { setEditingProduct(p); setIsProductModalOpen(true); }}
                                                                    className="p-4 text-gray-300 hover:text-white hover:bg-boutique-black transition-all shadow-sm rounded-sm"
                                                                >
                                                                    <Edit size={18} />
                                                                </button>
                                                                <button
                                                                    onClick={() => handleDeleteProduct(p.id)}
                                                                    className="p-4 text-gray-300 hover:text-white hover:bg-boutique-red transition-all shadow-sm rounded-sm"
                                                                >
                                                                    <Trash size={18} />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {activeTab === "users" && (
                                <div className="space-y-8 animate-in zoom-in-95 duration-500">
                                    <h2 className="text-2xl font-bold text-charcoal tracking-widest uppercase">Registered Patrons</h2>
                                    <div className="bg-white border border-gray-100 shadow-sm overflow-hidden">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="bg-gray-50 border-b border-gray-100 text-[10px] font-bold uppercase text-gray-400 tracking-widest">
                                                    <th className="py-6 px-8">Client Name</th>
                                                    <th className="py-6 px-8">Contact Identity</th>
                                                    <th className="py-6 px-8 text-center">Status</th>
                                                    <th className="py-6 px-8 text-right">Acquisition Date</th>
                                                </tr>
                                            </thead>
                                            <tbody className="text-sm">
                                                {users.length > 0 ? users.sort((a, b) => b.email === 'admin@dovboutique.com' ? 1 : -1).map((u, i) => (
                                                    <tr key={i} className="hover:bg-boutique-red/5 transition-colors">
                                                        <td className="py-6 px-8">
                                                            <div className="flex items-center space-x-4">
                                                                <div className="w-10 h-10 bg-boutique-red/10 text-boutique-red rounded-full flex items-center justify-center font-bold uppercase text-xs">
                                                                    {u.name[0]}
                                                                </div>
                                                                <div className="font-bold text-boutique-black">{u.name}</div>
                                                            </div>
                                                        </td>
                                                        <td className="py-6 px-8 text-gray-500">{u.email}</td>
                                                        <td className="py-6 px-8 text-center">
                                                            <span className={`px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest ${u.role === 'admin' ? 'bg-boutique-red text-white' : 'bg-cream text-boutique-black border border-gray-100'}`}>
                                                                {u.role}
                                                            </span>
                                                        </td>
                                                        <td className="py-6 px-8 text-right font-mono text-gray-400 text-xs">
                                                            {u.joinedDate || "Pre-Launch"}
                                                        </td>
                                                    </tr>
                                                )) : (
                                                    <tr>
                                                        <td colSpan={4} className="py-20 text-center italic text-gray-400 uppercase tracking-widest text-[10px]">No registered customers yet.</td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {activeTab === "orders" && (
                                <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
                                    <div className="flex justify-between items-end mb-8 border-b border-gray-100 pb-8">
                                        <div>
                                            <h2 className="text-2xl font-black text-boutique-black uppercase tracking-widest">Acquisition Ledger</h2>
                                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-2 italic">Master audit of all boutique transactions</p>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Secured Value</span>
                                            <p className="text-2xl font-black text-boutique-red tracking-tighter">Rs. {orders.reduce((acc, o) => acc + o.total, 0).toLocaleString()}</p>
                                        </div>
                                    </div>

                                    <div className="bg-white border border-gray-100 shadow-sm overflow-hidden">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="bg-boutique-black text-white text-[10px] font-black uppercase tracking-[0.3em]">
                                                    <th className="py-8 px-8 border-r border-white/10">Order ID</th>
                                                    <th className="py-8 px-8 border-r border-white/10">Client</th>
                                                    <th className="py-8 px-8 border-r border-white/10">Acquisition Date</th>
                                                    <th className="py-8 px-8 border-r border-white/10 text-right">Valuation</th>
                                                    <th className="py-8 px-8 text-center text-boutique-red">Status</th>
                                                </tr>
                                            </thead>
                                            <tbody className="text-sm">
                                                {orders.length > 0 ? orders.map((order, i) => (
                                                    <tr key={order.id} className="hover:bg-boutique-red/5 transition-colors border-b border-gray-50 last:border-0 group">
                                                        <td className="py-8 px-8 font-mono font-black text-boutique-black">{order.id}</td>
                                                        <td className="py-8 px-8">
                                                            <div className="flex flex-col">
                                                                <span className="font-black uppercase tracking-tight text-boutique-black">{order.userName}</span>
                                                                <span className="text-[10px] text-gray-400 font-bold">{order.userEmail}</span>
                                                            </div>
                                                        </td>
                                                        <td className="py-8 px-8 text-gray-500 font-black text-[11px] uppercase tracking-widest">
                                                            {new Date(order.timestamp).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}
                                                            <span className="block text-[8px] text-gray-300 mt-1">{new Date(order.timestamp).toLocaleTimeString()}</span>
                                                        </td>
                                                        <td className="py-8 px-8 text-right font-black text-charcoal">Rs. {order.total.toLocaleString()}</td>
                                                        <td className="py-8 px-8 text-center">
                                                            <span className="px-5 py-2 bg-green-50 text-green-600 text-[10px] font-black uppercase tracking-widest rounded-full group-hover:bg-green-100 transition-colors">
                                                                {order.status}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                )) : (
                                                    <tr>
                                                        <td colSpan={5} className="py-32 text-center">
                                                            <div className="flex flex-col items-center">
                                                                <Calendar size={48} className="text-gray-100 mb-6" />
                                                                <p className="font-black text-gray-300 uppercase tracking-[0.4em] text-[10px]">The ledger is currently pristine.</p>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {activeTab === "settings" && (
                                <div className="bg-white p-12 shadow-sm space-y-12 animate-in fade-in slide-in-from-right-4 duration-500">
                                    <div>
                                        <h2 className="text-2xl font-black text-boutique-black uppercase tracking-widest mb-4">Imperial Settings</h2>
                                        <p className="text-xs text-gray-400 font-medium italic">Manage your DOV Boutique administrative profile.</p>
                                    </div>

                                    <div className="max-w-md space-y-8">
                                        <div className="p-6 bg-cream border-l-4 border-boutique-red">
                                            <p className="text-[10px] font-black text-boutique-black uppercase tracking-widest leading-loose">
                                                Note: Admin critical info (Email/Role) is managed via system configuration.
                                                Please contact DOV technical support for role escalations.
                                            </p>
                                        </div>
                                        <button
                                            onClick={handleLogout}
                                            className="h-14 px-12 bg-boutique-black text-white text-[10px] font-black tracking-[0.3em] uppercase hover:bg-red-600 transition-all duration-300 shadow-xl flex items-center space-x-4"
                                        >
                                            <LogOut size={16} />
                                            <span>End Admin Session</span>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </main>
                    </div>
                </div>
            </div>

            {/* Product Modal */}
            <AnimatePresence>
                {isProductModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-boutique-black/60 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="bg-white w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
                        >
                            <div className="p-8 bg-boutique-black border-b border-white/10 flex justify-between items-center">
                                <h3 className="text-white font-bold uppercase tracking-widest text-lg">
                                    {editingProduct ? "Revise Boutique Piece" : "Acquire New Inventory"}
                                </h3>
                                <button onClick={() => setIsProductModalOpen(false)} className="text-white hover:text-boutique-red transition-colors">
                                    <X size={24} />
                                </button>
                            </div>

                            <form onSubmit={handleSaveProduct} className="p-10 space-y-8 overflow-y-auto">
                                <div className="grid grid-cols-2 gap-8">
                                    <ModalInput label="Garment Name" name="name" defaultValue={editingProduct?.name} required />
                                    <ModalInput label="Valuation (INR)" name="price" type="number" defaultValue={editingProduct?.price} required />
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block ml-1">Collection Category</label>
                                        <select
                                            name="category"
                                            defaultValue={editingProduct?.category}
                                            className="w-full bg-cream border-0 h-14 px-6 outline-none focus:ring-1 focus:ring-boutique-red text-xs font-bold uppercase tracking-widest"
                                        >
                                            <option value="lehenga">Lehenga</option>
                                            <option value="gown">Gown</option>
                                            <option value="saree">Saree</option>
                                            <option value="kids">Kids</option>
                                            <option value="custom">Family</option>
                                        </select>
                                    </div>
                                    <ModalInput label="Stock Units" name="stock" type="number" defaultValue={editingProduct?.stock} required />
                                    <div className="col-span-2">
                                        <ModalInput label="Garment Description" name="description" defaultValue={editingProduct?.description} required isTextArea />
                                    </div>
                                    <ModalInput label="Primary Material / Fabric" name="fabric" defaultValue={editingProduct?.fabric} />
                                    <ModalInput label="Image Manifest Path" name="image" defaultValue={editingProduct?.image} placeholder="/images/example.png" />
                                </div>

                                <div className="pt-8 border-t border-gray-100 flex justify-end space-x-6">
                                    <button
                                        type="button"
                                        onClick={() => setIsProductModalOpen(false)}
                                        className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-charcoal transition-colors px-6"
                                    >
                                        Disregard
                                    </button>
                                    <button
                                        type="submit"
                                        className="bg-boutique-red text-white px-10 h-14 flex items-center space-x-3 font-bold text-[10px] tracking-widest uppercase hover:bg-boutique-black transition-all shadow-xl"
                                    >
                                        <Save size={16} />
                                        <span>Confirm Changes</span>
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <Footer />
        </div>
    );
}

function AdminSidebarLink({ active, onClick, icon, label, badge }: { active: boolean, onClick: () => void, icon: any, label: string, badge?: string }) {
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center justify-between p-5 font-bold text-[10px] tracking-[0.3em] uppercase transition-all group relative ${active
                ? 'bg-cream text-boutique-black shadow-inner'
                : 'text-gray-400 hover:text-boutique-black hover:bg-gray-50'
                }`}
        >
            <div className="flex items-center space-x-5">
                <span className={`transition-transform duration-500 ${active ? 'text-boutique-red scale-110' : 'group-hover:text-boutique-black'}`}>{icon}</span>
                <span className="relative z-10">{label}</span>
            </div>
            {badge && (
                <span className="bg-boutique-red text-white text-[7px] px-2 py-0.5 rounded-full font-black animate-pulse">{badge}</span>
            )}
            {active && (
                <motion.div
                    layoutId="activeLink"
                    className="absolute right-0 w-1 h-2/3 bg-boutique-red rounded-l-full"
                />
            )}
        </button>
    );
}

function StockBar({ label, percentage, color }: { label: string, percentage: number, color: string }) {
    return (
        <div className="space-y-2">
            <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-gray-400">
                <span>{label}</span>
                <span className="text-white">{percentage}%</span>
            </div>
            <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full ${color}`}
                />
            </div>
        </div>
    );
}

function StatsCard({ label, value, trend, icon }: { label: string, value: string, trend: string, icon: any }) {
    return (
        <div className="bg-white p-10 shadow-2xl relative overflow-hidden group hover:bg-boutique-black transition-all duration-700 rounded-sm">
            <div className="flex justify-between items-start relative z-10">
                <div className="text-boutique-red group-hover:text-white transition-colors">
                    {icon}
                </div>
                <div className="text-right">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-3 group-hover:text-gray-500 transition-colors">{label}</p>
                    <p className="text-3xl font-black text-boutique-black tracking-tighter group-hover:text-white transition-all">{value}</p>
                </div>
            </div>
            <div className="mt-8 pt-6 border-t border-gray-50 group-hover:border-white/10 relative z-10 transition-colors">
                <span className="text-[9px] font-black text-green-500 uppercase tracking-widest flex items-center">
                    <TrendingUp size={10} className="mr-2" />
                    {trend} Growth <span className="text-gray-400 ml-2 font-bold group-hover:text-gray-600">vs month prior</span>
                </span>
            </div>
            <div className="absolute -right-2 -bottom-2 w-32 h-32 bg-boutique-red/5 group-hover:bg-boutique-red/10 blur-3xl transition-all duration-700" />
        </div>
    );
}

function ModalInput({ label, name, type = "text", defaultValue, required, placeholder, isTextArea }: any) {
    return (
        <div className="space-y-3">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block ml-1">{label}</label>
            {isTextArea ? (
                <textarea
                    name={name}
                    defaultValue={defaultValue}
                    required={required}
                    rows={4}
                    className="w-full bg-cream border-0 py-5 px-8 outline-none focus:ring-1 focus:ring-boutique-red text-xs font-medium resize-none transition-all"
                    placeholder={placeholder}
                />
            ) : (
                <input
                    type={type}
                    name={name}
                    defaultValue={defaultValue}
                    required={required}
                    className="w-full bg-cream border-0 h-14 px-8 outline-none focus:ring-1 focus:ring-boutique-red text-[10px] font-bold transition-all uppercase tracking-widest"
                    placeholder={placeholder}
                />
            )}
        </div>
    );
}
